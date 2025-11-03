globalThis.__nitro_main__ = import.meta.url; import { getRequestURL, defineHandler, HTTPError, defineLazyEventHandler, toEventHandler, H3Core, toRequest, H3 } from 'file:///Users/auston/Developer/workflows/workflow-engine/node_modules/.pnpm/h3@2.0.1-rc.2_crossws@0.4.1_srvx@0.8.16_/node_modules/h3/dist/_entries/node.mjs';
import { createHooks } from 'file:///Users/auston/Developer/workflows/workflow-engine/node_modules/.pnpm/nitro@3.0.1-alpha.0_@vercel+functions@3.1.4_@aws-sdk+credential-provider-web-identity@3_4c1f5d197af14f572a689754b5d8871b/node_modules/nitro/dist/node_modules/hookable/dist/index.mjs';
import { readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import consola from 'file:///Users/auston/Developer/workflows/workflow-engine/node_modules/.pnpm/consola@3.4.2/node_modules/consola/dist/index.mjs';
import { ErrorParser } from 'file:///Users/auston/Developer/workflows/workflow-engine/node_modules/.pnpm/nitro@3.0.1-alpha.0_@vercel+functions@3.1.4_@aws-sdk+credential-provider-web-identity@3_4c1f5d197af14f572a689754b5d8871b/node_modules/nitro/dist/node_modules/youch-core/build/index.js';
import { Youch } from 'file:///Users/auston/Developer/workflows/workflow-engine/node_modules/.pnpm/nitro@3.0.1-alpha.0_@vercel+functions@3.1.4_@aws-sdk+credential-provider-web-identity@3_4c1f5d197af14f572a689754b5d8871b/node_modules/nitro/dist/node_modules/youch/build/index.js';
import { SourceMapConsumer } from 'file:///Users/auston/Developer/workflows/workflow-engine/node_modules/.pnpm/nitro@3.0.1-alpha.0_@vercel+functions@3.1.4_@aws-sdk+credential-provider-web-identity@3_4c1f5d197af14f572a689754b5d8871b/node_modules/nitro/dist/node_modules/source-map/source-map.js';
import { FastResponse, toNodeHandler } from 'file:///Users/auston/Developer/workflows/workflow-engine/node_modules/.pnpm/srvx@0.8.16/node_modules/srvx/dist/adapters/node.mjs';
import { Server } from 'node:http';
import nodeCrypto from 'node:crypto';
import { parentPort, threadId } from 'node:worker_threads';
import { isSocketSupported, getSocketAddress } from 'file:///Users/auston/Developer/workflows/workflow-engine/node_modules/.pnpm/nitro@3.0.1-alpha.0_@vercel+functions@3.1.4_@aws-sdk+credential-provider-web-identity@3_4c1f5d197af14f572a689754b5d8871b/node_modules/nitro/dist/node_modules/get-port-please/dist/index.mjs';
import { createStorage } from 'file:///Users/auston/Developer/workflows/workflow-engine/node_modules/.pnpm/unstorage@2.0.0-alpha.3_@vercel+functions@3.1.4_@aws-sdk+credential-provider-web-identi_2b6ba2ae94124156ceb87ed9a7f7b8c1/node_modules/unstorage/dist/index.mjs';
import unstorage_47drivers_47fs from 'file:///Users/auston/Developer/workflows/workflow-engine/node_modules/.pnpm/unstorage@2.0.0-alpha.3_@vercel+functions@3.1.4_@aws-sdk+credential-provider-web-identi_2b6ba2ae94124156ceb87ed9a7f7b8c1/node_modules/unstorage/dist/drivers/fs.mjs';
import { Hono } from 'file:///Users/auston/Developer/workflows/workflow-engine/node_modules/.pnpm/hono@4.10.4/node_modules/hono/dist/index.js';
import { POST } from 'file:///Users/auston/Developer/workflows/workflow-engine/.nitro/workflow/webhook.mjs';
import { POST as POST$1 } from 'file:///Users/auston/Developer/workflows/workflow-engine/.nitro/workflow/steps.mjs';
import { POST as POST$2 } from 'file:///Users/auston/Developer/workflows/workflow-engine/.nitro/workflow/workflows.mjs';
import { decodePath, withLeadingSlash, withoutTrailingSlash, joinURL } from 'file:///Users/auston/Developer/workflows/workflow-engine/node_modules/.pnpm/nitro@3.0.1-alpha.0_@vercel+functions@3.1.4_@aws-sdk+credential-provider-web-identity@3_4c1f5d197af14f572a689754b5d8871b/node_modules/nitro/dist/node_modules/ufo/dist/index.mjs';
import { promises } from 'node:fs';
import { fileURLToPath } from 'node:url';

function defineNitroErrorHandler(handler) {
  return handler;
}

const errorHandler$0 = defineNitroErrorHandler(
  async function defaultNitroErrorHandler(error, event) {
    const res = await defaultHandler(error, event);
    return new FastResponse(
      typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2),
      res
    );
  }
);
async function defaultHandler(error, event, opts) {
  const isSensitive = error.unhandled;
  const status = error.status || 500;
  const url = getRequestURL(event, { xForwardedHost: true, xForwardedProto: true });
  if (status === 404) {
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
      const redirectTo = `${baseURL}${url.pathname.slice(1)}${url.search}`;
      return {
        status: 302,
        statusText: "Found",
        headers: { location: redirectTo },
        body: `Redirecting...`
      };
    }
  }
  await loadStackTrace(error).catch(consola.error);
  const youch = new Youch();
  if (isSensitive && !opts?.silent) {
    const tags = [error.unhandled && "[unhandled]"].filter(Boolean).join(" ");
    const ansiError = await (await youch.toANSI(error)).replaceAll(process.cwd(), ".");
    consola.error(
      `[request error] ${tags} [${event.req.method}] ${url}

`,
      ansiError
    );
  }
  const useJSON = opts?.json || !event.req.headers.get("accept")?.includes("text/html");
  const headers = {
    "content-type": useJSON ? "application/json" : "text/html",
    // Prevent browser from guessing the MIME types of resources.
    "x-content-type-options": "nosniff",
    // Prevent error page from being embedded in an iframe
    "x-frame-options": "DENY",
    // Prevent browsers from sending the Referer header
    "referrer-policy": "no-referrer",
    // Disable the execution of any js
    "content-security-policy": "script-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'self';"
  };
  if (status === 404 || !event.res.headers.has("cache-control")) {
    headers["cache-control"] = "no-cache";
  }
  const body = useJSON ? {
    error: true,
    url,
    status,
    statusText: error.statusText,
    message: error.message,
    data: error.data,
    stack: error.stack?.split("\n").map((line) => line.trim())
  } : await youch.toHTML(error, {
    request: {
      url: url.href,
      method: event.req.method,
      headers: Object.fromEntries(event.req.headers.entries())
    }
  });
  return {
    status,
    statusText: error.statusText,
    headers,
    body
  };
}
async function loadStackTrace(error) {
  if (!(error instanceof Error)) {
    return;
  }
  const parsed = await new ErrorParser().defineSourceLoader(sourceLoader).parse(error);
  const stack = error.message + "\n" + parsed.frames.map((frame) => fmtFrame(frame)).join("\n");
  Object.defineProperty(error, "stack", { value: stack });
  if (error.cause) {
    await loadStackTrace(error.cause).catch(consola.error);
  }
}
async function sourceLoader(frame) {
  if (!frame.fileName || frame.fileType !== "fs" || frame.type === "native") {
    return;
  }
  if (frame.type === "app") {
    const rawSourceMap = await readFile(`${frame.fileName}.map`, "utf8").catch(() => {
    });
    if (rawSourceMap) {
      const consumer = await new SourceMapConsumer(rawSourceMap);
      const originalPosition = consumer.originalPositionFor({ line: frame.lineNumber, column: frame.columnNumber });
      if (originalPosition.source && originalPosition.line) {
        frame.fileName = resolve(dirname(frame.fileName), originalPosition.source);
        frame.lineNumber = originalPosition.line;
        frame.columnNumber = originalPosition.column || 0;
      }
    }
  }
  const contents = await readFile(frame.fileName, "utf8").catch(() => {
  });
  return contents ? { contents } : void 0;
}
function fmtFrame(frame) {
  if (frame.type === "native") {
    return frame.raw;
  }
  const src = `${frame.fileName || ""}:${frame.lineNumber}:${frame.columnNumber})`;
  return frame.functionName ? `at ${frame.functionName} (${src}` : `at ${src}`;
}

