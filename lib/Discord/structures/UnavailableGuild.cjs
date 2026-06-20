"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/** @module UnavailableGuild */
const Base_1 = __importDefault(require("./Base.cjs"));
/** Represents a guild that is unavailable. */
class UnavailableGuild extends Base_1.default {
    unavailable;
    constructor(data, client) {
        super(data.id, client);
        this.unavailable = data.unavailable;
    }
    toJSON() {
        return {
            ...super.toJSON(),
            unavailable: this.unavailable
        };
    }
}
exports.default = UnavailableGuild;
