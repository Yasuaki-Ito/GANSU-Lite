/**
 * Keyboard and screen-reader behaviour shared by the modal dialogs: the role, Tab kept inside,
 * Escape, and the focus back where it was afterwards.
 */

/** Everything in the dialog that Tab should reach. */
function tabStops(dialog: HTMLElement): HTMLElement[] {
  return Array.from(
    dialog.querySelectorAll<HTMLElement>('[tabindex="0"], button:not([disabled]):not([tabindex="-1"])'),
  );
}

/**
 * Call when `dialog` is in the document. The focus goes to the dialog itself, not to a button:
 * the Enter or Space that opened it may still be down and would press that button.
 * Returns what to call when the dialog is closed.
 */
export function openModal(
  dialog: HTMLElement, label: string, onEscape: () => void,
): () => void {
  const before = document.activeElement as HTMLElement | null;

  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-label', label);
  dialog.tabIndex = -1;
  dialog.style.outline = 'none'; // it is not a control
  dialog.focus({ preventScroll: true });

  const onKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      onEscape();
      return;
    }
    if (e.key !== 'Tab') return;
    // Otherwise Tab wanders into the page behind, which is still there and still clickable.
    const stops = tabStops(dialog);
    const active = document.activeElement;
    const at = stops.indexOf(active as HTMLElement);
    if (stops.length === 0) {
      e.preventDefault();
      dialog.focus({ preventScroll: true });
    } else if (at < 0 && active !== dialog && dialog.contains(active)) {
      return;
    } else if (e.shiftKey ? at <= 0 : at < 0 || at === stops.length - 1) {
      e.preventDefault();
      stops[e.shiftKey ? stops.length - 1 : 0].focus();
    }
  };
  document.addEventListener('keydown', onKeydown, true);

  let open = true;
  return () => {
    if (!open) return;
    open = false;
    document.removeEventListener('keydown', onKeydown, true);
    const active = document.activeElement;
    if (active && active !== document.body && !dialog.contains(active)) return; // moved on already
    // The page may have been rendered again, or its Run button disabled, since
    const back = before && before !== document.body && before.isConnected ? before
      : document.getElementById(before?.id || 'run-btn');
    back?.focus({ preventScroll: true });
  };
}