const errorHandlers = [errorHandler$0];

async function errorHandler(error, event) {
  for (const handler of errorHandlers) {
    try {
      const response = await handler(error, event, { defaultHandler });
      if (response) {
        return response;
      }
    } catch(error) {
      // Handler itself thrown, log and continue
      console.error(error);
    }
  }
  // H3 will handle fallback
}

const plugins = [
    
  ];

const serverAssets = [{"baseName":"server","dir":"/Users/auston/Developer/workflows/workflow-engine/src/assets"}];

const assets$1 = createStorage();

for (const asset of serverAssets) {
  assets$1.mount(asset.baseName, unstorage_47drivers_47fs({ base: asset.dir, ignore: (asset?.ignore || []) }));
}

const app = new Hono();
app.get("/", (c) => {
  return c.text("Hello Hono!");
});

const _n9RDGO = ({ req }) => POST(req);

const _g3m8Xw = ({ req }) => POST$1(req);

const _psdlYg = ({ req }) => POST$2(req);

const assets = {
  "/index.mjs": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4d61-j2/f/IE9flGNQVVqIn+5oeXBpag\"",
    "mtime": "2025-11-02T23:45:12.510Z",
    "size": 19809,
    "path": "index.mjs"
  },
  "/index.mjs.map": {
    "type": "application/json",
    "etag": "\"490f-0D5Cyakiw6cGaBNdY/FaI2lblac\"",
    "mtime": "2025-11-02T23:45:12.510Z",
    "size": 18703,
    "path": "index.mjs.map"
  }
};

