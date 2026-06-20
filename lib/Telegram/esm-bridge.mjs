// ESM bridge — wraps CJS telegraf compiled output untuk elynn-baileys (ESM)
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

const tg = require('./index.js');

export const ElynnTelegraf   = tg.ElynnTelegraf;
export const Composer        = tg.Composer;
export const Context         = tg.Context;
export const Router          = tg.Router;
export const Telegram        = tg.Telegram;
export const TelegramError   = tg.TelegramError;
export const session         = tg.session;
export const MemorySessionStore = tg.MemorySessionStore;
export const deunionize      = tg.deunionize;
export const Types           = tg.Types;
export const Markup          = tg.Markup;
export const Input           = tg.Input;
export const Format          = tg.Format;
export const Scenes          = tg.Scenes;
export const TelegramButton  = tg.TelegramButton;
