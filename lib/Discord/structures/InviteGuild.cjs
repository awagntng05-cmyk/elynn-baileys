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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/** @module InviteGuild */
const Base_1 = __importDefault(require("./Base.cjs"));
const Routes = __importStar(require("../util/Routes.cjs"));
/** Represents a guild received via an invite. */
class InviteGuild extends Base_1.default {
    _cachedCompleteGuild;
    /** The hash of this guild's banner. */
    banner;
    /** The description of this guild. */
    description;
    /** The [features](https://discord.com/developers/docs/resources/guild#guild-object-guild-features) this guild has. */
    features;
    /** The icon hash of this guild. */
    icon;
    /** The name of this guild. */
    name;
    /** The [nsfw level](https://discord.com/developers/docs/resources/guild#guild-object-guild-nsfw-level) of this guild. */
    nsfwLevel;
    /** The number of nitro boosts this guild has. */
    premiumSubscriptionCount;
    /** The invite splash hash of this guild. */
    splash;
    /** The vanity url of this guild. Only present in guilds with the `VANITY_URL` feature. */
    vanityURLCode;
    /** The [verification level](https://discord.com/developers/docs/resources/guild#guild-object-verification-level) of this guild. */
    verificationLevel;
    constructor(data, client) {
        super(data.id, client);
        this.banner = data.banner;
        this.description = data.description;
        this.features = data.features;
        this.name = data.name;
        this.nsfwLevel = data.nsfw_level;
        this.icon = data.icon;
        this.premiumSubscriptionCount = data.premium_subscription_count;
        this.splash = data.splash;
        this.vanityURLCode = data.vanity_url_code;
        this.verificationLevel = data.verification_level;
    }
    /** The complete guild this InviteGuild represents, if cached. */
    get completeGuild() {
        return this._cachedCompleteGuild ??= this.client.guilds.get(this.id);
    }
    /**
     * The url of this guild's banner.
     * @param format The format the url should be.
     * @param size The dimensions of the image.
     */
    bannerURL(format, size) {
        return this.banner === null ? null : this.client.util.formatImage(Routes.BANNER(this.id, this.banner), format, size);
    }
    /** Get the complete guild this InviteGuild represents. */
    async getCompleteGuild() {
        if (this.completeGuild)
            return this.completeGuild;
        const guild = await this.client.rest.guilds.get(this.id);
        this._cachedCompleteGuild = guild;
        return guild;
    }
    /**
     * The url of this guild's icon.
     * @param format The format the url should be.
     * @param size The dimensions of the image.
     */
    iconURL(format, size) {
        return this.icon === null ? null : this.client.util.formatImage(Routes.GUILD_ICON(this.id, this.icon), format, size);
    }
    /**
     * The url of this guild's invite splash.
     * @param format The format the url should be.
     * @param size The dimensions of the image.
     */
    splashURL(format, size) {
        return this.splash === null ? null : this.client.util.formatImage(Routes.GUILD_SPLASH(this.id, this.splash), format, size);
    }
    toJSON() {
        return {
            ...super.toJSON(),
            banner: this.banner,
            description: this.description,
            features: this.features,
            icon: this.icon,
            name: this.name,
            nsfwLevel: this.nsfwLevel,
            premiumSubscriptionCount: this.premiumSubscriptionCount,
            splash: this.splash,
            vanityURLCode: this.vanityURLCode,
            verificationLevel: this.verificationLevel
        };
    }
}
exports.default = InviteGuild;