function readAsset (id) {
  const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
  return promises.readFile(resolve(serverDir, assets[id].path))
}

const publicAssetBases = {};

function isPublicAssetURL(id = '') {
  if (assets[id]) {
    return true
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) { return true }
  }
  return false
}

function getAsset (id) {
  return assets[id]
}

const METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
const EncodingMap = { gzip: ".gz", br: ".br" };
const _1KE5OD = defineHandler((event) => {
  if (event.req.method && !METHODS.has(event.req.method)) {
    return;
  }
  let id = decodePath(
    withLeadingSlash(withoutTrailingSlash(event.url.pathname))
  );
  let asset;
  const encodingHeader = event.req.headers.get("accept-encoding") || "";
  const encodings = [
    ...encodingHeader.split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(),
    ""
  ];
  if (encodings.length > 1) {
    event.res.headers.append("Vary", "Accept-Encoding");
  }
  for (const encoding of encodings) {
    for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
      const _asset = getAsset(_id);
      if (_asset) {
        asset = _asset;
        id = _id;
        break;
      }
    }
  }
  if (!asset) {
    if (isPublicAssetURL(id)) {
      event.res.headers.delete("Cache-Control");
      throw new HTTPError({ status: 404 });
    }
    return;
  }
  const ifNotMatch = event.req.headers.get("if-none-match") === asset.etag;
  if (ifNotMatch) {
    event.res.status = 304;
    event.res.statusText = "Not Modified";
    return "";
  }
  const ifModifiedSinceH = event.req.headers.get("if-modified-since");
  const mtimeDate = new Date(asset.mtime);
  if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
    event.res.status = 304;
    event.res.statusText = "Not Modified";
    return "";
  }
  if (asset.type) {
    event.res.headers.set("Content-Type", asset.type);
  }
  if (asset.etag && !event.res.headers.has("ETag")) {
    event.res.headers.set("ETag", asset.etag);
  }
  if (asset.mtime && !event.res.headers.has("Last-Modified")) {
    event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
  }
  if (asset.encoding && !event.res.headers.has("Content-Encoding")) {
    event.res.headers.set("Content-Encoding", asset.encoding);
  }
  if (asset.size > 0 && !event.res.headers.has("Content-Length")) {
    event.res.headers.set("Content-Length", asset.size.toString());
  }
  return readAsset(id);
});

const findRouteRules = (m,p)=>{return [];};

const _lazy_vuWr3B = defineLazyEventHandler(() => Promise.resolve().then(function () { return devTasks$1; }));

