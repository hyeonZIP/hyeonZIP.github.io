export type Theme = 'dark' | 'light';

/** localStorage 키. ThemeScript(인라인)와 ThemeToggle 이 같은 값을 써야 한다. */
export const THEME_STORAGE_KEY = 'hyeonzip-theme';

/** 기본 테마는 다크모드. */
export const DEFAULT_THEME: Theme = 'dark';

export function isTheme(value: unknown): value is Theme {
  return value === 'dark' || value === 'light';
}
