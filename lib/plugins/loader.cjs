"use strict";

let _cache = null;

async function _load() {
  if (_cache) return _cache;
  const mod = await import('./loader.js');
  _cache = mod;
  return mod;
}

module.exports = new Proxy({}, {
  get(_, prop) {
    if (prop === 'then' || prop === '__esModule') return undefined;
    if (prop === 'listPlugins') {
      return async function() {
        const mod = await _load();
        return mod.listPlugins();
      };
    }
    if (prop === 'default') {
      return _load().then(m => m.default);
    }
    return undefined;
  }
});