const findRoute = (m,p)=>{if(p[p.length-1]==='/')p=p.slice(0,-1)||'/';if(p==="/.well-known/workflow/v1/step"){return {data:{route:"/.well-known/workflow/v1/step",handler:toEventHandler(_g3m8Xw)}};}if(p==="/.well-known/workflow/v1/flow"){return {data:{route:"/.well-known/workflow/v1/flow",handler:toEventHandler(_psdlYg)}};}let s=p.split('/'),l=s.length-1;if(s[1]==="_nitro"){if(s[2]==="tasks"){return {data:{route:"/_nitro/tasks/**",handler:_lazy_vuWr3B},params:{"_":s.slice(3).join('/'),}};}}if(s[1]===".well-known"){if(s[2]==="workflow"){if(s[3]==="v1"){if(s[4]==="webhook"){if(l===5||l===4){if(l>=5)return {data:{route:"/.well-known/workflow/v1/webhook/:token",handler:toEventHandler(_n9RDGO)},params:{"token":s[5],}};}}}}}};

const findRoutedMiddleware = (m,p)=>{return [];};

const globalMiddleware = [toEventHandler(_1KE5OD)];

const serverEntry = toEventHandler(app);
if (serverEntry) { globalMiddleware.push(serverEntry); }

function useNitroApp() {
  return useNitroApp.__instance__ ??= initNitroApp();
}
function initNitroApp() {
  const nitroApp = createNitroApp();
  for (const plugin of plugins) {
    try {
      plugin(nitroApp);
    } catch (error) {
      nitroApp.captureError(error, { tags: ["plugin"] });
      throw error;
    }
  }
  return nitroApp;
}
function createNitroApp() {
  const hooks = createHooks();
  const captureError = (error, errorCtx) => {
    const promise = hooks.callHookParallel("error", error, errorCtx).catch((hookError) => {
      console.error("Error while capturing another error", hookError);
    });
    if (errorCtx?.event) {
      const errors = errorCtx.event.req.context?.nitro?.errors;
      if (errors) {
        errors.push({ error, context: errorCtx });
      }
      if (typeof errorCtx.event.req.waitUntil === "function") {
        errorCtx.event.req.waitUntil(promise);
      }
    }
  };
  const h3App = createH3App(captureError);
  let fetchHandler = async (req) => {
    req.context ??= {};
    req.context.nitro = req.context.nitro || { errors: [] };
    const event = { req };
    const nitroApp = useNitroApp();
    await nitroApp.hooks.callHook("request", event).catch((error) => {
      captureError(error, { event, tags: ["request"] });
    });
    const response = await h3App.request(req, void 0, req.context);
    await nitroApp.hooks.callHook("response", response, event).catch((error) => {
      captureError(error, { event, tags: ["request", "response"] });
    });
    return response;
  };
  const requestHandler = (input, init, context) => {
    const req = toRequest(input, init);
    req.context = { ...req.context, ...context };
    return Promise.resolve(fetchHandler(req));
  };
  const originalFetch = globalThis.fetch;
  const nitroFetch = (input, init) => {
    if (typeof input === "string" && input.startsWith("/")) {
      return requestHandler(input, init);
    }
    if (input instanceof Request && "_request" in input) {
      input = input._request;
    }
    return originalFetch(input, init);
  };
  globalThis.fetch = nitroFetch;
  const app = {
    _h3: h3App,
    hooks,
    fetch: requestHandler,
    captureError
  };
  return app;
}
function createH3App(captureError) {
  const DEBUG_MODE = ["1", "true", "TRUE"].includes(true + "");
  const h3App = new H3Core({
    debug: DEBUG_MODE,
    onError: (error, event) => {
      captureError(error, { event, tags: ["request"] });
      return errorHandler(error, event);
    }
  });
  h3App._findRoute = (event) => findRoute(event.req.method, event.url.pathname);
  h3App._getMiddleware = (event, route) => {
    event.url.pathname;
    event.req.method;
    const { routeRules, routeRuleMiddleware } = getRouteRules();
    event.context.routeRules = routeRules;
    return [
      ...routeRuleMiddleware,
      ...globalMiddleware,
      ...findRoutedMiddleware().map((r) => r.data),
      ...route?.data?.middleware || []
    ].filter(Boolean);
  };
  return h3App;
}
function getRouteRules(method, pathname) {
  const m = findRouteRules();
  if (!m?.length) {
    return { routeRuleMiddleware: [] };
  }
  const routeRules = {};
  for (const layer of m) {
    for (const rule of layer.data) {
      const currentRule = routeRules[rule.name];
      if (currentRule) {
        if (rule.options === false) {
          delete routeRules[rule.name];
          continue;
        }
        if (typeof currentRule.options === "object" && typeof rule.options === "object") {
          currentRule.options = { ...currentRule.options, ...rule.options };
        } else {
          currentRule.options = rule.options;
        }
        currentRule.route = rule.route;
        currentRule.params = { ...currentRule.params, ...layer.params };
      } else if (rule.options !== false) {
        routeRules[rule.name] = { ...rule, params: layer.params };
      }
    }
  }
  const middleware = [];
  for (const rule of Object.values(routeRules)) {
    if (rule.options === false || !rule.handler) {
      continue;
    }
    middleware.push(rule.handler(rule));
  }
  return {
    routeRules,
    routeRuleMiddleware: middleware
  };
}

