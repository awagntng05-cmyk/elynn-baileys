"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/** @module VoiceChannel */
const TextableVoiceChannel_1 = __importDefault(require("./TextableVoiceChannel.cjs"));
/** Represents a guild voice channel. */
class VoiceChannel extends TextableVoiceChannel_1.default {
    /** The status of this voice channel. */
    status;
    constructor(data, client) {
        super(data, client);
        this.status = null;
        this.update(data);
    }
    update(data) {
        this.status = data.status ?? null;
        super.update(data);
    }
    /**
     * Set a voice status in this channel.
     * @param status The voice status to set.
     */
    async setStatus(status) {
        return this.client.rest.channels.setVoiceStatus(this.id, status);
    }
    toJSON() {
        return {
            ...super.toJSON(),
            status: this.status,
            type: this.type
        };
    }
}
exports.default = VoiceChannel;
