"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/** @module Attachment */
const Base_1 = __importDefault(require("./Base.cjs"));
const Application_1 = __importDefault(require("./Application.cjs"));
/** Represents a file attachment. */
class Attachment extends Base_1.default {
    /** For Clips, the application in the stream, if recognized. */
    application;
    /** For Clips, when the clip was created. */
    clipCreatedAt;
    /** For Clips, array of users who were in the stream. */
    clipParticipants;
    /** The mime type of this attachment. */
    contentType;
    /** The description of this attachment. */
    description;
    /** The duration of the attached audio file, if voice message. */
    durationSecs;
    /** If this attachment is ephemeral. Ephemeral attachments will be removed after a set period of time. */
    ephemeral;
    /** The filename of this attachment. */
    filename;
    /** The {@link Constants~AttachmentFlags | Attachment Flags } of this image. */
    flags;
    /** The height of this attachment, if an image. */
    height;
    /** A proxied url of this attachment. */
    proxyURL;
    /** The size of this attachment. */
    size;
    /** The title of this attachment. */
    title;
    /** The source url of this attachment. */
    url;
    /** Base64 encoded bytearray representing a sampled waveform for voice messages. */
    waveform;
    /** The width of this attachment, if an image. */
    width;
    constructor(data, client) {
        super(data.id, client);
        this.application = data.application ? new Application_1.default(data.application, client) : undefined;
        this.clipCreatedAt = data.clip_created_at ? new Date(data.clip_created_at) : undefined;
        this.clipParticipants = data.clip_participants ? data.clip_participants.map(user => client.users.update(user)) : undefined;
        this.contentType = data.content_type;
        this.description = data.description;
        this.durationSecs = data.duration_secs;
        this.ephemeral = data.ephemeral;
        this.filename = data.filename;
        this.flags = data.flags ?? 0;
        this.height = data.height;
        this.proxyURL = data.proxy_url;
        this.size = data.size;
        this.url = data.url;
        this.waveform = data.waveform;
        this.width = data.width;
    }
    toJSON() {
        return {
            ...super.toJSON(),
            contentType: this.contentType,
            description: this.description,
            ephemeral: this.ephemeral,
            filename: this.filename,
            flags: this.flags,
            height: this.height,
            proxyURL: this.proxyURL,
            size: this.size,
            title: this.title,
            url: this.url,
            width: this.width
        };
    }
}
exports.default = Attachment;
