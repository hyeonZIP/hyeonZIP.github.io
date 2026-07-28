import { DEFAULT_THEME, THEME_STORAGE_KEY } from '@/lib/theme';

/**
 * hydration 이전에 <html data-theme> 를 확정해 새로고침 시 테마 깜빡임을 막는다.
 * <head> 안에서 동기 실행되어야 하므로 반드시 인라인 <script> 여야 한다.
 */
const themeScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(t!=='dark'&&t!=='light'){t=${JSON.stringify(
  DEFAULT_THEME,
)}}document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme',${JSON.stringify(
  DEFAULT_THEME,
)})}})()`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: themeScript }} />;
}
