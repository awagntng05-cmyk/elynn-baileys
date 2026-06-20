"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/** @module InviteRole */
const Base_1 = __importDefault(require("./Base.cjs"));
const Permission_1 = __importDefault(require("./Permission.cjs"));
const Errors_1 = require("../util/Errors.cjs");
/** Represents a partial role for an invite. */
class InviteRole extends Base_1.default {
    _cachedCompleteRole;
    _cachedGuild;
    /**
     * The color of this role.
     * @deprecated Use {@link Role#colors | Role#colors.primaryColor} instead.
     */
    color;
    /** The colors of this role. */
    colors;
    guild;
    /** The id of the guild this role is in. */
    guildID;
    /** The icon has of this role. */
    icon;
    /** The name of this role. */
    name;
    /** The permissions of this role. */
    permissions;
    /** The position of this role. */
    position;
    /** The unicode emoji of this role. */
    unicodeEmoji;
    constructor(data, client, guildID, guild) {
        super(data.id, client);
        this.color = data.color;
        this.colors = {
            primaryColor: data.colors.primary_color,
            secondaryColor: data.colors.secondary_color,
            tertiaryColor: data.colors.tertiary_color
        };
        this.guild = guild;
        this.guildID = guildID;
        this.icon = data.icon ?? null;
        this.name = data.name;
        this.permissions = new Permission_1.default(data.permissions);
        this.position = data.position;
        this.unicodeEmoji = null;
        this.update(data);
    }
    /** The guild this role is in. This will throw an error if the guild is not cached. */
    get completeGuild() {
        this._cachedGuild ??= this.client.guilds.get(this.guildID);
        if (!this._cachedGuild) {
            if (this.client.options.restMode) {
                throw new Errors_1.UncachedError(`${this.constructor.name}#completeGuild is not present when rest mode is enabled.`);
            }
            if (!this.client.shards.connected) {
                throw new Errors_1.UncachedError(`${this.constructor.name}#completeGuild is not present without a gateway connection.`);
            }
            throw new Errors_1.UncachedError(`${this.constructor.name}#completeGuild is not present.`);
        }
        return this._cachedGuild;
    }
    /** The complete role this InviteRole represents, if cached. */
    get completeRole() {
        return this._cachedCompleteRole ??= this.client.guilds.get(this.guildID)?.roles.get(this.id);
    }
    /** A string that will mention this role. */
    get mention() {
        return `<@&${this.id}>`;
    }
    /**
     * Delete this role.
     * @param reason The reason for deleting the role.
     */
    async delete(reason) {
        return this.client.rest.guilds.deleteRole(this.guildID, this.id, reason);
    }
    /**
     * Edit this role.
     * @param options The options for editing the role.
     */
    async edit(options) {
        return this.client.rest.guilds.editRole(this.guildID, this.id, options);
    }
    /** Get the complete role this InviteRole represents. */
    async getCompleteRole() {
        if (this.completeRole)
            return this.completeRole;
        const role = await this.client.rest.guilds.getRole(this.guildID, this.id);
        this._cachedCompleteRole = role;
        return role;
    }
    toJSON() {
        return {
            ...super.toJSON(),
            color: this.color,
            colors: this.colors,
            guild: this.guild.toJSON(),
            guildID: this.guildID,
            icon: this.icon,
            name: this.name,
            permissions: this.permissions.toJSON(),
            position: this.position,
            unicodeEmoji: this.unicodeEmoji
        };
    }
}
exports.default = InviteRole;
