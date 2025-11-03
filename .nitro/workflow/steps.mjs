// biome-ignore-all lint: generated file
/* eslint-disable */

var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/.pnpm/ms@2.1.3/node_modules/ms/index.js
var require_ms = __commonJS({
  "node_modules/.pnpm/ms@2.1.3/node_modules/ms/index.js"(exports, module) {
    var s = 1e3;
    var m = s * 60;
    var h = m * 60;
    var d = h * 24;
    var w = d * 7;
    var y = d * 365.25;
    module.exports = function(val, options) {
      options = options || {};
      var type = typeof val;
      if (type === "string" && val.length > 0) {
        return parse(val);
      } else if (type === "number" && isFinite(val)) {
        return options.long ? fmtLong(val) : fmtShort(val);
      }
      throw new Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(val));
    };
    function parse(str) {
      str = String(str);
      if (str.length > 100) {
        return;
      }
      var match = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(str);
      if (!match) {
        return;
      }
      var n = parseFloat(match[1]);
      var type = (match[2] || "ms").toLowerCase();
      switch (type) {
        case "years":
        case "year":
        case "yrs":
        case "yr":
        case "y":
          return n * y;
        case "weeks":
        case "week":
        case "w":
          return n * w;
        case "days":
        case "day":
        case "d":
          return n * d;
        case "hours":
        case "hour":
        case "hrs":
        case "hr":
        case "h":
          return n * h;
        case "minutes":
        case "minute":
        case "mins":
        case "min":
        case "m":
          return n * m;
        case "seconds":
        case "second":
        case "secs":
        case "sec":
        case "s":
          return n * s;
        case "milliseconds":
        case "millisecond":
        case "msecs":
        case "msec":
        case "ms":
          return n;
        default:
          return void 0;
      }
    }
    __name(parse, "parse");
    function fmtShort(ms3) {
      var msAbs = Math.abs(ms3);
      if (msAbs >= d) {
        return Math.round(ms3 / d) + "d";
      }
      if (msAbs >= h) {
        return Math.round(ms3 / h) + "h";
      }
      if (msAbs >= m) {
        return Math.round(ms3 / m) + "m";
      }
      if (msAbs >= s) {
        return Math.round(ms3 / s) + "s";
      }
      return ms3 + "ms";
    }
    __name(fmtShort, "fmtShort");
    function fmtLong(ms3) {
      var msAbs = Math.abs(ms3);
      if (msAbs >= d) {
        return plural(ms3, msAbs, d, "day");
      }
      if (msAbs >= h) {
        return plural(ms3, msAbs, h, "hour");
      }
      if (msAbs >= m) {
        return plural(ms3, msAbs, m, "minute");
      }
      if (msAbs >= s) {
        return plural(ms3, msAbs, s, "second");
      }
      return ms3 + " ms";
    }
    __name(fmtLong, "fmtLong");
    function plural(ms3, msAbs, n, name) {
      var isPlural = msAbs >= n * 1.5;
      return Math.round(ms3 / n) + " " + name + (isPlural ? "s" : "");
    }
    __name(plural, "plural");
  }
});

// node_modules/.pnpm/workflow@4.0.1-beta.5_@aws-sdk+client-sts@3.921.0_next@15.5.4_react-dom@19.2.0_react@19_81870ae6cb619afddba090cf2c7f2232/node_modules/workflow/dist/internal/builtins.js
import { registerStepFunction } from "workflow/internal/private";
async function __builtin_response_array_buffer(res) {
  return res.arrayBuffer();
}
__name(__builtin_response_array_buffer, "__builtin_response_array_buffer");
async function __builtin_response_json(res) {
  return res.json();
}
__name(__builtin_response_json, "__builtin_response_json");
async function __builtin_response_text(res) {
  return res.text();
}
__name(__builtin_response_text, "__builtin_response_text");
registerStepFunction("__builtin_response_array_buffer", __builtin_response_array_buffer);
registerStepFunction("__builtin_response_json", __builtin_response_json);
registerStepFunction("__builtin_response_text", __builtin_response_text);

// node_modules/.pnpm/workflow@4.0.1-beta.5_@aws-sdk+client-sts@3.921.0_next@15.5.4_react-dom@19.2.0_react@19_81870ae6cb619afddba090cf2c7f2232/node_modules/workflow/dist/stdlib.js
import { registerStepFunction as registerStepFunction2 } from "workflow/internal/private";

