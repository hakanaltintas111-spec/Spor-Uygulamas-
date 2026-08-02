export const colors = {
  bg: '#0B0F12',
  surface: '#12181C',
  surfaceAlt: '#171E23',
  border: '#222B30',
  text: '#EDF1F2',
  textMuted: '#8A969C',
  pulse: '#FF4B3E',
  teal: '#2FD1C5',
  amber: '#F2A93B',
  violet: '#8B7CF6',
} as const;

export const fonts = {
  display: '"Space Grotesk", sans-serif',
  body: '"Inter", sans-serif',
  mono: '"JetBrains Mono", monospace',
} as const;

export const categoryColor = {
  nutrition: colors.teal,
  supplement: colors.amber,
  activity: colors.violet,
  burned: colors.pulse,
} as const;

export const mealCategoryColors: Record<string, string> = {
  Kahvaltı: colors.teal,
  'Öğle Yemeği': '#3FA7A0',
  'Akşam Yemeği': '#1F8B82',
  'Ara Öğün': '#5FE5DB',
};

export const supplementTypeColors: Record<string, string> = {
  'Whey Protein': colors.amber,
  Kreatin: '#C9862E',
  'Karbonhidrat Tozu': '#F6C878',
  'BCAA / EAA': '#D98A1E',
};

export const activityTypeColors: Record<string, string> = {
  'Ağırlık Antrenmanı': colors.violet,
  Koşu: '#6A5AD1',
  Kardiyo: '#A797FF',
  Esneme: '#5B4FA8',
};
