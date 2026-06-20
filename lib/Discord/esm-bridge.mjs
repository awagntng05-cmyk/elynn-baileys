// ESM bridge — wraps CJS oceanic (bundled) untuk elynn-baileys (ESM)
// Sama polanya dengan lib/Telegram/esm-bridge.mjs
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

const dc = require('./index.cjs');

export const OAuthGuild = dc.OAuthGuild;
export const OAuthApplication = dc.OAuthApplication;
export const ModalSubmitInteractionComponentsWrapper = dc.ModalSubmitInteractionComponentsWrapper;
export const ModalSubmitInteraction = dc.ModalSubmitInteraction;
export const MessageInteractionResponse = dc.MessageInteractionResponse;
export const Message = dc.Message;
export const Member = dc.Member;
export const MediaChannel = dc.MediaChannel;
export const LobbyMember = dc.LobbyMember;
export const Lobby = dc.Lobby;
export const InviteRole = dc.InviteRole;
export const InviteGuild = dc.InviteGuild;
export const Invite = dc.Invite;
export const InteractionOptionsWrapper = dc.InteractionOptionsWrapper;
export const InteractionResolvedChannel = dc.InteractionResolvedChannel;
export const Integration = dc.Integration;
export const GuildTemplate = dc.GuildTemplate;
export const GuildScheduledEvent = dc.GuildScheduledEvent;
export const GuildPreview = dc.GuildPreview;
export const GuildChannel = dc.GuildChannel;
export const Guild = dc.Guild;
export const GroupChannel = dc.GroupChannel;
export const ForumChannel = dc.ForumChannel;
export const ExtendedUser = dc.ExtendedUser;
export const Entitlement = dc.Entitlement;
export const Errors = dc.Errors;
export const DefaultDispatchEvents = dc.DefaultDispatchEvents;
export const Dispatcher = dc.Dispatcher;
export const DiscordRESTError = dc.DiscordRESTError;
export const DiscordHTTPError = dc.DiscordHTTPError;
export const ComponentInteraction = dc.ComponentInteraction;
export const Collection = dc.Collection;
export const CommandInteraction = dc.CommandInteraction;
export const Constants = dc.Constants;
export const ClientApplication = dc.ClientApplication;
export const Client = dc.Client;
export const CategoryChannel = dc.CategoryChannel;
export const Bucket = dc.Bucket;
export const BaseEntitlement = dc.BaseEntitlement;
export const Base = dc.Base;
export const AutoModerationRule = dc.AutoModerationRule;
export const AutocompleteInteraction = dc.AutocompleteInteraction;
export const AuditLogEntry = dc.AuditLogEntry;
export const Attachment = dc.Attachment;
export const ApplicationCommand = dc.ApplicationCommand;
export const Application = dc.Application;
export const AnnouncementThreadChannel = dc.AnnouncementThreadChannel;
export const AnnouncementChannel = dc.AnnouncementChannel;
export const Interaction = dc.Interaction;
export const Channel = dc.Channel;
export const Webhook = dc.Webhook;
export const WarningCodes = dc.WarningCodes;
export const VoiceState = dc.VoiceState;
export const VoiceChannel = dc.VoiceChannel;
export const Util = dc.Util;
export const User = dc.User;
export const UnavailableGuild = dc.UnavailableGuild;
export const TypedEmitter = dc.TypedEmitter;
export const TypedCollection = dc.TypedCollection;
export const ThreadOnlyChannel = dc.ThreadOnlyChannel;
export const ThreadChannel = dc.ThreadChannel;
export const ThreadableChannel = dc.ThreadableChannel;
export const TextChannel = dc.TextChannel;
export const TextableVoiceChannel = dc.TextableVoiceChannel;
export const TextableChannel = dc.TextableChannel;
export const TestEntitlement = dc.TestEntitlement;
export const Team = dc.Team;
export const Subscription = dc.Subscription;
export const StageInstance = dc.StageInstance;
export const StageChannel = dc.StageChannel;
export const CompressionConfigs = dc.CompressionConfigs;
export const ShardManager = dc.ShardManager;
export const Shard = dc.Shard;
export const SimpleCollection = dc.SimpleCollection;
export const SequentialBucket = dc.SequentialBucket;
export const SelectMenuValuesWrapper = dc.SelectMenuValuesWrapper;
export const Routes = dc.Routes;
export const Role = dc.Role;
export const RESTManager = dc.RESTManager;
export const RequestHandler = dc.RequestHandler;
export const PublicThreadChannel = dc.PublicThreadChannel;
export const PrivateThreadChannel = dc.PrivateThreadChannel;
export const PrivateChannel = dc.PrivateChannel;
export const PrimaryGuild = dc.PrimaryGuild;
export const Clan = dc.Clan;
export const SKU = dc.SKU;
export const Soundboard = dc.Soundboard;
export const Poll = dc.Poll;
export const PingInteraction = dc.PingInteraction;
export const PermissionOverwrite = dc.PermissionOverwrite;
export const Permission = dc.Permission;
export const PartialApplication = dc.PartialApplication;
export const OAuthHelper = dc.OAuthHelper;

// ── connectDiscord: health-check token ─────────────────────────────────
// Sama polanya dengan connectTelegram di lib/Telegram/
export async function connectDiscord(token, opts = {}) {
  const Client = dc.Client;
  if (!Client) return null;
  let client;
  try {
    client = new Client({ auth: `Bot ${token}`, gateway: { intents: 0 }, ...opts });
    await client.connect();
    const me = await new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error('timeout')), 5000);
      client.once('ready', () => { clearTimeout(t); resolve(client.user); });
      client.once('error', (e) => { clearTimeout(t); reject(e); });
    });
    return me ? { id: me.id, username: me.username, discriminator: me.discriminator,
      tag: me.tag ?? `${me.username}#${me.discriminator}` } : null;
  } catch { return null; }
  finally { try { client?.disconnect?.(); } catch {} }
}

// ── ElynnDiscord: alias Client untuk export elynn-baileys ──────────────
export const ElynnDiscord = dc.Client;

// ── isDiscordAvailable: cek apakah token Discord env tersedia ──────────
export function isDiscordAvailable() {
  return Boolean(process.env.DISCORD_BOT_TOKEN);
}
