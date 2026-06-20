/**
 * elynn@Changes --- Text Sticker generator.
 *
 * Implements WA's "Text Stickers" feature, announced officially on
 * blog.whatsapp.com (Jan 7 2026, "Level Up Your WhatsApp Group Chats With
 * New Member Tags, Text Stickers, and More"):
 *   "you can now turn any word into a sticker by typing your text into
 *    Sticker Search."
 *
 * IMPORTANT — protocol note: WA's "Sticker Search" is a client-side / app
 * UI feature (local rendering + Meta's closed sticker search index). There
 * is no dedicated wire-protocol message type for it — the result a user
 * sends is just a normal stickerMessage (image/webp), identical to what
 * Baileys already sends via the sticker pack pipeline in messages.js.
 *
 * This util renders the *client-side* part ourselves (text -> styled
 * image -> webp), so elynn-baileys can produce the same end result
 * (a valid stickerMessage) without depending on WA's internal sticker
 * search service, which isn't reachable over the protocol Baileys speaks.
 *
 * Output of `renderTextSticker()` is a webp Buffer ready to be passed as
 * the `sticker` field of `sock.sendMessage(jid, { sticker: buffer })`,
 * exactly like any other sticker in this library.
 */
import { Boom } from '@hapi/boom';
import { getImageProcessingLibrary } from './messages-media.js';

const MAX_TEXT_LENGTH = 60;
const STICKER_SIZE = 512;

const DEFAULT_STYLE = {
    backgroundColor: '#FFFFFF',
    textColor: '#000000',
    fontFamily: 'sans-serif',
    fontWeight: 'bold',
    padding: 48,
};

/**
 * Renders a single word/phrase into a square WhatsApp-compatible sticker (webp).
 *
 * @param {string} text - The text to render (e.g. a word typed into "Sticker Search").
 * @param {object} [options]
 * @param {string} [options.backgroundColor='#FFFFFF'] - CSS color for the sticker background.
 * @param {string} [options.textColor='#000000'] - CSS color for the text.
 * @param {string} [options.fontFamily='sans-serif'] - Font family available on the system/canvas.
 * @param {string} [options.fontWeight='bold'] - CSS font-weight.
 * @returns {Promise<Buffer>} webp-encoded sticker buffer, ready for sock.sendMessage(jid, { sticker: buffer }).
 */
export async function renderTextSticker(text, options = {}) {
    if (typeof text !== 'string' || !text.trim()) {
        throw new Boom('text is required to render a text sticker', { statusCode: 400 });
    }
    const trimmed = text.trim();
    if (trimmed.length > MAX_TEXT_LENGTH) {
        throw new Boom(`text exceeds max length of ${MAX_TEXT_LENGTH} characters`, { statusCode: 400 });
    }

    const style = { ...DEFAULT_STYLE, ...options };

    // canvas is an existing dependency of this package (see package.json).
    let canvasLib;
    try {
        canvasLib = await import('canvas');
    } catch {
        throw new Boom('The "canvas" package is required to render text stickers but is not installed.', { statusCode: 500 });
    }
    const { createCanvas } = canvasLib;

    const canvas = createCanvas(STICKER_SIZE, STICKER_SIZE);
    const ctx = canvas.getContext('2d');

    // Background
    ctx.fillStyle = style.backgroundColor;
    ctx.fillRect(0, 0, STICKER_SIZE, STICKER_SIZE);

    // Auto-fit font size so the text (possibly multi-line) fits within the
    // sticker bounds, shrinking from a large starting size.
    const maxWidth = STICKER_SIZE - style.padding * 2;
    const maxHeight = STICKER_SIZE - style.padding * 2;
    let fontSize = 160;
    let lines = [trimmed];

    const wrapText = (size) => {
        ctx.font = `${style.fontWeight} ${size}px ${style.fontFamily}`;
        const words = trimmed.split(/\s+/);
        const wrapped = [];
        let current = '';
        for (const word of words) {
            const test = current ? `${current} ${word}` : word;
            if (ctx.measureText(test).width <= maxWidth || !current) {
                current = test;
            } else {
                wrapped.push(current);
                current = word;
            }
        }
        if (current) wrapped.push(current);
        return wrapped;
    };

    while (fontSize > 24) {
        lines = wrapText(fontSize);
        const lineHeight = fontSize * 1.15;
        const totalHeight = lineHeight * lines.length;
        const widestLine = Math.max(...lines.map(l => ctx.measureText(l).width));
        if (totalHeight <= maxHeight && widestLine <= maxWidth) {
            break;
        }
        fontSize -= 4;
    }

    ctx.font = `${style.fontWeight} ${fontSize}px ${style.fontFamily}`;
    ctx.fillStyle = style.textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const lineHeight = fontSize * 1.15;
    const startY = STICKER_SIZE / 2 - (lineHeight * (lines.length - 1)) / 2;
    lines.forEach((line, i) => {
        ctx.fillText(line, STICKER_SIZE / 2, startY + i * lineHeight);
    });

    const pngBuffer = canvas.toBuffer('image/png');

    // Convert PNG -> WebP using the same image-processing pipeline the rest
    // of the library already relies on (sharp / @napi-rs/image), so output
    // is guaranteed to be a valid WA sticker (webp, <=1MB, 512x512).
    const lib = await getImageProcessingLibrary();
    let webpBuffer;
    if ('sharp' in lib && lib.sharp?.default) {
        webpBuffer = await lib.sharp.default(pngBuffer)
            .resize(STICKER_SIZE, STICKER_SIZE, { fit: 'inside' })
            .webp({ quality: 90 })
            .toBuffer();
    } else if ('image' in lib && lib.image?.Transformer) {
        webpBuffer = await new lib.image.Transformer(pngBuffer)
            .resize(STICKER_SIZE, STICKER_SIZE)
            .webp(90);
    } else {
        throw new Boom('No image processing library (sharp or @napi-rs/image) available to encode the sticker as WebP.', { statusCode: 500 });
    }

    if (webpBuffer.length > 1024 * 1024) {
        throw new Boom('Generated text sticker exceeds the 1MB WhatsApp sticker size limit.', { statusCode: 400 });
    }

    return webpBuffer;
}