const scheduledTasks = false;

const tasks = {
  
};

const __runningTasks__ = {};
async function runTask(name, {
  payload = {},
  context = {}
} = {}) {
  if (__runningTasks__[name]) {
    return __runningTasks__[name];
  }
  if (!(name in tasks)) {
    throw new HTTPError({
      message: `Task \`${name}\` is not available!`,
      status: 404
    });
  }
  if (!tasks[name].resolve) {
    throw new HTTPError({
      message: `Task \`${name}\` is not implemented!`,
      status: 501
    });
  }
  const handler = await tasks[name].resolve();
  const taskEvent = { name, payload, context };
  __runningTasks__[name] = handler.run(taskEvent);
  try {
    const res = await __runningTasks__[name];
    return res;
  } finally {
    delete __runningTasks__[name];
  }
}

function _captureError(error, type) {
  console.error(`[${type}]`, error);
  useNitroApp().captureError(error, { tags: [type] });
}
function trapUnhandledNodeErrors() {
  process.on(
    "unhandledRejection",
    (error) => _captureError(error, "unhandledRejection")
  );
  process.on(
    "uncaughtException",
    (error) => _captureError(error, "uncaughtException")
  );
}

if (!globalThis.crypto) {
  globalThis.crypto = nodeCrypto;
}
trapUnhandledNodeErrors();
parentPort?.on("message", (msg) => {
  if (msg && msg.event === "shutdown") {
    shutdown();
  }
});
const nitroApp = useNitroApp();
const server = new Server(toNodeHandler(nitroApp.fetch));
let listener;
listen().catch((error) => {
  console.error("Dev worker failed to listen:", error);
  return shutdown();
});
async function listen() {
  const listenAddr = await isSocketSupported() ? getSocketAddress({
    name: `nitro-dev-${threadId}`,
    pid: true,
    random: true
  }) : { port: 0, host: "localhost" };
  return new Promise((resolve, reject) => {
    try {
      listener = server.listen(listenAddr, () => {
        const address = server.address();
        parentPort?.postMessage({
          event: "listen",
          address: typeof address === "string" ? { socketPath: address } : { host: "localhost", port: address?.port }
        });
        resolve();
      });
    } catch (error) {
      reject(error);
    }
  });
}
async function shutdown() {
  server.closeAllConnections?.();
  await Promise.all([
    new Promise((resolve) => listener?.close(resolve)),
    nitroApp.hooks.callHook("close").catch(console.error)
  ]);
  parentPort?.postMessage({ event: "exit" });
}

const devTasks = new H3().get("/_nitro/tasks", async () => {
  const _tasks = await Promise.all(
    Object.entries(tasks).map(async ([name, task]) => {
      const _task = await task.resolve?.();
      return [name, { description: _task?.meta?.description }];
    })
  );
  return {
    tasks: Object.fromEntries(_tasks),
    scheduledTasks
  };
}).get("/_nitro/tasks/:name", async (event) => {
  const name = event.context.params?.name;
  const body = await event.req.json().catch(() => ({}));
  const payload = {
    ...Object.fromEntries(event.url.searchParams.entries()),
    ...body
  };
  return await runTask(name, { payload });
});

const devTasks$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  default: devTasks
});
//# sourceMappingURL=index.mjs.map
