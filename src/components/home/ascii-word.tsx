/** Block letters use the same five-row grid as the original terminal banner. */
const banner = [
  " █████  ██████  ██   ██  █████  ██    ██",
  "██   ██ ██   ██ ██   ██ ██   ██  ██  ██ ",
  "███████ ██████  ███████ ███████   ████  ",
  "██   ██ ██   ██ ██   ██ ██   ██    ██   ",
  "██   ██ ██████  ██   ██ ██   ██    ██   ",
  "",
  " █████   ██████  █████  ██████  ██     ██  █████  ██     ",
  "██   ██ ██      ██   ██ ██   ██ ██     ██ ██   ██ ██     ",
  "███████ ██  ███ ███████ ██████  ██  █  ██ ███████ ██     ",
  "██   ██ ██   ██ ██   ██ ██  ██  ██ ███ ██ ██   ██ ██     ",
  "██   ██  █████  ██   ██ ██   ██  ███ ███  ██   ██ ███████",
];

// Draw each horizontal run once, independent of the browser's block glyph font.
const path = banner.flatMap((row, y) =>
  Array.from(row.matchAll(/█+/g), ({ index, 0: run }) =>
    'M' + index + ' ' + y + 'h' + run.length + 'v1h-' + run.length + 'Z'
  )
).join("");

export function AsciiName() {
  return (
    <svg aria-hidden="true" viewBox="0 0 57.3 19.6">
      <path d={path} fill="#ffd23f" transform="translate(.2 .2) scale(1 1.75)" />
      <path d={path} fill="currentColor" transform="scale(1 1.75)" />
    </svg>
  );
}
