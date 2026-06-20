"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/** @module ModalSubmitInteractionComponentsWrapper */
const shared_1 = require("./shared.cjs");
const Errors_1 = require("../Errors.cjs");
const Constants_1 = require("../../Constants.cjs");
const Collection_1 = __importDefault(require("../Collection.cjs"));
/** A wrapper for interaction components. */
class ModalSubmitInteractionComponentsWrapper {
    /** The raw components from Discord.  */
    raw;
    resolved;
    constructor(resolved, data) {
        this.raw = data;
        this.resolved = resolved;
    }
    _getComponent(customID, required = false, type) {
        const opt = this.getComponents().find(o => o.customID === customID && o.type === type);
        if (!opt && required) {
            throw new Errors_1.WrapperError(`Missing required component: ${customID}`);
        }
        else {
            return opt;
        }
    }
    getChannelSelectComponent(name, required) {
        return this._getComponent(name, required, Constants_1.ComponentTypes.CHANNEL_SELECT);
    }
    getChannelSelectValues(name, required) {
        const component = this.getChannelSelectComponent(name, required);
        return component?.values && (0, shared_1.mapRawToResolved)("channel", component.values, this.resolved.channels, false);
    }
    getCheckboxComponent(name, required) {
        return this._getComponent(name, required, Constants_1.ComponentTypes.CHECKBOX);
    }
    getCheckboxGroupComponent(name, required) {
        return this._getComponent(name, required, Constants_1.ComponentTypes.CHECKBOX_GROUP);
    }
    getCheckboxGroupValues(name, required) {
        return this.getCheckboxGroupComponent(name, required)?.values;
    }
    getCheckboxValue(name, required) {
        return this.getCheckboxComponent(name, required)?.value;
    }
    /** Get the components in this interaction. */
    getComponents() {
        return this.raw
            .flatMap(r => r.type === Constants_1.ComponentTypes.ACTION_ROW ? r.components : r.component)
            .filter(c => c !== undefined);
    }
    getFileUploadComponent(name, required) {
        return this._getComponent(name, required, Constants_1.ComponentTypes.FILE_UPLOAD);
    }
    getFileUploadValues(name, required) {
        const component = this.getFileUploadComponent(name, required);
        return component?.values && (0, shared_1.mapRawToResolved)("attachment", component.values, this.resolved.attachments, false);
    }
    getMentionableSelectComponent(name, required) {
        return this._getComponent(name, required, Constants_1.ComponentTypes.MENTIONABLE_SELECT);
    }
    getMentionableSelectValues(name, required) {
        const component = this.getMentionableSelectComponent(name, required);
        return component?.values && (0, shared_1.mapRawToResolved)("mentionable", component.values, new Collection_1.default([...this.resolved.users, ...this.resolved.roles]), false);
    }
    getRadioGroupComponent(name, required) {
        return this._getComponent(name, required, Constants_1.ComponentTypes.RADIO_GROUP);
    }
    getRadioGroupValue(name, required) {
        return this.getRadioGroupComponent(name, required)?.value;
    }
    getRoleSelectComponent(name, required) {
        return this._getComponent(name, required, Constants_1.ComponentTypes.ROLE_SELECT);
    }
    getRoleSelectValues(name, required) {
        const component = this.getRoleSelectComponent(name, required);
        return component?.values && (0, shared_1.mapRawToResolved)("role", component.values, this.resolved.roles, false);
    }
    getStringSelectComponent(name, required) {
        return this._getComponent(name, required, Constants_1.ComponentTypes.STRING_SELECT);
    }
    getStringSelectValues(name, required) {
        return this.getStringSelectComponent(name, required)?.values;
    }
    getTextInput(name, required) {
        return this.getTextInputComponent(name, required)?.value;
    }
    getTextInputComponent(name, required) {
        return this._getComponent(name, required, Constants_1.ComponentTypes.TEXT_INPUT);
    }
    getUserSelectComponent(name, required) {
        return this._getComponent(name, required, Constants_1.ComponentTypes.USER_SELECT);
    }
    getUserSelectValues(name, required) {
        const component = this.getUserSelectComponent(name, required);
        return component?.values && (0, shared_1.mapRawToResolved)("user", component.values, this.resolved.users, false);
    }
}
exports.default = ModalSubmitInteractionComponentsWrapper;
