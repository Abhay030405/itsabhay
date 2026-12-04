/**
 * Converts a design measurement (in px at the default 16px root size) into rem,
 * so sizes scale with the visitor's browser font-size setting.
 * Use it for lengths computed at runtime; write literal sizes as rem strings directly.
 */
export const rem = (px: number) => `${Math.round((px / 16) * 10000) / 10000}rem`;
