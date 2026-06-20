"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/* eslint-disable @typescript-eslint/ban-ts-comment, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access */
const base_1 = __importDefault(require("./base.cjs"));
const Errors_1 = require("../../util/Errors.cjs");
// @ts-ignore only in node >=22.15.0
const node_zlib_1 = require("node:zlib");
class ZstdNativeCompressor extends base_1.default {
    _decompressQueue;
    stream;
    constructor(shard) {
        super(shard);
        this._decompressQueue = Promise.resolve();
        this.stream = (0, node_zlib_1.createZstdDecompress)({ chunkSize: 65535 });
        // @ts-ignore only in node >=22.15.0
        this.stream.on("error", err => {
            this.shard.client.emit("error", new Errors_1.GatewayError(`zstd error: ${String(err)}`, 0));
        });
    }
    async decompress(data) {
        let result = null;
        this._decompressQueue = this._decompressQueue.then(async () => await new Promise(resolve => {
            const chunks = [];
            const onData = (chunk) => {
                chunks.push(chunk);
            };
            this.stream.on("data", onData);
            // @ts-ignore only in node >=22.15.0
            this.stream.write(data, "binary", error => {
                this.stream.off("data", onData);
                if (error) {
                    this.shard.client.emit("error", new Errors_1.GatewayError(`Failed to decompress zstd: ${String(error)}`, 0));
                    result = null;
                    resolve();
                    return;
                }
                result = chunks.length === 0 ? null : Buffer.concat(chunks);
                resolve();
            });
        }));
        await this._decompressQueue;
        return result;
    }
}
exports.default = ZstdNativeCompressor;
