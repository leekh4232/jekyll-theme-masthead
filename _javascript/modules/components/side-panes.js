/**
 * Resize, open and close the side columns
 *
 * The stored state is also read by the inline script in `head.html`.
 * The widths below must match `_variables.scss`. `_side-panes.scss` applies the limits once more
 */

const KEY = 'panes';
const [MIN, MAX, DOC_MIN, STEP] = [200, 480, 520, 16];
const DOC_GUTTER = 88; // gutters of the content, 5.5rem
const DEFAULT = { left: 248, right: 264 };

const $root = document.documentElement;
const $panes = {
  left: document.getElementById('sidebar'),
  right: document.getElementById('panel-wrapper')
};
const OTHER = { left: 'right', right: 'left' };
let state;

const $ = (name, side) =>
  document.querySelector(`.pane-${name}[data-pane="${side}"]`);

/** Width on the screen, 0 when the column is closed or hidden */
const shown = (side) =>
  getComputedStyle($panes[side]).visibility === 'hidden'
    ? 0
    : $panes[side].offsetWidth;

/** A column can only take what the other one and the content leave */
const limit = (side) =>
  Math.max(
    Math.min(MAX, innerWidth - DOC_MIN - DOC_GUTTER - shown(OTHER[side])),
    shown(side),
    MIN
  );

function apply() {
  for (const side of ['left', 'right']) {
    const { width, closed } = state[side];
    if (width) {
      $root.style.setProperty(`--${side}-user`, `${width}px`);
    } else {
      $root.style.removeProperty(`--${side}-user`);
    }
    $root.dataset[side] = closed ? 'closed' : 'open';

    const $toggle = $('toggle', side);
    $toggle.setAttribute('aria-expanded', !closed);
    $toggle.title = closed ? $toggle.dataset.open : $toggle.dataset.close;
  }
  describe();
}

function describe() {
  for (const side of ['left', 'right']) {
    const $edge = $('edge', side);
    $edge.setAttribute('aria-valuemin', MIN);
    $edge.setAttribute('aria-valuemax', limit(side));
    $edge.setAttribute('aria-valuenow', shown(side) || MIN);
  }
}

function load() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(KEY));
  } catch {
    // storage is blocked
  }
  const pane = (value) => ({
    width: value?.width >= MIN && value?.width <= MAX ? value.width : null,
    closed: value?.closed === true
  });
  state = { left: pane(saved?.left), right: pane(saved?.right) };
  apply();
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // storage is blocked
  }
}

/** Pin the other column to its current width if a small window has reduced it, so it does not move along */
function resize(side, width) {
  const other = OTHER[side];
  const otherShown = shown(other);
  if (otherShown && otherShown < (state[other].width ?? DEFAULT[other])) {
    state[other].width = otherShown;
  }
  state[side].width = Math.round(Math.max(MIN, Math.min(limit(side), width)));
  apply();
}

function initEdge(side) {
  const $edge = $('edge', side);
  const sign = side === 'left' ? 1 : -1;
  let start = null;

  function stop() {
    if (!start) {
      return;
    }
    const { moved } = start;
    start = null;
    $edge.classList.remove('dragging');
    $root.classList.remove('pane-resizing');
    if (moved) {
      save();
    }
  }

  $edge.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || !e.isPrimary) {
      return;
    }
    e.preventDefault(); // no text selection
    $edge.setPointerCapture(e.pointerId); // keep the events outside the window
    $edge.focus({ preventScroll: true });
    start = { x: e.clientX, width: shown(side), moved: false };
    $edge.classList.add('dragging');
    $root.classList.add('pane-resizing');
  });

  $edge.addEventListener('pointermove', (e) => {
    if (!start) {
      return;
    }
    if (!e.buttons) {
      stop(); // the button was released outside the window
      return;
    }
    if (start.moved || e.clientX !== start.x) {
      start.moved = true;
      resize(side, start.width + (e.clientX - start.x) * sign);
    }
  });

  // also fires after pointerup and pointercancel
  $edge.addEventListener('lostpointercapture', stop);

  function reset() {
    state[side].width = null;
    apply();
    save();
  }

  $edge.addEventListener('dblclick', reset);

  $edge.addEventListener('keydown', (e) => {
    const width = {
      ArrowLeft: shown(side) - STEP * sign,
      ArrowRight: shown(side) + STEP * sign,
      Home: MIN,
      End: MAX
    }[e.key];
    if (width !== undefined) {
      e.preventDefault();
      resize(side, width);
      save();
    } else if (e.key === 'Enter') {
      reset();
    }
  });
}

export function sidePanes() {
  load();

  for (const side of ['left', 'right']) {
    initEdge(side);
    $('toggle', side).onclick = () => {
      state[side].closed = !state[side].closed;
      apply();
      save();
    };
  }

  window.addEventListener('resize', describe);
  window.addEventListener('pageshow', (e) => e.persisted && load());
}
