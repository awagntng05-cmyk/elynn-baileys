"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Time {
    client;
    /** When the first shard connect happened, reset if all shards disconnect. */
    connect = null;
    /** When all shards disconnected, reset on any shard connect. */
    disconnect = null;
    /** When the first shard ready happened, reset if all shards disconnect. */
    ready = null;
    /** When the most recent shard connect happened. */
    shardConnect = null;
    /** When the most recent shard disconnect happened. */
    shardDisconnect = null;
    /** When the most recent shard pre-ready happened. */
    shardPreReady = null;
    /** When the most recent shard ready happened. */
    shardReady = null;
    /** When the most recent shard resume happened. */
    shardResume = null;
    /** When the client started. */
    start = null;
    constructor(client) {
        Object.defineProperty(this, "client", {
            value: client,
            writable: false,
            enumerable: false,
            configurable: false
        });
    }
    /** @internal */
    _setConnect(value) {
        this.shardConnect = value;
        this.disconnect = null;
        if (!this.connect) {
            this.connect = value;
        }
    }
    /** @internal */
    _setDisconnect(value) {
        this.shardDisconnect = value;
        const noneReady = this.client.shards.every(shard => !shard.ready);
        if (noneReady) {
            this.connect = null;
            this.disconnect = value;
            this.ready = null;
            this.start = null;
        }
    }
    /** @internal */
    _setPreReady(value) {
        this.shardPreReady = value;
    }
    /** @internal */
    _setReady(value) {
        this.shardReady = value;
        if (!this.ready)
            this.ready = value;
    }
    /** @internal */
    _setResume(value) {
        this.shardResume = value;
    }
    /** @internal */
    _setStart(value) {
        if (!this.start) {
            this.start = value;
        }
    }
    reset() {
        this.connect = null;
        this.disconnect = null;
        this.ready = null;
        this.start = null;
        this.shardConnect = null;
        this.shardDisconnect = null;
        this.shardPreReady = null;
        this.shardReady = null;
        this.shardResume = null;
    }
    /** @internal */
    set(type, value) {
        switch (type) {
            case "connect": return this._setConnect(value);
            case "disconnect": return this._setDisconnect(value);
            case "preReady": return this._setPreReady(value);
            case "ready": return this._setReady(value);
            case "resume": return this._setResume(value);
            case "start": return this._setStart(value);
        }
    }
}
exports.default = Time;
