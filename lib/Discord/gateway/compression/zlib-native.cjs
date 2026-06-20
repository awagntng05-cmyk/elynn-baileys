"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const base_1 = __importDefault(require("./base.cjs"));
const Errors_1 = require("../../util/Errors.cjs");
const node_zlib_1 = require("node:zlib");
class ZlibNativeCompressor extends base_1.default {
    _chunks;
    _decompressQueue;
    stream;
    constructor(shard) {
        super(shard);
        this._chunks = [];
        this._decompressQueue = Promise.resolve();
        this.stream = (0, node_zlib_1.createInflate)();
        this.stream.on("error", err => {
            this.shard.client.emit("error", new Errors_1.GatewayError(`zlib error: ${String(err)}`, 0));
        });
    }
    async decompress(data) {
        const isComplete = data.length >= 4 && data.readUInt32BE(data.length - 4) === 0xFFFF;
        let result = null;
        this._decompressQueue = this._decompressQueue.then(async () => new Promise(resolve => {
            // eslint-disable-next-line unicorn/consistent-function-scoping
            const onData = (chunk) => {
                this._chunks.push(chunk);
            };
            this.stream.on("data", onData);
            this.stream.write(data, error => {
                this.stream.off("data", onData);
                if (error) {
                    this.shard.client.emit("error", new Errors_1.GatewayError(`Failed to decompress zlib: ${String(error)}`, 0));
                    result = null;
                    resolve();
                    return;
                }
                if (isComplete) {
                    result = this._chunks.length === 0 ? null : Buffer.concat(this._chunks);
                    this._chunks = [];
                }
                resolve();
            });
        }));
        await this._decompressQueue;
        return result;
    }
}
exports.default = ZlibNativeCompressor;
