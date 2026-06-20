"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/** @module MediaChannel */
const ThreadOnlyChannel_1 = __importDefault(require("./ThreadOnlyChannel.cjs"));
/** Represents a media channel. */
class MediaChannel extends ThreadOnlyChannel_1.default {
    constructor(data, client) {
        super(data, client);
    }
    toJSON() {
        return {
            ...super.toJSON(),
            type: this.type
        };
    }
}
exports.default = MediaChannel;
