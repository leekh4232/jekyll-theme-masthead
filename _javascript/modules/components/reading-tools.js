/**
 * Content width and text size buttons in the top bar
 *
 * The stored choice is also read by the inline script in `head.html`
 */

const KEY = 'reading';
const WIDTHS = ['default', 'full'];
const [MIN, MAX, STEP] = [80, 160, 10];

export function readingTools() {
  const $tools = document.getElementById('reading-tools');
  const $width = $tools?.querySelector('[data-tool="width"]');
  if (!$width) {
    return;
  }

  const $root = document.documentElement;
  const [$smaller, $original, $larger] = ['smaller', 'original', 'larger'].map(
    (name) => $tools.querySelector(`[data-tool="${name}"]`)
  );
  const $status = $tools.querySelector('[role="status"]');
  const names = $width.dataset.names.split(',');
  let width, size;

  function load() {
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(KEY));
    } catch {
      // storage is blocked
    }
    width = WIDTHS.includes(saved?.width) ? saved.width : 'default';
    size = saved?.size >= MIN && saved?.size <= MAX ? saved.size : 100;
    apply();
  }

  function apply() {
    $root.dataset.width = width;
    $root.style.setProperty('--fs', size / 100);
    const label = `${$width.dataset.label}: ${names[WIDTHS.indexOf(width)]}`;
    $width.title = label;
    $width.setAttribute('aria-label', label);
    if (!$original) {
      return; // lists only have the width button
    }
    // aria-disabled keeps the keyboard focus on the button
    $smaller.setAttribute('aria-disabled', size <= MIN);
    $larger.setAttribute('aria-disabled', size >= MAX);
    $original.classList.toggle('changed', size !== 100);
  }

  function set(next) {
    width = next.width ?? width;
    size = Math.min(MAX, Math.max(MIN, next.size ?? size));
    apply();
    if ($status) {
      $status.textContent = next.width ? '' : `${size}%`;
    }
    try {
      localStorage.setItem(KEY, JSON.stringify({ width, size }));
    } catch {
      // storage is blocked
    }
  }

  $width.onclick = () =>
    set({ width: WIDTHS[(WIDTHS.indexOf(width) + 1) % WIDTHS.length] });
  if ($original) {
    $smaller.onclick = () => set({ size: size - STEP });
    $original.onclick = () => set({ size: 100 });
    $larger.onclick = () => set({ size: size + STEP });
  }

  load();
  window.addEventListener('pageshow', (e) => e.persisted && load());
}
