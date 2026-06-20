"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mapRawToResolved = mapRawToResolved;
const Errors_1 = require("../Errors.cjs");
/**
 * Maps raw select menu values to resolved objects.
 *
 * If `ensurePresent` is false, values that aren't in `resolved` will be ignored.
 */
function mapRawToResolved(type, raw, resolved, ensurePresent = false) {
    return raw
        .map(id => {
        const value = resolved.get(id);
        if (!value && ensurePresent) {
            throw new Errors_1.WrapperError(`Failed to find ${type} in resolved data: ${id}`);
        }
        return value;
    })
        .filter(Boolean);
}
