"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const base_1 = __importDefault(require("./base.cjs"));
const Errors_1 = require("../../util/Errors.cjs");
const zlib_sync_1 = __importDefault(require("zlib-sync"));
class ZlibSyncCompressor extends base_1.default {
    _sharedZLib;
    constructor(shard) {
        super(shard);
        this._sharedZLib = new zlib_sync_1.default.Inflate({ chunkSize: 128 * 1024 });
    }
    async decompress(data) {
        if (data.length >= 4 && data.readUInt32BE(data.length - 4) === 0xFFFF) {
            // store the current pointer for slicing buffers after pushing.
            this._sharedZLib.push(data, zlib_sync_1.default.Z_SYNC_FLUSH);
            if (this._sharedZLib.err) {
                this.shard.client.emit("error", new Errors_1.GatewayError(`zlib error ${this._sharedZLib.err}: ${this._sharedZLib.msg ?? ""}`, 0));
                return null;
            }
            data = Buffer.isBuffer(this._sharedZLib.result) ? this._sharedZLib.result : Buffer.from(this._sharedZLib.result ?? "");
            return data;
        }
        else {
            this._sharedZLib.push(data, false);
            return null;
        }
    }
}
exports.default = ZlibSyncCompressor;
