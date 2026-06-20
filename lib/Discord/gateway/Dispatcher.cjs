"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const DefaultDispatchEvents = __importStar(require("./events.cjs"));
class Dispatcher {
    manager;
    events = new Map();
    constructor(manager) {
        Object.defineProperty(this, "manager", {
            value: manager,
            writable: false,
            enumerable: false,
            configurable: false
        });
        const type = this.manager.options.dispatcher.blacklist === null ? "blacklist" :
            (this.manager.options.dispatcher.whitelist === null ? "whitelist" : "none");
        for (const [event, fn] of Object.entries(DefaultDispatchEvents)) {
            if (type === "none" ||
                (type === "whitelist" && this.manager.options.dispatcher.whitelist?.includes(event)) ||
                (type === "blacklist" && !this.manager.options.dispatcher.blacklist?.includes(event))) {
                this.register(event, fn);
            }
        }
    }
    handle(data, shard) {
        const event = data.t;
        if (!this.events.has(event))
            return;
        const arr = this.events.get(event);
        for (const fn of arr)
            fn(data.d, shard);
    }
    register(event, fn, replace = false) {
        if (!this.events.has(event))
            this.events.set(event, []);
        const arr = this.events.get(event);
        if (replace && arr.length !== 0)
            arr.splice(0, arr.length);
        arr.push(fn);
    }
    unregister(event, fn) {
        if (!this.events.has(event))
            return;
        const arr = this.events.get(event);
        if (fn) {
            const index = arr.indexOf(fn);
            if (index !== -1)
                arr.splice(index, 1);
        }
        else
            arr.splice(0, arr.length);
    }
}
exports.default = Dispatcher;
