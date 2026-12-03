import { pathToFileURL } from 'node:url';
const stubs = {
  'pinyin-pro': pathToFileURL('/workspace/mindtrace-portfolio-work/_deps/ai-desktop/node_modules/pinyin-pro/index.js').href,
};
export async function resolve(specifier, context, nextResolve) {
  if (stubs[specifier]) return { shortCircuit: true, url: stubs[specifier], format: 'commonjs' };
  if (specifier.startsWith('.') && !/\.[cm]?[jt]sx?$/.test(specifier) && !specifier.endsWith('.json')) {
    try { return await nextResolve(specifier + '.ts', context); }
    catch { return nextResolve(specifier + '.tsx', context); }
  }
  return nextResolve(specifier, context);
}
