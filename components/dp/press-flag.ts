/**
 * Runs during parse, before the prints paint, so the roller never reveals
 * something already on screen. If the script below never arrives, the class is
 * dropped after 2.5 s and the page shows its finished state.
 */
export const PRESS_FLAG_SCRIPT = `if(matchMedia('(prefers-reduced-motion: no-preference)').matches){document.documentElement.classList.add('press');window.__press=setTimeout(function(){document.documentElement.classList.remove('press')},2500)}`;
