"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const BaseEntitlement_1 = __importDefault(require("./BaseEntitlement.cjs"));
/** Represents a test entitlement. */
class TestEntitlement extends BaseEntitlement_1.default {
    constructor(data, client) {
        super(data, client);
    }
    /** Delete this entitlement. */
    async delete() {
        return this.client.rest.applications.deleteTestEntitlement(this.applicationID, this.id);
    }
    toJSON() {
        return {
            ...super.toJSON()
        };
    }
}
exports.default = TestEntitlement;
