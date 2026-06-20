"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const BaseEntitlement_1 = __importDefault(require("./BaseEntitlement.cjs"));
/** Represents an entitlement. */
class Entitlement extends BaseEntitlement_1.default {
    endsAt;
    startsAt;
    subscriptionID;
    constructor(data, client) {
        super(data, client);
        this.endsAt = data.ends_at ? new Date(data.ends_at) : null;
        this.startsAt = data.starts_at ? new Date(data.starts_at) : null;
        this.subscriptionID = data.subscription_id;
    }
    toJSON() {
        return {
            ...super.toJSON(),
            endsAt: this.endsAt?.getTime() || null,
            startsAt: this.startsAt?.getTime() || null,
            subscriptionID: this.subscriptionID
        };
    }
}
exports.default = Entitlement;
