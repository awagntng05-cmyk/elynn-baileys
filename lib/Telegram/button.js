"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.text = text;
exports.contactRequest = contactRequest;
exports.locationRequest = locationRequest;
exports.pollRequest = pollRequest;
exports.userRequest = userRequest;
exports.botRequest = botRequest;
exports.groupRequest = groupRequest;
exports.channelRequest = channelRequest;
exports.url = url;
exports.callback = callback;
exports.switchToChat = switchToChat;
exports.switchToCurrentChat = switchToCurrentChat;
exports.game = game;
exports.pay = pay;
exports.login = login;
exports.webApp = webApp;
function text(text, hide = false) {
    return { text, hide };
}
function contactRequest(text, hide = false) {
    return { text, request_contact: true, hide };
}
function locationRequest(text, hide = false) {
    return { text, request_location: true, hide };
}
function pollRequest(text, type, hide = false) {
    return { text, request_poll: { type }, hide };
}
function userRequest(text, 
/** Must fit in a signed 32 bit int */
request_id, extra, hide = false) {
    return {
        text,
        request_users: { request_id, ...extra },
        hide,
    };
}
function botRequest(text, 
/** Must fit in a signed 32 bit int */
request_id, extra, hide = false) {
    return {
        text,
        request_users: { request_id, user_is_bot: true, ...extra },
        hide,
    };
}
function groupRequest(text, 
/** Must fit in a signed 32 bit int */
request_id, extra, hide = false) {
    return {
        text,
        request_chat: { request_id, chat_is_channel: false, ...extra },
        hide,
    };
}
function channelRequest(text, 
/** Must fit in a signed 32 bit int */
request_id, extra, hide = false) {
    return {
        text,
        request_chat: { request_id, chat_is_channel: true, ...extra },
        hide,
    };
}
function url(text, url, hide = false) {
    return { text, url, hide };
}
function callback(text, data, hide = false) {
    return { text, callback_data: data, hide };
}
function switchToChat(text, value, hide = false) {
    return { text, switch_inline_query: value, hide };
}
function switchToCurrentChat(text, value, hide = false) {
    return { text, switch_inline_query_current_chat: value, hide };
}
function game(text, hide = false) {
    return { text, callback_game: {}, hide };
}
function pay(text, hide = false) {
    return { text, pay: true, hide };
}
function login(text, url, opts = {}, hide = false) {
    return {
        text,
        login_url: { ...opts, url },
        hide,
    };
}
function webApp(text, url, hide = false
// works as both InlineKeyboardButton and KeyboardButton
) {
    return {
        text,
        web_app: { url },
        hide,
    };
}
// ─── Bot API 9.4 – Button Style & Custom Emoji Icon ───────────────────────────
/**
 * Create a callback button with a color style (Bot API 9.4+).
 * @param text Button label
 * @param data Callback data (max 64 bytes)
 * @param style Visual color style: 'primary' (blue), 'success' (green), 'danger' (red)
 * @param hide Whether to hide the button
 */
function styledCallback(text, data, style, hide = false) {
    return { text, callback_data: data, style, hide };
}
/**
 * Create a URL button with a color style (Bot API 9.4+).
 * @param text Button label
 * @param url URL to open
 * @param style Visual color style: 'primary' (blue), 'success' (green), 'danger' (red)
 * @param hide Whether to hide the button
 */
function styledUrl(text, url, style, hide = false) {
    return { text, url, style, hide };
}
/**
 * Create a callback button with a custom emoji icon (Bot API 9.4+).
 * Requires the bot owner to have Telegram Premium.
 * @param text Button label
 * @param data Callback data (max 64 bytes)
 * @param iconCustomEmojiId Custom emoji identifier to display on the button
 * @param hide Whether to hide the button
 */
function iconCallback(text, data, iconCustomEmojiId, hide = false) {
    return { text, callback_data: data, icon_custom_emoji_id: iconCustomEmojiId, hide };
}
/**
 * Create a fully styled callback button with both color style and custom emoji (Bot API 9.4+).
 * @param text Button label
 * @param data Callback data (max 64 bytes)
 * @param style Visual color style: 'primary' (blue), 'success' (green), 'danger' (red)
 * @param iconCustomEmojiId Custom emoji identifier to display on the button
 * @param hide Whether to hide the button
 */
function styledIconCallback(text, data, style, iconCustomEmojiId, hide = false) {
    return { text, callback_data: data, style, icon_custom_emoji_id: iconCustomEmojiId, hide };
}
exports.styledCallback = styledCallback;
exports.styledUrl = styledUrl;
exports.iconCallback = iconCallback;
exports.styledIconCallback = styledIconCallback;
