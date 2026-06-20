"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/** @module TypedEmitter */
const Errors_1 = require("./Errors.cjs");
const node_events_1 = __importDefault(require("node:events"));
class TypedEmitter extends node_events_1.default {
    emit(eventName, ...args) {
        if (this.listenerCount(eventName) === 0) {
            if (eventName === "error") {
                throw new Errors_1.UncaughtError(args[0]);
            }
            return false;
        }
        return super.emit(eventName, ...args);
    }
}
exports.default = TypedEmitter;
