// Rex-style pane layout for the homepage split under the about pane. Three behaviors from Rex:
// swap two panes (drag a header onto another pane, or the swap button), drag the divider to
// resize the split (arrow keys too), and zoom one pane over the whole pane area and back
// (the zoom button, or Escape to leave). The sidebar's reset button puts everything back.
// Rule: this never adds, removes, hides or replaces content. Every word, link and control is in
// the static HTML; this only changes a pane's grid slot, the split width, a transform during
// moves, and the zoomed pane's position. Wide screens with a mouse and no reduced-motion
// preference only (the `ix` class on <html>). Nothing is saved across a reload.
export function initPaneLayout() {
  const split = document.querySelector<HTMLElement>('[data-split]');
  const divider = split?.querySelector<HTMLElement>('.divider');
  if (!split || !divider) return;
  const root = document.documentElement;
  const panes = [...split.querySelectorAll<HTMLElement>('[data-pane]')];
  const reset = document.getElementById('layout-reset');
  const mq = matchMedia('(min-width: 1100px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const SLOTS = ['a', 'b', 'c'];
  // The default split comes from the divider in the static HTML: the left column's share, in percent.
  const DEFAULT_SPLIT = Number(divider.getAttribute('aria-valuenow')) || 36;
  const MIN = 32;
  const MAX = 72;
  const EASE = 'transform 200ms cubic-bezier(0.2, 0.7, 0.2, 1)';
  const home = panes.map((p) => p.dataset.slot);
  let zoomed: HTMLElement | null = null;
  let drag: { p: HTMLElement; x: number; y: number; moved: boolean; target: HTMLElement | null } | null = null;

  const on = () => root.classList.contains('ix');
  const slotOf = (p: HTMLElement) => p.dataset.slot || '';

  // Move panes to new slots, animating each from where it was drawn (transform only).
  function place(update: () => void) {
    const before = panes.map((p) => p.getBoundingClientRect());
    update();
    panes.forEach((p) => { p.style.transition = 'none'; p.style.transform = ''; });
    panes.forEach((p, i) => {
      const r = p.getBoundingClientRect();
      const dx = before[i].left - r.left;
      const dy = before[i].top - r.top;
      if (!dx && !dy) return;
      p.style.transform = `translate(${dx}px, ${dy}px)`;
      p.getBoundingClientRect();
      p.style.transition = EASE;
      p.style.transform = '';
    });
  }
  function swap(p: HTMLElement, q: HTMLElement | undefined | null) {
    if (!q || p === q || zoomed) return;
    const s = slotOf(p);
    place(() => {
      p.dataset.slot = slotOf(q);
      q.dataset.slot = s;
    });
  }
  const next = (p: HTMLElement) => panes.find((q) => slotOf(q) === SLOTS[(SLOTS.indexOf(slotOf(p)) + 1) % SLOTS.length]);

  // Zoom: the pane is laid over the pane area; the rest of the page stays where it is.
  function zoom(p: HTMLElement) {
    if (zoomed) { unzoom(); return; }
    zoomed = p;
    p.classList.add('is-zoomed');
    p.querySelector('.zoom-btn')?.setAttribute('aria-pressed', 'true');
  }
  function unzoom() {
    if (!zoomed) return;
    const p = zoomed;
    zoomed = null;
    p.classList.remove('is-zoomed');
    p.scrollTop = 0;
    const b = p.querySelector<HTMLElement>('.zoom-btn');
    b?.setAttribute('aria-pressed', 'false');
    b?.focus({ preventScroll: true });
  }

  function setSplit(v: number) {
    const n = Math.round(Math.max(MIN, Math.min(MAX, v)));
    split!.style.setProperty('--split', String(n));
    divider!.setAttribute('aria-valuenow', String(n));
  }
  function resetAll() {
    unzoom();
    split!.style.removeProperty('--split');
    divider!.setAttribute('aria-valuenow', String(DEFAULT_SPLIT));
    place(() => panes.forEach((p, i) => { p.dataset.slot = home[i]; }));
  }

  panes.forEach((p) => {
    p.querySelector('.swap-btn')?.addEventListener('click', () => swap(p, next(p)));
    p.querySelector('.zoom-btn')?.addEventListener('click', () => zoom(p));
    p.querySelector<HTMLElement>('.pane-head')?.addEventListener('pointerdown', (e) => startDrag(e, p));
  });

  divider.addEventListener('pointerdown', (e) => {
    if (!on()) return;
    divider.setPointerCapture(e.pointerId);
    divider.classList.add('is-active');
    e.preventDefault();
  });
  divider.addEventListener('pointermove', (e) => {
    if (!divider.hasPointerCapture(e.pointerId)) return;
    const r = split.getBoundingClientRect();
    setSplit(((e.clientX - r.left) / r.width) * 100);
  });
  divider.addEventListener('pointerup', () => divider.classList.remove('is-active'));
  divider.addEventListener('keydown', (e) => {
    const v = Number(divider.getAttribute('aria-valuenow'));
    if (e.key === 'ArrowLeft') setSplit(v - 4);
    else if (e.key === 'ArrowRight') setSplit(v + 4);
    else return;
    e.preventDefault();
  });

  // Drag a pane by its header; drop it on another pane to swap the two.
  function startDrag(e: PointerEvent, p: HTMLElement) {
    if (!on() || zoomed || e.button !== 0 || (e.target as Element).closest('button')) return;
    drag = { p, x: e.clientX, y: e.clientY, moved: false, target: null };
    p.querySelector<HTMLElement>('.pane-head')?.setPointerCapture(e.pointerId);
  }
  document.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 6) return;
    drag.moved = true;
    drag.p.classList.add('is-dragging');
    drag.p.style.transition = 'none';
    drag.p.style.transform = `translate(${dx}px, ${dy}px)`;
    const hit = document.elementsFromPoint(e.clientX, e.clientY)
      .map((el) => el.closest<HTMLElement>('[data-pane]'))
      .find((q) => q && q !== drag!.p) || null;
    if (hit !== drag.target) {
      drag.target?.classList.remove('is-target');
      hit?.classList.add('is-target');
      drag.target = hit;
    }
  });
  document.addEventListener('pointerup', () => {
    if (!drag) return;
    const d = drag;
    drag = null;
    if (!d.moved) return;
    d.p.classList.remove('is-dragging');
    if (d.target) { d.target.classList.remove('is-target'); swap(d.p, d.target); return; }
    d.p.style.transition = EASE;
    d.p.style.transform = '';
  });

  // Escape leaves a zoomed pane. (The command output also closes on Escape, so Escape never resets the layout.)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && on() && zoomed) unzoom();
  });
  reset?.addEventListener('click', resetAll);

  const sync = () => {
    if (!mq.matches && on()) resetAll();
    root.classList.toggle('ix', mq.matches);
  };
  mq.addEventListener('change', sync);
  sync();
}
