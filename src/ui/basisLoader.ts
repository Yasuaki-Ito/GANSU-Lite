/** Basis set files (Gaussian format) from public/basis, each loaded once */

const texts = new Map<string, Promise<string>>();

/** Text of basis/<name>.gbs; auxiliary sets are under auxiliary/ */
export function loadBasisGBS(name: string): Promise<string> {
  let text = texts.get(name);
  if (!text) {
    text = fetch(`${import.meta.env.BASE_URL}basis/${name.toLowerCase()}.gbs`).then(r => {
      if (!r.ok) throw new Error(`Failed to load basis set ${name}: HTTP ${r.status}`);
      return r.text();
    });
    text.catch(() => texts.delete(name)); // try again next time
    texts.set(name, text);
  }
  return text;
}
