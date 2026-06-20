"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mention = exports.link = exports.pre = exports.code = exports.quote = exports.underline = exports.strikethrough = exports.spoiler = exports.italic = exports.bold = exports.fmt = exports.join = exports.FmtString = void 0;
exports.richTextPlain = exports.richTextBold = exports.richTextItalic = exports.richTextUnderline = exports.richTextStrikethrough = exports.richTextSpoiler = exports.richTextCode = exports.richTextCustomEmoji = exports.richTextUrl = exports.richTextEmailAddress = exports.richTextDateTime = exports.richTextTextMention = exports.richTextSubscript = exports.richTextSuperscript = exports.richTextMarked = exports.richTextMathematicalExpression = void 0;
const formatting_1 = require("./core/helpers/formatting");
Object.defineProperty(exports, "FmtString", { enumerable: true, get: function () { return formatting_1.FmtString; } });
exports.join = formatting_1.join;
exports.fmt = (0, formatting_1.createFmt)();
exports.bold = (0, formatting_1.createFmt)('bold');
exports.italic = (0, formatting_1.createFmt)('italic');
exports.spoiler = (0, formatting_1.createFmt)('spoiler');
exports.strikethrough = (0, formatting_1.createFmt)('strikethrough');
exports.underline = (0, formatting_1.createFmt)('underline');
exports.quote = (0, formatting_1.createFmt)('blockquote');
exports.code = (0, formatting_1.createFmt)('code');
const pre = (language) => (0, formatting_1.createFmt)('pre', { language });
exports.pre = pre;
const link = (content, url) => (0, formatting_1.linkOrMention)(content, { type: 'text_link', url });
exports.link = link;
const mention = (name, user) => typeof user === 'number'
    ? (0, exports.link)(name, 'tg://user?id=' + user)
    : (0, formatting_1.linkOrMention)(name, {
        type: 'text_mention',
        user,
    });
exports.mention = mention;
const richTextPlain = (text) => ({ type: "plain", text });
exports.richTextPlain = richTextPlain;
const richTextBold = (text) => ({ type: "bold", text });
exports.richTextBold = richTextBold;
const richTextItalic = (text) => ({ type: "italic", text });
exports.richTextItalic = richTextItalic;
const richTextUnderline = (text) => ({ type: "underline", text });
exports.richTextUnderline = richTextUnderline;
const richTextStrikethrough = (text) => ({ type: "strikethrough", text });
exports.richTextStrikethrough = richTextStrikethrough;
const richTextSpoiler = (text) => ({ type: "spoiler", text });
exports.richTextSpoiler = richTextSpoiler;
const richTextCode = (text) => ({ type: "code", text });
exports.richTextCode = richTextCode;
const richTextCustomEmoji = (text, custom_emoji_id) => ({ type: "custom_emoji", text, custom_emoji_id });
exports.richTextCustomEmoji = richTextCustomEmoji;
const richTextUrl = (text, url) => ({ type: "url", text, url });
exports.richTextUrl = richTextUrl;
const richTextEmailAddress = (text, email_address) => ({ type: "email_address", text, email_address });
exports.richTextEmailAddress = richTextEmailAddress;
const richTextDateTime = (text, unix_time, date_time_format) => ({ type: "date_time", text, unix_time, date_time_format });
exports.richTextDateTime = richTextDateTime;
const richTextTextMention = (text, user) => ({ type: "text_mention", text, user });
exports.richTextTextMention = richTextTextMention;
const richTextSubscript = (text) => ({ type: "subscript", text });
exports.richTextSubscript = richTextSubscript;
const richTextSuperscript = (text) => ({ type: "superscript", text });
exports.richTextSuperscript = richTextSuperscript;
const richTextMarked = (text) => ({ type: "marked", text });
exports.richTextMarked = richTextMarked;
const richTextMathematicalExpression = (text, mathematical_expression) => ({ type: "mathematical_expression", text, mathematical_expression });
exports.richTextMathematicalExpression = richTextMathematicalExpression;
