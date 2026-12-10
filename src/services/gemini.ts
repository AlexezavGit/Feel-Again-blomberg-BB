export const findHelpWithMaps = async (location: string) => {
  const response = await fetch("/api/gemini/find-help", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ location }),
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload?.error || `Request failed with status ${response.status}`);
  }

  return {
    text: payload.text as string | undefined,
    grounding: payload.grounding,
  };
};

export const analyzeDashboardData = async (data: unknown, lang: "en" | "uk") => {
  const response = await fetch("/api/gemini/analyze-dashboard", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ data, lang }),
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload?.error || `Request failed with status ${response.status}`);
  }

  return payload.text as string | undefined;
};
