"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const base_1 = __importDefault(require("./base.cjs"));
const Errors_1 = require("../../util/Errors.cjs");
const pako_1 = require("pako");
class PakoCompression extends base_1.default {
    _sharedZLib;
    constructor(shard) {
        super(shard);
        this._sharedZLib = new pako_1.Inflate({ chunkSize: 128 * 1024 });
    }
    async decompress(data) {
        if (data.length >= 4 && data.readUInt32BE(data.length - 4) === 0xFFFF) {
            // store the current pointer for slicing buffers after pushing.
            const currentPointer = this._sharedZLib.strm?.next_out;
            this._sharedZLib.push(data, pako_1.constants.Z_SYNC_FLUSH);
            if (this._sharedZLib.err) {
                this.shard.client.emit("error", new Errors_1.GatewayError(`zlib error ${this._sharedZLib.err}: ${this._sharedZLib.msg ?? ""}`, 0));
                return null;
            }
            if (this._sharedZLib.chunks.length === 0) {
                // The current buffer hasn't been flushed
                data = Buffer.from(this._sharedZLib.strm.output.slice(currentPointer));
            }
            else {
                // Buffers have been flushed one or more times
                data = Buffer.concat([
                    this._sharedZLib.chunks[0].slice(currentPointer),
                    ...this._sharedZLib.chunks.slice(1),
                    this._sharedZLib.strm.output
                ]);
                this._sharedZLib.chunks = [];
            }
            return data;
        }
        else {
            this._sharedZLib.push(data, false);
            return null;
        }
    }
}
exports.default = PakoCompression;
