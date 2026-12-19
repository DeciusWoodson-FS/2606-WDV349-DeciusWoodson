// How full the XP bar should be, as a whole-number percentage from 0 to 100.
export function xpPercent(me) {
  if (!me) return 0;
  return Math.min(100, Math.round((me.xp / me.xpToNextLevel) * 100));
}
