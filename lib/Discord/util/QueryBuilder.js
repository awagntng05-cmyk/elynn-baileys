"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class QueryBuilder extends URLSearchParams {
    set(name, value) {
        if (value === undefined) {
            if (this.has(name)) {
                this.delete(name);
            }
        }
        else {
            super.set(name, String(value));
        }
    }
    setIfPresent(name, value) {
        if (value !== undefined) {
            this.set(name, value);
        }
    }
}
exports.default = QueryBuilder;
