/**
 * Updates CSS custom properties on a card for cursor-tracked spotlight and optional 3D tilt.
 */
export function updatePointerGlow(event, { tilt = false, maxTilt = 5 } = {}) {
  if (event.pointerType === "touch") return;

  const target = event.currentTarget;
  const bounds = target.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;

  const x = Math.min(Math.max((event.clientX - bounds.left) / bounds.width, 0), 1);
  const y = Math.min(Math.max((event.clientY - bounds.top) / bounds.height, 0), 1);

  target.style.setProperty("--spotlight-x", `${(x * 100).toFixed(1)}%`);
  target.style.setProperty("--spotlight-y", `${(y * 100).toFixed(1)}%`);

  if (tilt) {
    target.style.setProperty("--tilt-x", `${((0.5 - y) * maxTilt).toFixed(2)}deg`);
    target.style.setProperty("--tilt-y", `${((x - 0.5) * maxTilt).toFixed(2)}deg`);
    target.classList.add("tilt-active");
  }
}

/**
 * Resets optional 3D tilt properties when the pointer leaves the element.
 */
export function resetPointerGlow(event) {
  const target = event.currentTarget;
  target.style.setProperty("--tilt-x", "0deg");
  target.style.setProperty("--tilt-y", "0deg");
  target.classList.remove("tilt-active");
}