// node_modules/.pnpm/@workflow+errors@4.0.1-beta.1/node_modules/@workflow/errors/dist/index.js
var import_ms = __toESM(require_ms(), 1);
var RetryableError = class extends Error {
  static {
    __name(this, "RetryableError");
  }
  /**
   * The Date when the step should be retried.
   */
  retryAfter;
  constructor(message, options = {}) {
    super(message);
    this.name = "RetryableError";
    let retryAfterSeconds;
    if (typeof options.retryAfter === "string") {
      retryAfterSeconds = (0, import_ms.default)(options.retryAfter) / 1e3;
    } else if (typeof options.retryAfter === "number") {
      retryAfterSeconds = options.retryAfter;
    } else if (options.retryAfter instanceof Date) {
      retryAfterSeconds = (options.retryAfter.getTime() - Date.now()) / 1e3;
    } else {
      retryAfterSeconds = 1;
    }
    this.retryAfter = new Date(Date.now() + retryAfterSeconds * 1e3);
  }
};

// node_modules/.pnpm/workflow@4.0.1-beta.5_@aws-sdk+client-sts@3.921.0_next@15.5.4_react-dom@19.2.0_react@19_81870ae6cb619afddba090cf2c7f2232/node_modules/workflow/dist/stdlib.js
var import_ms2 = __toESM(require_ms(), 1);

// node_modules/.pnpm/@workflow+core@4.0.1-beta.4_@aws-sdk+client-sts@3.921.0/node_modules/@workflow/core/dist/index.js
import { createHook, createWebhook } from "../../node_modules/.pnpm/@workflow+core@4.0.1-beta.4_@aws-sdk+client-sts@3.921.0/node_modules/@workflow/core/dist/create-hook.js";
import { defineHook } from "../../node_modules/.pnpm/@workflow+core@4.0.1-beta.4_@aws-sdk+client-sts@3.921.0/node_modules/@workflow/core/dist/define-hook.js";
import { getStepMetadata } from "../../node_modules/.pnpm/@workflow+core@4.0.1-beta.4_@aws-sdk+client-sts@3.921.0/node_modules/@workflow/core/dist/step/get-step-metadata.js";
import { getWorkflowMetadata } from "../../node_modules/.pnpm/@workflow+core@4.0.1-beta.4_@aws-sdk+client-sts@3.921.0/node_modules/@workflow/core/dist/step/get-workflow-metadata.js";
import { getWritable } from "../../node_modules/.pnpm/@workflow+core@4.0.1-beta.4_@aws-sdk+client-sts@3.921.0/node_modules/@workflow/core/dist/writable-stream.js";

// node_modules/.pnpm/workflow@4.0.1-beta.5_@aws-sdk+client-sts@3.921.0_next@15.5.4_react-dom@19.2.0_react@19_81870ae6cb619afddba090cf2c7f2232/node_modules/workflow/dist/stdlib.js
var MAX_SLEEP_DURATION_SECONDS = (0, import_ms2.default)("23h") / 1e3;
async function sleep(param) {
  const { stepStartedAt } = getStepMetadata();
  const durationMs = typeof param === "string" ? (0, import_ms2.default)(param) : param.getTime() - Number(stepStartedAt);
  if (typeof durationMs !== "number" || durationMs < 0) {
    const message = param instanceof Date ? `Invalid sleep date: "${param}". Expected a future date.` : `Invalid sleep duration: "${param}". Expected a valid duration string like "1s", "1m", "1h", etc.`;
    throw new Error(message);
  }
  const endAt = +stepStartedAt + durationMs;
  const now = Date.now();
  if (now < endAt) {
    const remainingSeconds = (endAt - now) / 1e3;
    const retryAfter = Math.min(remainingSeconds, MAX_SLEEP_DURATION_SECONDS);
    throw new RetryableError(`Sleeping for ${(0, import_ms2.default)(retryAfter * 1e3, {
      long: true
    })}`, {
      retryAfter
    });
  }
}
__name(sleep, "sleep");
sleep.maxRetries = Infinity;
async function fetch(...args) {
  return globalThis.fetch(...args);
}
__name(fetch, "fetch");
registerStepFunction2("step//node_modules/.pnpm/workflow@4.0.1-beta.5_@aws-sdk+client-sts@3.921.0_next@15.5.4_react-dom@19.2.0_react@19_81870ae6cb619afddba090cf2c7f2232/node_modules/workflow/dist/stdlib.js//sleep", sleep);
registerStepFunction2("step//node_modules/.pnpm/workflow@4.0.1-beta.5_@aws-sdk+client-sts@3.921.0_next@15.5.4_react-dom@19.2.0_react@19_81870ae6cb619afddba090cf2c7f2232/node_modules/workflow/dist/stdlib.js//fetch", fetch);

// virtual-entry.js
import { stepEntrypoint } from "workflow/runtime";
export {
  stepEntrypoint as POST
};
