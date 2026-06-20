import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_BASE = path.resolve(__dirname, '../../elynn/plugins');

function _wrap(plugin) {
  return async function(params = {}) {
    const getInput = (_, k) => params[k];
    return plugin.handler({ query: params, body: params }, getInput, null);
  };
}

const _plugins = {};
const _errors = [];
const _promises = [];

function _load(key, relPath) {
  _promises.push((async () => {
    try {
      const absPath = path.resolve(PLUGIN_BASE, relPath);
      const mod = await import(absPath);
      const plugin = mod.default ?? mod;
      if (typeof plugin.handler === 'function') {
        _plugins[key] = _wrap(plugin);
        _plugins[key]._meta = plugin;
      } else {
        _errors.push(`${key}: no handler function`);
      }
    } catch(_e) {
      _errors.push(`${key}: ${_e.message}`);
    }
  })());
}

// AI
_load('ai',        'ai/deepseekr1.js');
_load('deepseek',  'ai/deepseekr1.js');
_load('qwq',       'ai/qwq32b.js');
_load('glm',       'ai/glm47flash.js');
_load('gpt',       'ai/gptoss120b.js');
_load('gita',      'ai/gita.js');

// BERITA
_load('cnbc',      'berita/cnbcindonesia.js');
_load('cnn',       'berita/cnn.js');
_load('kompas',    'berita/kompas.js');
_load('antara',    'berita/antara.js');
_load('liputan6',  'berita/liputan6.js');
_load('merdeka',   'berita/merdeka.js');
_load('sindo',     'berita/sindonews.js');
_load('tribun',    'berita/tribunnews.js');

// DOWNLOADER
_load('tiktok',    'downloader/tiktok.js');
_load('tiktokhd',  'downloader/tiktokhd.js');
_load('twitter',   'downloader/twitter.js');
_load('fb',        'downloader/facebook.js');
_load('douyin',    'downloader/douyin.js');
_load('snack',     'downloader/snackvideo.js');
_load('soundcloud','downloader/soundcloud.js');
_load('ummy',      'downloader/ummy.js');
_load('lahelu',    'downloader/lahelu.js');

// SEARCH
_load('yt',        'search/youtube.js');
_load('brave',     'search/brave.js');
_load('ddg',       'search/duckduckgo.js');
_load('bimg',      'search/bimg.js');
_load('pin',       'search/pinterest.js');
_load('resep',     'search/resep.js');
_load('mcpedl',    'search/mcpedl.js');
_load('manga',     'search/mangatoon.js');
_load('otaku',     'search/otakotaku.js');
_load('apple',     'search/applemusic.js');

// INFO
_load('cuaca',     'info/cuaca.js');
_load('bmkg',      'info/bmkg.js');
_load('jadwaltv',  'info/jadwaltv.js');

// MAKER
_load('brat',      'maker/brat.js');
_load('bratvid',   'maker/bratvid.js');

await Promise.all(_promises);

if (_errors.length > 0) {
  console.warn(`\n⚠️  ${_errors.length} plugin gagal load:`);
  _errors.forEach(e => console.warn('  -', e));
}

export default _plugins;
export const listPlugins = () => Object.keys(_plugins);
