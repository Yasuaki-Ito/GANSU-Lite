/** Styles of the demo pages: the shared ones and those of the page */

import base from './demoPage.css?raw';
import wide from './demoPageWide.css?raw';
import compact from './demoPageCompact.css?raw';
import narrowWindow from './demoPageNarrow.css?raw';

let injected = false;

export function injectPageStyles(layout: 'wide' | 'compact', own: string): void {
  if (injected) return;
  injected = true;
  const style = document.createElement('style');
  style.textContent = base + (layout === 'wide' ? wide : compact) + own + narrowWindow;
  document.head.appendChild(style);
}
