"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Errors_1 = require("../../util/Errors.cjs");
const node_path_1 = __importDefault(require("node:path"));
const node_zlib_1 = __importDefault(require("node:zlib"));
/* eslint-disable @typescript-eslint/explicit-function-return-type, @typescript-eslint/no-unused-vars, @typescript-eslint/no-var-requires, unicorn/prefer-module */
const CompressionConfigs = {
    "zlib-stream": [
        {
            name: "zlib-sync",
            check: (client) => client.util._isModuleInstalled("zlib-sync"),
            getClass: () => require(node_path_1.default.join(__dirname, "zlib-sync")).default,
            getError: () => new Errors_1.DependencyError("zlib-sync based zlib-stream compression is not available: zlib-sync is not installed")
        },
        {
            name: "pako",
            check: (client) => client.util._isModuleInstalled("pako"),
            getClass: () => require(node_path_1.default.join(__dirname, "pako")).default,
            getError: () => new Errors_1.DependencyError("pako based zlib-stream compression is not available: pako is not installed")
        },
        {
            name: "native",
            check: (_client) => "createInflate" in node_zlib_1.default,
            getClass: () => require(node_path_1.default.join(__dirname, "zlib-native")).default,
            getError: () => new Errors_1.DependencyError("native zlib-stream compression is not available: zlib.createInflate does not exist")
        }
    ],
    "zstd-stream": [
        {
            name: "zstd-napi",
            check: (client) => client.util._isModuleInstalled("zstd-napi"),
            getClass: () => require(node_path_1.default.join(__dirname, "zstd-napi")).default,
            getError: () => new Errors_1.DependencyError("zstd-napi based zstd-stream compression is not available: zstd-napi is not installed")
        },
        {
            name: "native",
            check: (_client) => "createZstdDecompress" in node_zlib_1.default,
            getClass: () => require(node_path_1.default.join(__dirname, "zstd-native")).default,
            getError: () => new Errors_1.DependencyError("native zstd-stream compression is not available: zlib.createZstdDecompress does not exist")
        }
    ]
};
/* eslint-enable @typescript-eslint/explicit-function-return-type, @typescript-eslint/no-unused-vars */
exports.default = CompressionConfigs;
