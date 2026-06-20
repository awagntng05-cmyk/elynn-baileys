"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/** @module LobbyMember */
const Base_1 = __importDefault(require("./Base.cjs"));
class LobbyMember extends Base_1.default {
    flags;
    lobbyID;
    metadata;
    constructor(data, client, lobbyID) {
        super(data.id, client);
        this.flags = data.flags;
        this.lobbyID = lobbyID;
        this.metadata = data.metadata;
    }
    /**
     * Remove this member from the lobby.
     */
    async remove() {
        return this.client.rest.lobbies.removeMember(this.lobbyID, this.id);
    }
    toJSON() {
        return {
            ...super.toJSON(),
            flags: this.flags,
            lobbyID: this.lobbyID,
            metadata: this.metadata
        };
    }
}
exports.default = LobbyMember;
