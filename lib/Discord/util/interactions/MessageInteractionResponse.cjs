"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MessageInteractionResponse {
    callback;
    message;
    type;
    constructor(interaction, message, type, callback) {
        this.interaction = interaction;
        this.message = message;
        this.type = type;
        this.callback = callback;
    }
    async deleteMessage() {
        if (this.message !== null) {
            return this.interaction.deleteFollowup(this.message.id);
        }
        return this.interaction.deleteOriginal();
    }
    async getMessage() {
        if (this.message !== null) {
            return this.message;
        }
        if (this.callback?.resource?.message) {
            return this.callback.resource.message;
        }
        return this.interaction.getOriginal();
    }
}
exports.default = MessageInteractionResponse;
