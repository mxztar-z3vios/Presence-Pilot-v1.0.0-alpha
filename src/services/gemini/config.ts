export const geminiConfig = {
  apiKey: import.meta.env.VITE_GEMINI_API_KEY ?? '',
}

export const isGeminiConfigured = () => geminiConfig.apiKey.trim().length > 0
