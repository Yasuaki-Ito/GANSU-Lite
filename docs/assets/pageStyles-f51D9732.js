const t=`/* Layout of the demo pages */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
body {
  background: var(--color-bg);
  color: var(--color-text);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  min-height: 100vh;
}
.opt-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--color-border);
}
.opt-header-left {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.opt-back-link {
  font-size: 0.75rem;
  color: var(--color-link);
  text-decoration: none;
}
.opt-back-link:hover {
  text-decoration: underline;
}
.opt-title {
  font-size: 1rem;
  font-weight: 600;
}
.opt-header-right {
  display: flex;
  gap: 6px;
}
.opt-header-right button {
  background: none;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 4px 8px;
  cursor: pointer;
  color: var(--color-text);
  font-size: 0.8rem;
}
.opt-header-right button:hover {
  background: var(--color-surface-alt);
}
.opt-content {
  display: flex;
  gap: 20px;
}
.opt-panel {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 16px 18px;
}
.opt-controls {
  flex: 0 0 300px;
}
.opt-graph-panel {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 8px;
}
.opt-controls h2 {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin: 14px 0 8px;
}
.opt-controls h2:first-child {
  margin-top: 0;
}
.opt-scenario-grid {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.opt-scenario-card:hover {
  background: var(--color-surface-alt);
}
.opt-scenario-card.selected {
  border-color: var(--color-accent);
  background: var(--color-surface-alt);
  box-shadow: 0 0 0 1px var(--color-accent);
}
.opt-run-btn {
  width: 100%;
  margin-top: 14px;
  padding: 10px;
  border: none;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  background: var(--color-accent);
  color: var(--color-accent-on);
  transition: background 0.15s;
}
.opt-run-btn:hover:not([disabled]) {
  background: var(--color-accent-hover);
}
.opt-run-btn[disabled] {
  opacity: 0.6;
  cursor: not-allowed;
}
.opt-summary {
  margin-top: 14px;
  padding: 12px;
  background: var(--color-surface-alt);
  border-radius: 8px;
  border: 1px solid var(--color-border);
}
.opt-summary td {
  padding: 3px 4px;
}
#graph-container {
  width: 100%;
  text-align: center;
}
.opt-hint {
  color: var(--color-text-dim);
  font-size: 0.85rem;
  padding: 60px 20px;
}
.opt-stop-btn {
  width: 100%;
  margin-top: 6px;
  padding: 8px;
  border: 1px solid var(--color-error);
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  background: none;
  color: var(--color-error);
}
.opt-progress-bar {
  height: 100%;
  background: var(--color-accent);
  border-radius: 3px;
  transition: width 0.2s ease;
}
.opt-progress-text {
  font-size: 0.72rem;
  color: var(--color-text-dim);
  text-align: center;
  margin-top: 4px;
}
`,a=`/* Demo pages with a wide control column of small cards */
.opt-category-row {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.opt-scenario-card {
  padding: 5px 10px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.15s;
  flex: 0 0 auto;
}
.opt-scenario-card strong {
  display: block;
  font-size: 0.78rem;
  white-space: nowrap;
}
.conv-desc {
  display: block !important;
  font-size: 0.68rem;
  color: var(--color-text-dim);
}
.opt-summary h3 {
  font-size: 0.82rem;
  color: var(--color-converged);
  margin-bottom: 8px;
}
.opt-progress {
  height: 6px;
  background: var(--color-progress-bg, #e0e4ea);
  border-radius: 3px;
  margin-top: 12px;
  overflow: hidden;
}
.opt-summary table {
  width: 100%;
  font-size: 0.78rem;
  border-collapse: collapse;
}
.opt-summary th {
  font-size: 0.68rem;
  color: var(--color-text-dim);
  text-align: left;
  padding: 2px 4px;
  font-weight: 500;
}
.opt-page {
  max-width: 960px;
  margin: 0 auto;
  padding: 16px 20px;
}
`,p=`/* Demo pages with a narrow control column of one-line cards */
.opt-page {
  max-width: 980px;
  margin: 0 auto;
  padding: 16px 20px;
}
.opt-controls h2 {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin: 10px 0 5px;
}
.opt-scenario-grid {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.opt-scenario-card {
  padding: 7px 12px;
  border: 2px solid var(--color-border);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s;
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.opt-scenario-card:hover {
  background: var(--color-surface-alt);
  border-color: var(--color-text-dim);
}
.opt-scenario-card strong {
  font-size: 0.85rem;
  white-space: nowrap;
}
.conv-desc {
  font-size: 0.7rem;
  color: var(--color-text-dim);
}
.opt-progress {
  height: 6px;
  background: var(--color-progress-bg, #e0e4ea);
  border-radius: 3px;
  margin-top: 10px;
  overflow: hidden;
}
`,i=`/* Narrow windows; comes after the styles of the page */
@media (max-width: 700px) {
  .opt-content {
    flex-direction: column;
  }
  .opt-controls {
    flex: none;
  }
}
`;let o=!1;function c(r,e){if(o)return;o=!0;const n=document.createElement("style");n.textContent=t+(r==="wide"?a:p)+e+i,document.head.appendChild(n)}export{c as i};
