import { defineConfig } from 'vite';

/**
 * Inline the (small) stylesheet into index.html so the first paint does not
 * wait for an extra CSS request. Font URLs are rewritten to stay correct.
 */
function inlineCss() {
  return {
    name: 'inline-css',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const html = Object.values(bundle).find((f) => f.fileName === 'index.html');
      if (!html) return;
      for (const [name, file] of Object.entries(bundle)) {
        if (!name.endsWith('.css')) continue;
        const css = String(file.source).replace(/url\(\.\//g, 'url(./assets/');
        const tag = new RegExp(`<link[^>]+href="\\./${name.replace(/[.]/g, '\\.')}"[^>]*>`);
        if (!tag.test(html.source)) continue;
        html.source = html.source.replace(tag, () => `<style>${css}</style>`);
        delete bundle[name];
      }
    },
  };
}

export default defineConfig({
  base: './',
  build: { target: 'es2020' },
  plugins: [inlineCss()],
});
