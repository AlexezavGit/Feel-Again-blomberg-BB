import "dotenv/config";
import express, { type Request, type Response } from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }

  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function getErrorStatusAndMessage(err: unknown): { status: number; message: string } {
  if (err && typeof err === "object") {
    const maybeErr = err as { status?: unknown; message?: unknown };
    const status =
      typeof maybeErr.status === "number" && maybeErr.status >= 400 && maybeErr.status < 600
        ? maybeErr.status
        : 500;
    const message =
      typeof maybeErr.message === "string" && maybeErr.message.trim().length > 0
        ? maybeErr.message
        : "Failed to process Gemini request.";
    return { status, message };
  }
  return { status: 500, message: "Failed to process Gemini request." };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.post("/api/gemini/find-help", async (req: Request, res: Response) => {
    const { location } = req.body ?? {};
    if (typeof location !== "string" || location.trim().length === 0 || location.trim().length > 300) {
      res.status(400).json({ error: "A valid location string is required." });
      return;
    }

    try {
      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Find mental health support services, psychologists, or MHPSS centers near ${location.trim()} in Ukraine. Provide a list of reachable places with their names and descriptions.`,
        config: {
          tools: [{ googleMaps: {} }],
        },
      });

      res.json({
        text: response.text ?? "",
        grounding: response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [],
      });
    } catch (err) {
      const { status, message } = getErrorStatusAndMessage(err);
      console.error("Gemini find-help error:", message);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/gemini/analyze-dashboard", async (req: Request, res: Response) => {
    const { data, lang } = req.body ?? {};
    if (data === undefined || data === null) {
      res.status(400).json({ error: "Dashboard data is required." });
      return;
    }

    const serializedData = JSON.stringify(data);
    if (!serializedData || serializedData.length > 100_000) {
      res.status(400).json({ error: "Dashboard data exceeds allowed size." });
      return;
    }

    if (lang !== undefined && lang !== "en" && lang !== "uk") {
      res.status(400).json({ error: "Language must be 'en' or 'uk'." });
      return;
    }

    const safeLang = lang === "uk" ? "uk" : "en";

    try {
      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: `Analyze the following MHPSS data for Ukraine and provide strategic insights for donors. Language: ${safeLang}. Data: ${serializedData}`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
          systemInstruction:
            "You are a senior humanitarian strategist specializing in MHPSS in conflict zones. Provide deep, actionable insights based on the data provided.",
        },
      });

      res.json({
        text: response.text ?? "",
      });
    } catch (err) {
      const { status, message } = getErrorStatusAndMessage(err);
      console.error("Gemini analyze-dashboard error:", message);
      res.status(status).json({ error: message });
    }
  });

  const isProd = process.env.NODE_ENV === "production";
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
