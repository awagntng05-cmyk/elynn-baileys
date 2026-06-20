"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/** @module Team */
const Base_1 = __importDefault(require("./Base.cjs"));
/** Represents an OAuth team. */
class Team extends Base_1.default {
    /** The icon hash of this team. */
    icon;
    /** The members of this team. */
    members;
    /** The name of this team. */
    name;
    /** The owner of this team. */
    owner;
    /** The ID of the owner of this team. */
    ownerID;
    /** The status of the team's primary payout account */
    payoutAccountStatus;
    /** The statuses of the team's payout accounts */
    payoutAccountStatuses;
    /** The ID of the team's Stripe Connect account */
    stripeConnectAccountID;
    constructor(data, client) {
        super(data.id, client);
        this.icon = null;
        this.members = [];
        this.name = data.name;
        this.owner = this.client.users.get(data.owner_user_id);
        this.ownerID = data.owner_user_id;
        this.payoutAccountStatus = data.payout_account_status;
        this.payoutAccountStatuses = data.payout_account_statuses;
        this.stripeConnectAccountID = data.stripe_connect_account_id;
        this.update(data);
    }
    update(data) {
        if (data.icon !== undefined) {
            this.icon = data.icon;
        }
        if (data.name !== undefined) {
            this.name = data.name;
        }
        if (data.owner_user_id !== undefined) {
            this.owner = this.client.users.get(data.owner_user_id);
            this.ownerID = data.owner_user_id;
        }
        if (data.members !== undefined) {
            for (const member of this.members) {
                if (!data.members.some(m => m.user.id === member.user.id)) {
                    this.members.splice(this.members.indexOf(member), 1);
                }
            }
            for (const member of data.members) {
                if (!this.members.some(m => m.user.id === member.user.id)) {
                    this.members.push({
                        membershipState: member.membership_state,
                        role: member.role,
                        teamID: member.team_id,
                        user: this.client.users.update(member.user)
                    });
                }
            }
        }
        if (data.payout_account_status !== undefined) {
            this.payoutAccountStatus = data.payout_account_status;
        }
        if (data.payout_account_statuses !== undefined) {
            this.payoutAccountStatuses = data.payout_account_statuses;
        }
        if (data.stripe_connect_account_id !== undefined) {
            this.stripeConnectAccountID = data.stripe_connect_account_id;
        }
    }
    toJSON() {
        return {
            ...super.toJSON(),
            icon: this.icon,
            members: this.members,
            name: this.name,
            ownerID: this.ownerID
        };
    }
}
exports.default = Team;
