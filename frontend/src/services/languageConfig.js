export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
];

export function normalizeLanguage(language) {
  return LANGUAGES.some((option) => option.code === language) ? language : "en";
}
