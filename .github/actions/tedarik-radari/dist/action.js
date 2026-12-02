import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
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

// node_modules/yaml/dist/nodes/identity.js
var require_identity = __commonJS({
  "node_modules/yaml/dist/nodes/identity.js"(exports) {
    "use strict";
    var ALIAS = /* @__PURE__ */ Symbol.for("yaml.alias");
    var DOC = /* @__PURE__ */ Symbol.for("yaml.document");
    var MAP = /* @__PURE__ */ Symbol.for("yaml.map");
    var PAIR = /* @__PURE__ */ Symbol.for("yaml.pair");
    var SCALAR = /* @__PURE__ */ Symbol.for("yaml.scalar");
    var SEQ = /* @__PURE__ */ Symbol.for("yaml.seq");
    var NODE_TYPE = /* @__PURE__ */ Symbol.for("yaml.node.type");
    var isAlias = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === ALIAS;
    var isDocument = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === DOC;
    var isMap = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === MAP;
    var isPair = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === PAIR;
    var isScalar = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SCALAR;
    var isSeq = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SEQ;
    function isCollection(node) {
      if (node && typeof node === "object")
        switch (node[NODE_TYPE]) {
          case MAP:
          case SEQ:
            return true;
        }
      return false;
    }
    function isNode(node) {
      if (node && typeof node === "object")
        switch (node[NODE_TYPE]) {
          case ALIAS:
          case MAP:
          case SCALAR:
          case SEQ:
            return true;
        }
      return false;
    }
    var hasAnchor = (node) => (isScalar(node) || isCollection(node)) && !!node.anchor;
    exports.ALIAS = ALIAS;
    exports.DOC = DOC;
    exports.MAP = MAP;
    exports.NODE_TYPE = NODE_TYPE;
    exports.PAIR = PAIR;
    exports.SCALAR = SCALAR;
    exports.SEQ = SEQ;
    exports.hasAnchor = hasAnchor;
    exports.isAlias = isAlias;
    exports.isCollection = isCollection;
    exports.isDocument = isDocument;
    exports.isMap = isMap;
    exports.isNode = isNode;
    exports.isPair = isPair;
    exports.isScalar = isScalar;
    exports.isSeq = isSeq;
  }
});

// node_modules/yaml/dist/visit.js
var require_visit = __commonJS({
  "node_modules/yaml/dist/visit.js"(exports) {
    "use strict";
    var identity = require_identity();
    var BREAK = /* @__PURE__ */ Symbol("break visit");
    var SKIP = /* @__PURE__ */ Symbol("skip children");
    var REMOVE = /* @__PURE__ */ Symbol("remove node");
    function visit(node, visitor) {
      const visitor_ = initVisitor(visitor);
      if (identity.isDocument(node)) {
        const cd = visit_(null, node.contents, visitor_, Object.freeze([node]));
        if (cd === REMOVE)
          node.contents = null;
      } else
        visit_(null, node, visitor_, Object.freeze([]));
    }
    visit.BREAK = BREAK;
    visit.SKIP = SKIP;
    visit.REMOVE = REMOVE;
    function visit_(key, node, visitor, path) {
      const ctrl = callVisitor(key, node, visitor, path);
      if (identity.isNode(ctrl) || identity.isPair(ctrl)) {
        replaceNode(key, path, ctrl);
        return visit_(key, ctrl, visitor, path);
      }
      if (typeof ctrl !== "symbol") {
        if (identity.isCollection(node)) {
          path = Object.freeze(path.concat(node));
          for (let i = 0; i < node.items.length; ++i) {
            const ci = visit_(i, node.items[i], visitor, path);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              node.items.splice(i, 1);
              i -= 1;
            }
          }
        } else if (identity.isPair(node)) {
          path = Object.freeze(path.concat(node));
          const ck = visit_("key", node.key, visitor, path);
          if (ck === BREAK)
            return BREAK;
          else if (ck === REMOVE)
            node.key = null;
          const cv = visit_("value", node.value, visitor, path);
          if (cv === BREAK)
            return BREAK;
          else if (cv === REMOVE)
            node.value = null;
        }
      }
      return ctrl;
    }
    async function visitAsync(node, visitor) {
      const visitor_ = initVisitor(visitor);
      if (identity.isDocument(node)) {
        const cd = await visitAsync_(null, node.contents, visitor_, Object.freeze([node]));
        if (cd === REMOVE)
          node.contents = null;
      } else
        await visitAsync_(null, node, visitor_, Object.freeze([]));
    }
    visitAsync.BREAK = BREAK;
    visitAsync.SKIP = SKIP;
    visitAsync.REMOVE = REMOVE;
    async function visitAsync_(key, node, visitor, path) {
      const ctrl = await callVisitor(key, node, visitor, path);
      if (identity.isNode(ctrl) || identity.isPair(ctrl)) {
        replaceNode(key, path, ctrl);
        return visitAsync_(key, ctrl, visitor, path);
      }
      if (typeof ctrl !== "symbol") {
        if (identity.isCollection(node)) {
          path = Object.freeze(path.concat(node));
          for (let i = 0; i < node.items.length; ++i) {
            const ci = await visitAsync_(i, node.items[i], visitor, path);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              node.items.splice(i, 1);
              i -= 1;
            }
          }
        } else if (identity.isPair(node)) {
          path = Object.freeze(path.concat(node));
          const ck = await visitAsync_("key", node.key, visitor, path);
          if (ck === BREAK)
            return BREAK;
          else if (ck === REMOVE)
            node.key = null;
          const cv = await visitAsync_("value", node.value, visitor, path);
          if (cv === BREAK)
            return BREAK;
          else if (cv === REMOVE)
            node.value = null;
        }
      }
      return ctrl;
    }
    function initVisitor(visitor) {
      if (typeof visitor === "object" && (visitor.Collection || visitor.Node || visitor.Value)) {
        return Object.assign({
          Alias: visitor.Node,
          Map: visitor.Node,
          Scalar: visitor.Node,
          Seq: visitor.Node
        }, visitor.Value && {
          Map: visitor.Value,
          Scalar: visitor.Value,
          Seq: visitor.Value
        }, visitor.Collection && {
          Map: visitor.Collection,
          Seq: visitor.Collection
        }, visitor);
      }
      return visitor;
    }
    function callVisitor(key, node, visitor, path) {
      if (typeof visitor === "function")
        return visitor(key, node, path);
      if (identity.isMap(node))
        return visitor.Map?.(key, node, path);
      if (identity.isSeq(node))
        return visitor.Seq?.(key, node, path);
      if (identity.isPair(node))
        return visitor.Pair?.(key, node, path);
      if (identity.isScalar(node))
        return visitor.Scalar?.(key, node, path);
      if (identity.isAlias(node))
        return visitor.Alias?.(key, node, path);
      return void 0;
    }
    function replaceNode(key, path, node) {
      const parent = path[path.length - 1];
      if (identity.isCollection(parent)) {
        parent.items[key] = node;
      } else if (identity.isPair(parent)) {
        if (key === "key")
          parent.key = node;
        else
          parent.value = node;
      } else if (identity.isDocument(parent)) {
        parent.contents = node;
      } else {
        const pt = identity.isAlias(parent) ? "alias" : "scalar";
        throw new Error(`Cannot replace node with ${pt} parent`);
      }
    }
    exports.visit = visit;
    exports.visitAsync = visitAsync;
  }
});

// node_modules/yaml/dist/doc/directives.js
var require_directives = __commonJS({
  "node_modules/yaml/dist/doc/directives.js"(exports) {
    "use strict";
    var identity = require_identity();
    var visit = require_visit();
    var escapeChars = {
      "!": "%21",
      ",": "%2C",
      "[": "%5B",
      "]": "%5D",
      "{": "%7B",
      "}": "%7D"
    };
    var escapeTagName = (tn) => tn.replace(/[!,[\]{}]/g, (ch) => escapeChars[ch]);
    var Directives = class _Directives {
      constructor(yaml, tags) {
        this.docStart = null;
        this.docEnd = false;
        this.yaml = Object.assign({}, _Directives.defaultYaml, yaml);
        this.tags = Object.assign({}, _Directives.defaultTags, tags);
      }
      clone() {
        const copy = new _Directives(this.yaml, this.tags);
        copy.docStart = this.docStart;
        return copy;
      }
      /**
       * During parsing, get a Directives instance for the current document and
       * update the stream state according to the current version's spec.
       */
      atDocument() {
        const res = new _Directives(this.yaml, this.tags);
        switch (this.yaml.version) {
          case "1.1":
            this.atNextDocument = true;
            break;
          case "1.2":
            this.atNextDocument = false;
            this.yaml = {
              explicit: _Directives.defaultYaml.explicit,
              version: "1.2"
            };
            this.tags = Object.assign({}, _Directives.defaultTags);
            break;
        }
        return res;
      }
      /**
       * @param onError - May be called even if the action was successful
       * @returns `true` on success
       */
      add(line, onError) {
        if (this.atNextDocument) {
          this.yaml = { explicit: _Directives.defaultYaml.explicit, version: "1.1" };
          this.tags = Object.assign({}, _Directives.defaultTags);
          this.atNextDocument = false;
        }
        const parts = line.trim().split(/[ \t]+/);
        const name = parts.shift();
        switch (name) {
          case "%TAG": {
            if (parts.length !== 2) {
              onError(0, "%TAG directive should contain exactly two parts");
              if (parts.length < 2)
                return false;
            }
            const [handle, prefix] = parts;
            this.tags[handle] = prefix;
            return true;
          }
          case "%YAML": {
            this.yaml.explicit = true;
            if (parts.length !== 1) {
              onError(0, "%YAML directive should contain exactly one part");
              return false;
            }
            const [version] = parts;
            if (version === "1.1" || version === "1.2") {
              this.yaml.version = version;
              return true;
            } else {
              const isValid = /^\d+\.\d+$/.test(version);
              onError(6, `Unsupported YAML version ${version}`, isValid);
              return false;
            }
          }
          default:
            onError(0, `Unknown directive ${name}`, true);
            return false;
        }
      }
      /**
       * Resolves a tag, matching handles to those defined in %TAG directives.
       *
       * @returns Resolved tag, which may also be the non-specific tag `'!'` or a
       *   `'!local'` tag, or `null` if unresolvable.
       */
      tagName(source, onError) {
        if (source === "!")
          return "!";
        if (source[0] !== "!") {
          onError(`Not a valid tag: ${source}`);
          return null;
        }
        if (source[1] === "<") {
          const verbatim = source.slice(2, -1);
          if (verbatim === "!" || verbatim === "!!") {
            onError(`Verbatim tags aren't resolved, so ${source} is invalid.`);
            return null;
          }
          if (source[source.length - 1] !== ">")
            onError("Verbatim tags must end with a >");
          return verbatim;
        }
        const [, handle, suffix] = source.match(/^(.*!)([^!]*)$/s);
        if (!suffix)
          onError(`The ${source} tag has no suffix`);
        const prefix = this.tags[handle];
        if (prefix) {
          try {
            return prefix + decodeURIComponent(suffix);
          } catch (error) {
            onError(String(error));
            return null;
          }
        }
        if (handle === "!")
          return source;
        onError(`Could not resolve tag: ${source}`);
        return null;
      }
      /**
       * Given a fully resolved tag, returns its printable string form,
       * taking into account current tag prefixes and defaults.
       */
      tagString(tag) {
        for (const [handle, prefix] of Object.entries(this.tags)) {
          if (tag.startsWith(prefix))
            return handle + escapeTagName(tag.substring(prefix.length));
        }
        return tag[0] === "!" ? tag : `!<${tag}>`;
      }
      toString(doc) {
        const lines = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [];
        const tagEntries = Object.entries(this.tags);
        let tagNames;
        if (doc && tagEntries.length > 0 && identity.isNode(doc.contents)) {
          const tags = {};
          visit.visit(doc.contents, (_key, node) => {
            if (identity.isNode(node) && node.tag)
              tags[node.tag] = true;
          });
          tagNames = Object.keys(tags);
        } else
          tagNames = [];
        for (const [handle, prefix] of tagEntries) {
          if (handle === "!!" && prefix === "tag:yaml.org,2002:")
            continue;
          if (!doc || tagNames.some((tn) => tn.startsWith(prefix)))
            lines.push(`%TAG ${handle} ${prefix}`);
        }
        return lines.join("\n");
      }
    };
    Directives.defaultYaml = { explicit: false, version: "1.2" };
    Directives.defaultTags = { "!!": "tag:yaml.org,2002:" };
    exports.Directives = Directives;
  }
});

// node_modules/yaml/dist/doc/anchors.js
var require_anchors = __commonJS({
  "node_modules/yaml/dist/doc/anchors.js"(exports) {
    "use strict";
    var identity = require_identity();
    var visit = require_visit();
    function anchorIsValid(anchor) {
      if (/[\x00-\x19\s,[\]{}]/.test(anchor)) {
        const sa = JSON.stringify(anchor);
        const msg = `Anchor must not contain whitespace or control characters: ${sa}`;
        throw new Error(msg);
      }
      return true;
    }
    function anchorNames(root) {
      const anchors = /* @__PURE__ */ new Set();
      visit.visit(root, {
        Value(_key, node) {
          if (node.anchor)
            anchors.add(node.anchor);
        }
      });
      return anchors;
    }
    function findNewAnchor(prefix, exclude) {
      for (let i = 1; true; ++i) {
        const name = `${prefix}${i}`;
        if (!exclude.has(name))
          return name;
      }
    }
    function createNodeAnchors(doc, prefix) {
      const aliasObjects = [];
      const sourceObjects = /* @__PURE__ */ new Map();
      let prevAnchors = null;
      return {
        onAnchor: (source) => {
          aliasObjects.push(source);
          prevAnchors ?? (prevAnchors = anchorNames(doc));
          const anchor = findNewAnchor(prefix, prevAnchors);
          prevAnchors.add(anchor);
          return anchor;
        },
        /**
         * With circular references, the source node is only resolved after all
         * of its child nodes are. This is why anchors are set only after all of
         * the nodes have been created.
         */
        setAnchors: () => {
          for (const source of aliasObjects) {
            const ref = sourceObjects.get(source);
            if (typeof ref === "object" && ref.anchor && (identity.isScalar(ref.node) || identity.isCollection(ref.node))) {
              ref.node.anchor = ref.anchor;
            } else {
              const error = new Error("Failed to resolve repeated object (this should not happen)");
              error.source = source;
              throw error;
            }
          }
        },
        sourceObjects
      };
    }
    exports.anchorIsValid = anchorIsValid;
    exports.anchorNames = anchorNames;
    exports.createNodeAnchors = createNodeAnchors;
    exports.findNewAnchor = findNewAnchor;
  }
});

// node_modules/yaml/dist/doc/applyReviver.js
var require_applyReviver = __commonJS({
  "node_modules/yaml/dist/doc/applyReviver.js"(exports) {
    "use strict";
    function applyReviver(reviver, obj, key, val) {
      if (val && typeof val === "object") {
        if (Array.isArray(val)) {
          for (let i = 0, len = val.length; i < len; ++i) {
            const v0 = val[i];
            const v1 = applyReviver(reviver, val, String(i), v0);
            if (v1 === void 0)
              delete val[i];
            else if (v1 !== v0)
              val[i] = v1;
          }
        } else if (val instanceof Map) {
          for (const k of Array.from(val.keys())) {
            const v0 = val.get(k);
            const v1 = applyReviver(reviver, val, k, v0);
            if (v1 === void 0)
              val.delete(k);
            else if (v1 !== v0)
              val.set(k, v1);
          }
        } else if (val instanceof Set) {
          for (const v0 of Array.from(val)) {
            const v1 = applyReviver(reviver, val, v0, v0);
            if (v1 === void 0)
              val.delete(v0);
            else if (v1 !== v0) {
              val.delete(v0);
              val.add(v1);
            }
          }
        } else {
          for (const [k, v0] of Object.entries(val)) {
            const v1 = applyReviver(reviver, val, k, v0);
            if (v1 === void 0)
              delete val[k];
            else if (v1 !== v0)
              val[k] = v1;
          }
        }
      }
      return reviver.call(obj, key, val);
    }
    exports.applyReviver = applyReviver;
  }
});

// node_modules/yaml/dist/nodes/toJS.js
var require_toJS = __commonJS({
  "node_modules/yaml/dist/nodes/toJS.js"(exports) {
    "use strict";
    var identity = require_identity();
    function toJS(value, arg, ctx) {
      if (Array.isArray(value))
        return value.map((v, i) => toJS(v, String(i), ctx));
      if (value && typeof value.toJSON === "function") {
        if (!ctx || !identity.hasAnchor(value))
          return value.toJSON(arg, ctx);
        const data = { aliasCount: 0, count: 1, res: void 0 };
        ctx.anchors.set(value, data);
        ctx.onCreate = (res2) => {
          data.res = res2;
          delete ctx.onCreate;
        };
        const res = value.toJSON(arg, ctx);
        if (ctx.onCreate)
          ctx.onCreate(res);
        return res;
      }
      if (typeof value === "bigint" && !ctx?.keep)
        return Number(value);
      return value;
    }
    exports.toJS = toJS;
  }
});

// node_modules/yaml/dist/nodes/Node.js
var require_Node = __commonJS({
  "node_modules/yaml/dist/nodes/Node.js"(exports) {
    "use strict";
    var applyReviver = require_applyReviver();
    var identity = require_identity();
    var toJS = require_toJS();
    var NodeBase = class {
      constructor(type) {
        Object.defineProperty(this, identity.NODE_TYPE, { value: type });
      }
      /** Create a copy of this node.  */
      clone() {
        const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      /** A plain JavaScript representation of this node. */
      toJS(doc, { mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
        if (!identity.isDocument(doc))
          throw new TypeError("A document argument is required");
        const ctx = {
          anchors: /* @__PURE__ */ new Map(),
          doc,
          keep: true,
          mapAsMap: mapAsMap === true,
          mapKeyWarned: false,
          maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
        };
        const res = toJS.toJS(this, "", ctx);
        if (typeof onAnchor === "function")
          for (const { count, res: res2 } of ctx.anchors.values())
            onAnchor(res2, count);
        return typeof reviver === "function" ? applyReviver.applyReviver(reviver, { "": res }, "", res) : res;
      }
    };
    exports.NodeBase = NodeBase;
  }
});

// node_modules/yaml/dist/nodes/Alias.js
var require_Alias = __commonJS({
  "node_modules/yaml/dist/nodes/Alias.js"(exports) {
    "use strict";
    var anchors = require_anchors();
    var visit = require_visit();
    var identity = require_identity();
    var Node = require_Node();
    var toJS = require_toJS();
    var Alias = class extends Node.NodeBase {
      constructor(source) {
        super(identity.ALIAS);
        this.source = source;
        Object.defineProperty(this, "tag", {
          set() {
            throw new Error("Alias nodes cannot have tags");
          }
        });
      }
      /**
       * Resolve the value of this alias within `doc`, finding the last
       * instance of the `source` anchor before this node.
       */
      resolve(doc, ctx) {
        if (ctx?.maxAliasCount === 0)
          throw new ReferenceError("Alias resolution is disabled");
        let nodes;
        if (ctx?.aliasResolveCache) {
          nodes = ctx.aliasResolveCache;
        } else {
          nodes = [];
          visit.visit(doc, {
            Node: (_key, node) => {
              if (identity.isAlias(node) || identity.hasAnchor(node))
                nodes.push(node);
            }
          });
          if (ctx)
            ctx.aliasResolveCache = nodes;
        }
        let found = void 0;
        for (const node of nodes) {
          if (node === this)
            break;
          if (node.anchor === this.source)
            found = node;
        }
        if (found && ctx) {
          const { anchors: anchors2, doc: doc2, maxAliasCount } = ctx;
          let data = anchors2.get(found);
          if (!data) {
            toJS.toJS(found, null, ctx);
            data = anchors2.get(found);
          }
          if (data?.res === void 0) {
            const msg = "This should not happen: Alias anchor was not resolved?";
            throw new ReferenceError(msg);
          }
          if (maxAliasCount >= 0) {
            data.count += 1;
            if (data.aliasCount === 0)
              data.aliasCount = getAliasCount(doc2, found, anchors2);
            if (data.count * data.aliasCount > maxAliasCount) {
              const msg = "Excessive alias count indicates a resource exhaustion attack";
              throw new ReferenceError(msg);
            }
          }
        }
        return found;
      }
      toJSON(_arg, ctx) {
        if (!ctx)
          return { source: this.source };
        const source = this.resolve(ctx.doc, ctx);
        if (!source) {
          const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new ReferenceError(msg);
        }
        return ctx.anchors.get(source).res;
      }
      toString(ctx, _onComment, _onChompKeep) {
        const src = `*${this.source}`;
        if (ctx) {
          anchors.anchorIsValid(this.source);
          if (ctx.options.verifyAliasOrder && !ctx.anchors.has(this.source)) {
            const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
            throw new Error(msg);
          }
          if (ctx.implicitKey)
            return `${src} `;
        }
        return src;
      }
    };
    function getAliasCount(doc, node, anchors2) {
      if (identity.isAlias(node)) {
        const source = node.resolve(doc);
        const anchor = anchors2 && source && anchors2.get(source);
        return anchor ? anchor.count * anchor.aliasCount : 0;
      } else if (identity.isCollection(node)) {
        let count = 0;
        for (const item of node.items) {
          const c = getAliasCount(doc, item, anchors2);
          if (c > count)
            count = c;
        }
        return count;
      } else if (identity.isPair(node)) {
        const kc = getAliasCount(doc, node.key, anchors2);
        const vc = getAliasCount(doc, node.value, anchors2);
        return Math.max(kc, vc);
      }
      return 1;
    }
    exports.Alias = Alias;
  }
});

// node_modules/yaml/dist/nodes/Scalar.js
var require_Scalar = __commonJS({
  "node_modules/yaml/dist/nodes/Scalar.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Node = require_Node();
    var toJS = require_toJS();
    var isScalarValue = (value) => !value || typeof value !== "function" && typeof value !== "object";
    var Scalar = class extends Node.NodeBase {
      constructor(value) {
        super(identity.SCALAR);
        this.value = value;
      }
      toJSON(arg, ctx) {
        return ctx?.keep ? this.value : toJS.toJS(this.value, arg, ctx);
      }
      toString() {
        return String(this.value);
      }
    };
    Scalar.BLOCK_FOLDED = "BLOCK_FOLDED";
    Scalar.BLOCK_LITERAL = "BLOCK_LITERAL";
    Scalar.PLAIN = "PLAIN";
    Scalar.QUOTE_DOUBLE = "QUOTE_DOUBLE";
    Scalar.QUOTE_SINGLE = "QUOTE_SINGLE";
    exports.Scalar = Scalar;
    exports.isScalarValue = isScalarValue;
  }
});

// node_modules/yaml/dist/doc/createNode.js
var require_createNode = __commonJS({
  "node_modules/yaml/dist/doc/createNode.js"(exports) {
    "use strict";
    var Alias = require_Alias();
    var identity = require_identity();
    var Scalar = require_Scalar();
    var defaultTagPrefix = "tag:yaml.org,2002:";
    function findTagObject(value, tagName, tags) {
      if (tagName) {
        const match = tags.filter((t) => t.tag === tagName);
        const tagObj = match.find((t) => !t.format) ?? match[0];
        if (!tagObj)
          throw new Error(`Tag ${tagName} not found`);
        return tagObj;
      }
      return tags.find((t) => t.identify?.(value) && !t.format);
    }
    function createNode(value, tagName, ctx) {
      if (identity.isDocument(value))
        value = value.contents;
      if (identity.isNode(value))
        return value;
      if (identity.isPair(value)) {
        const map = ctx.schema[identity.MAP].createNode?.(ctx.schema, null, ctx);
        map.items.push(value);
        return map;
      }
      if (value instanceof String || value instanceof Number || value instanceof Boolean || typeof BigInt !== "undefined" && value instanceof BigInt) {
        value = value.valueOf();
      }
      const { aliasDuplicateObjects, onAnchor, onTagObj, schema, sourceObjects } = ctx;
      let ref = void 0;
      if (aliasDuplicateObjects && value && typeof value === "object") {
        ref = sourceObjects.get(value);
        if (ref) {
          ref.anchor ?? (ref.anchor = onAnchor(value));
          return new Alias.Alias(ref.anchor);
        } else {
          ref = { anchor: null, node: null };
          sourceObjects.set(value, ref);
        }
      }
      if (tagName?.startsWith("!!"))
        tagName = defaultTagPrefix + tagName.slice(2);
      let tagObj = findTagObject(value, tagName, schema.tags);
      if (!tagObj) {
        if (value && typeof value.toJSON === "function") {
          value = value.toJSON();
        }
        if (!value || typeof value !== "object") {
          const node2 = new Scalar.Scalar(value);
          if (ref)
            ref.node = node2;
          return node2;
        }
        tagObj = value instanceof Map ? schema[identity.MAP] : Symbol.iterator in Object(value) ? schema[identity.SEQ] : schema[identity.MAP];
      }
      if (onTagObj) {
        onTagObj(tagObj);
        delete ctx.onTagObj;
      }
      const node = tagObj?.createNode ? tagObj.createNode(ctx.schema, value, ctx) : typeof tagObj?.nodeClass?.from === "function" ? tagObj.nodeClass.from(ctx.schema, value, ctx) : new Scalar.Scalar(value);
      if (tagName)
        node.tag = tagName;
      else if (!tagObj.default)
        node.tag = tagObj.tag;
      if (ref)
        ref.node = node;
      return node;
    }
    exports.createNode = createNode;
  }
});

// node_modules/yaml/dist/nodes/Collection.js
var require_Collection = __commonJS({
  "node_modules/yaml/dist/nodes/Collection.js"(exports) {
    "use strict";
    var createNode = require_createNode();
    var identity = require_identity();
    var Node = require_Node();
    function collectionFromPath(schema, path, value) {
      let v = value;
      for (let i = path.length - 1; i >= 0; --i) {
        const k = path[i];
        if (typeof k === "number" && Number.isInteger(k) && k >= 0) {
          const a = [];
          a[k] = v;
          v = a;
        } else {
          v = /* @__PURE__ */ new Map([[k, v]]);
        }
      }
      return createNode.createNode(v, void 0, {
        aliasDuplicateObjects: false,
        keepUndefined: false,
        onAnchor: () => {
          throw new Error("This should not happen, please report a bug.");
        },
        schema,
        sourceObjects: /* @__PURE__ */ new Map()
      });
    }
    var isEmptyPath = (path) => path == null || typeof path === "object" && !!path[Symbol.iterator]().next().done;
    var Collection = class extends Node.NodeBase {
      constructor(type, schema) {
        super(type);
        Object.defineProperty(this, "schema", {
          value: schema,
          configurable: true,
          enumerable: false,
          writable: true
        });
      }
      /**
       * Create a copy of this collection.
       *
       * @param schema - If defined, overwrites the original's schema
       */
      clone(schema) {
        const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
        if (schema)
          copy.schema = schema;
        copy.items = copy.items.map((it) => identity.isNode(it) || identity.isPair(it) ? it.clone(schema) : it);
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      /**
       * Adds a value to the collection. For `!!map` and `!!omap` the value must
       * be a Pair instance or a `{ key, value }` object, which may not have a key
       * that already exists in the map.
       */
      addIn(path, value) {
        if (isEmptyPath(path))
          this.add(value);
        else {
          const [key, ...rest] = path;
          const node = this.get(key, true);
          if (identity.isCollection(node))
            node.addIn(rest, value);
          else if (node === void 0 && this.schema)
            this.set(key, collectionFromPath(this.schema, rest, value));
          else
            throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
        }
      }
      /**
       * Removes a value from the collection.
       * @returns `true` if the item was found and removed.
       */
      deleteIn(path) {
        const [key, ...rest] = path;
        if (rest.length === 0)
          return this.delete(key);
        const node = this.get(key, true);
        if (identity.isCollection(node))
          return node.deleteIn(rest);
        else
          throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
      }
      /**
       * Returns item at `key`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      getIn(path, keepScalar) {
        const [key, ...rest] = path;
        const node = this.get(key, true);
        if (rest.length === 0)
          return !keepScalar && identity.isScalar(node) ? node.value : node;
        else
          return identity.isCollection(node) ? node.getIn(rest, keepScalar) : void 0;
      }
      hasAllNullValues(allowScalar) {
        return this.items.every((node) => {
          if (!identity.isPair(node))
            return false;
          const n = node.value;
          return n == null || allowScalar && identity.isScalar(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
        });
      }
      /**
       * Checks if the collection includes a value with the key `key`.
       */
      hasIn(path) {
        const [key, ...rest] = path;
        if (rest.length === 0)
          return this.has(key);
        const node = this.get(key, true);
        return identity.isCollection(node) ? node.hasIn(rest) : false;
      }
      /**
       * Sets a value in this collection. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      setIn(path, value) {
        const [key, ...rest] = path;
        if (rest.length === 0) {
          this.set(key, value);
        } else {
          const node = this.get(key, true);
          if (identity.isCollection(node))
            node.setIn(rest, value);
          else if (node === void 0 && this.schema)
            this.set(key, collectionFromPath(this.schema, rest, value));
          else
            throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
        }
      }
    };
    exports.Collection = Collection;
    exports.collectionFromPath = collectionFromPath;
    exports.isEmptyPath = isEmptyPath;
  }
});

// node_modules/yaml/dist/stringify/stringifyComment.js
var require_stringifyComment = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyComment.js"(exports) {
    "use strict";
    var stringifyComment = (str) => str.replace(/^(?!$)(?: $)?/gm, "#");
    function indentComment(comment, indent) {
      if (/^\n+$/.test(comment))
        return comment.substring(1);
      return indent ? comment.replace(/^(?! *$)/gm, indent) : comment;
    }
    var lineComment = (str, indent, comment) => str.endsWith("\n") ? indentComment(comment, indent) : comment.includes("\n") ? "\n" + indentComment(comment, indent) : (str.endsWith(" ") ? "" : " ") + comment;
    exports.indentComment = indentComment;
    exports.lineComment = lineComment;
    exports.stringifyComment = stringifyComment;
  }
});

// node_modules/yaml/dist/stringify/foldFlowLines.js
var require_foldFlowLines = __commonJS({
  "node_modules/yaml/dist/stringify/foldFlowLines.js"(exports) {
    "use strict";
    var FOLD_FLOW = "flow";
    var FOLD_BLOCK = "block";
    var FOLD_QUOTED = "quoted";
    function foldFlowLines(text, indent, mode = "flow", { indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {}) {
      if (!lineWidth || lineWidth < 0)
        return text;
      if (lineWidth < minContentWidth)
        minContentWidth = 0;
      const endStep = Math.max(1 + minContentWidth, 1 + lineWidth - indent.length);
      if (text.length <= endStep)
        return text;
      const folds = [];
      const escapedFolds = {};
      let end = lineWidth - indent.length;
      if (typeof indentAtStart === "number") {
        if (indentAtStart > lineWidth - Math.max(2, minContentWidth))
          folds.push(0);
        else
          end = lineWidth - indentAtStart;
      }
      let split = void 0;
      let prev = void 0;
      let overflow = false;
      let i = -1;
      let escStart = -1;
      let escEnd = -1;
      if (mode === FOLD_BLOCK) {
        i = consumeMoreIndentedLines(text, i, indent.length);
        if (i !== -1)
          end = i + endStep;
      }
      for (let ch; ch = text[i += 1]; ) {
        if (mode === FOLD_QUOTED && ch === "\\") {
          escStart = i;
          switch (text[i + 1]) {
            case "x":
              i += 3;
              break;
            case "u":
              i += 5;
              break;
            case "U":
              i += 9;
              break;
            default:
              i += 1;
          }
          escEnd = i;
        }
        if (ch === "\n") {
          if (mode === FOLD_BLOCK)
            i = consumeMoreIndentedLines(text, i, indent.length);
          end = i + indent.length + endStep;
          split = void 0;
        } else {
          if (ch === " " && prev && prev !== " " && prev !== "\n" && prev !== "	") {
            const next = text[i + 1];
            if (next && next !== " " && next !== "\n" && next !== "	")
              split = i;
          }
          if (i >= end) {
            if (split) {
              folds.push(split);
              end = split + endStep;
              split = void 0;
            } else if (mode === FOLD_QUOTED) {
              while (prev === " " || prev === "	") {
                prev = ch;
                ch = text[i += 1];
                overflow = true;
              }
              const j = i > escEnd + 1 ? i - 2 : escStart - 1;
              if (escapedFolds[j])
                return text;
              folds.push(j);
              escapedFolds[j] = true;
              end = j + endStep;
              split = void 0;
            } else {
              overflow = true;
            }
          }
        }
        prev = ch;
      }
      if (overflow && onOverflow)
        onOverflow();
      if (folds.length === 0)
        return text;
      if (onFold)
        onFold();
      let res = text.slice(0, folds[0]);
      for (let i2 = 0; i2 < folds.length; ++i2) {
        const fold = folds[i2];
        const end2 = folds[i2 + 1] || text.length;
        if (fold === 0)
          res = `
${indent}${text.slice(0, end2)}`;
        else {
          if (mode === FOLD_QUOTED && escapedFolds[fold])
            res += `${text[fold]}\\`;
          res += `
${indent}${text.slice(fold + 1, end2)}`;
        }
      }
      return res;
    }
    function consumeMoreIndentedLines(text, i, indent) {
      let end = i;
      let start = i + 1;
      let ch = text[start];
      while (ch === " " || ch === "	") {
        if (i < start + indent) {
          ch = text[++i];
        } else {
          do {
            ch = text[++i];
          } while (ch && ch !== "\n");
          end = i;
          start = i + 1;
          ch = text[start];
        }
      }
      return end;
    }
    exports.FOLD_BLOCK = FOLD_BLOCK;
    exports.FOLD_FLOW = FOLD_FLOW;
    exports.FOLD_QUOTED = FOLD_QUOTED;
    exports.foldFlowLines = foldFlowLines;
  }
});

// node_modules/yaml/dist/stringify/stringifyString.js
var require_stringifyString = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyString.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var foldFlowLines = require_foldFlowLines();
    var getFoldOptions = (ctx, isBlock) => ({
      indentAtStart: isBlock ? ctx.indent.length : ctx.indentAtStart,
      lineWidth: ctx.options.lineWidth,
      minContentWidth: ctx.options.minContentWidth
    });
    var containsDocumentMarker = (str) => /^(%|---|\.\.\.)/m.test(str);
    function lineLengthOverLimit(str, lineWidth, indentLength) {
      if (!lineWidth || lineWidth < 0)
        return false;
      const limit = lineWidth - indentLength;
      const strLen = str.length;
      if (strLen <= limit)
        return false;
      for (let i = 0, start = 0; i < strLen; ++i) {
        if (str[i] === "\n") {
          if (i - start > limit)
            return true;
          start = i + 1;
          if (strLen - start <= limit)
            return false;
        }
      }
      return true;
    }
    function doubleQuotedString(value, ctx) {
      const json = JSON.stringify(value);
      if (ctx.options.doubleQuotedAsJSON)
        return json;
      const { implicitKey } = ctx;
      const minMultiLineLength = ctx.options.doubleQuotedMinMultiLineLength;
      const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
      let str = "";
      let start = 0;
      for (let i = 0, ch = json[i]; ch; ch = json[++i]) {
        if (ch === " " && json[i + 1] === "\\" && json[i + 2] === "n") {
          str += json.slice(start, i) + "\\ ";
          i += 1;
          start = i;
          ch = "\\";
        }
        if (ch === "\\")
          switch (json[i + 1]) {
            case "u":
              {
                str += json.slice(start, i);
                const code = json.substr(i + 2, 4);
                switch (code) {
                  case "0000":
                    str += "\\0";
                    break;
                  case "0007":
                    str += "\\a";
                    break;
                  case "000b":
                    str += "\\v";
                    break;
                  case "001b":
                    str += "\\e";
                    break;
                  case "0085":
                    str += "\\N";
                    break;
                  case "00a0":
                    str += "\\_";
                    break;
                  case "2028":
                    str += "\\L";
                    break;
                  case "2029":
                    str += "\\P";
                    break;
                  default:
                    if (code.substr(0, 2) === "00")
                      str += "\\x" + code.substr(2);
                    else
                      str += json.substr(i, 6);
                }
                i += 5;
                start = i + 1;
              }
              break;
            case "n":
              if (implicitKey || json[i + 2] === '"' || json.length < minMultiLineLength) {
                i += 1;
              } else {
                str += json.slice(start, i) + "\n\n";
                while (json[i + 2] === "\\" && json[i + 3] === "n" && json[i + 4] !== '"') {
                  str += "\n";
                  i += 2;
                }
                str += indent;
                if (json[i + 2] === " ")
                  str += "\\";
                i += 1;
                start = i + 1;
              }
              break;
            default:
              i += 1;
          }
      }
      str = start ? str + json.slice(start) : json;
      return implicitKey ? str : foldFlowLines.foldFlowLines(str, indent, foldFlowLines.FOLD_QUOTED, getFoldOptions(ctx, false));
    }
    function singleQuotedString(value, ctx) {
      if (ctx.options.singleQuote === false || ctx.implicitKey && value.includes("\n") || /[ \t]\n|\n[ \t]/.test(value))
        return doubleQuotedString(value, ctx);
      const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
      const res = "'" + value.replace(/'/g, "''").replace(/\n+/g, `$&
${indent}`) + "'";
      return ctx.implicitKey ? res : foldFlowLines.foldFlowLines(res, indent, foldFlowLines.FOLD_FLOW, getFoldOptions(ctx, false));
    }
    function quotedString(value, ctx) {
      const { singleQuote } = ctx.options;
      let qs;
      if (singleQuote === false)
        qs = doubleQuotedString;
      else {
        const hasDouble = value.includes('"');
        const hasSingle = value.includes("'");
        if (hasDouble && !hasSingle)
          qs = singleQuotedString;
        else if (hasSingle && !hasDouble)
          qs = doubleQuotedString;
        else
          qs = singleQuote ? singleQuotedString : doubleQuotedString;
      }
      return qs(value, ctx);
    }
    var blockEndNewlines;
    try {
      blockEndNewlines = new RegExp("(^|(?<!\n))\n+(?!\n|$)", "g");
    } catch {
      blockEndNewlines = /\n+(?!\n|$)/g;
    }
    function blockString({ comment, type, value }, ctx, onComment, onChompKeep) {
      const { blockQuote, commentString, lineWidth } = ctx.options;
      if (!blockQuote || /\n[\t ]+$/.test(value)) {
        return quotedString(value, ctx);
      }
      const indent = ctx.indent || (ctx.forceBlockIndent || containsDocumentMarker(value) ? "  " : "");
      const literal = blockQuote === "literal" ? true : blockQuote === "folded" || type === Scalar.Scalar.BLOCK_FOLDED ? false : type === Scalar.Scalar.BLOCK_LITERAL ? true : !lineLengthOverLimit(value, lineWidth, indent.length);
      if (!value)
        return literal ? "|\n" : ">\n";
      let chomp;
      let endStart;
      for (endStart = value.length; endStart > 0; --endStart) {
        const ch = value[endStart - 1];
        if (ch !== "\n" && ch !== "	" && ch !== " ")
          break;
      }
      let end = value.substring(endStart);
      const endNlPos = end.indexOf("\n");
      if (endNlPos === -1) {
        chomp = "-";
      } else if (value === end || endNlPos !== end.length - 1) {
        chomp = "+";
        if (onChompKeep)
          onChompKeep();
      } else {
        chomp = "";
      }
      if (end) {
        value = value.slice(0, -end.length);
        if (end[end.length - 1] === "\n")
          end = end.slice(0, -1);
        end = end.replace(blockEndNewlines, `$&${indent}`);
      }
      let startWithSpace = false;
      let startEnd;
      let startNlPos = -1;
      for (startEnd = 0; startEnd < value.length; ++startEnd) {
        const ch = value[startEnd];
        if (ch === " ")
          startWithSpace = true;
        else if (ch === "\n")
          startNlPos = startEnd;
        else
          break;
      }
      let start = value.substring(0, startNlPos < startEnd ? startNlPos + 1 : startEnd);
      if (start) {
        value = value.substring(start.length);
        start = start.replace(/\n+/g, `$&${indent}`);
      }
      const indentSize = indent ? "2" : "1";
      let header = (startWithSpace ? indentSize : "") + chomp;
      if (comment) {
        header += " " + commentString(comment.replace(/ ?[\r\n]+/g, " "));
        if (onComment)
          onComment();
      }
      if (!literal) {
        const foldedValue = value.replace(/\n+/g, "\n$&").replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${indent}`);
        let literalFallback = false;
        const foldOptions = getFoldOptions(ctx, true);
        if (blockQuote !== "folded" && type !== Scalar.Scalar.BLOCK_FOLDED) {
          foldOptions.onOverflow = () => {
            literalFallback = true;
          };
        }
        const body = foldFlowLines.foldFlowLines(`${start}${foldedValue}${end}`, indent, foldFlowLines.FOLD_BLOCK, foldOptions);
        if (!literalFallback)
          return `>${header}
${indent}${body}`;
      }
      value = value.replace(/\n+/g, `$&${indent}`);
      return `|${header}
${indent}${start}${value}${end}`;
    }
    function plainString(item, ctx, onComment, onChompKeep) {
      const { type, value } = item;
      const { actualString, implicitKey, indent, indentStep, inFlow } = ctx;
      if (implicitKey && value.includes("\n") || inFlow && /[[\]{},]/.test(value)) {
        return quotedString(value, ctx);
      }
      if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(value)) {
        return implicitKey || inFlow || !value.includes("\n") ? quotedString(value, ctx) : blockString(item, ctx, onComment, onChompKeep);
      }
      if (!implicitKey && !inFlow && type !== Scalar.Scalar.PLAIN && value.includes("\n")) {
        return blockString(item, ctx, onComment, onChompKeep);
      }
      if (containsDocumentMarker(value)) {
        if (indent === "") {
          ctx.forceBlockIndent = true;
          return blockString(item, ctx, onComment, onChompKeep);
        } else if (implicitKey && indent === indentStep) {
          return quotedString(value, ctx);
        }
      }
      const str = value.replace(/\n+/g, `$&
${indent}`);
      if (actualString) {
        const test = (tag) => tag.default && tag.tag !== "tag:yaml.org,2002:str" && tag.test?.test(str);
        const { compat, tags } = ctx.doc.schema;
        if (tags.some(test) || compat?.some(test))
          return quotedString(value, ctx);
      }
      return implicitKey ? str : foldFlowLines.foldFlowLines(str, indent, foldFlowLines.FOLD_FLOW, getFoldOptions(ctx, false));
    }
    function stringifyString(item, ctx, onComment, onChompKeep) {
      const { implicitKey, inFlow } = ctx;
      const ss = typeof item.value === "string" ? item : Object.assign({}, item, { value: String(item.value) });
      let { type } = item;
      if (type !== Scalar.Scalar.QUOTE_DOUBLE) {
        if (/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(ss.value))
          type = Scalar.Scalar.QUOTE_DOUBLE;
      }
      const _stringify = (_type) => {
        switch (_type) {
          case Scalar.Scalar.BLOCK_FOLDED:
          case Scalar.Scalar.BLOCK_LITERAL:
            return implicitKey || inFlow ? quotedString(ss.value, ctx) : blockString(ss, ctx, onComment, onChompKeep);
          case Scalar.Scalar.QUOTE_DOUBLE:
            return doubleQuotedString(ss.value, ctx);
          case Scalar.Scalar.QUOTE_SINGLE:
            return singleQuotedString(ss.value, ctx);
          case Scalar.Scalar.PLAIN:
            return plainString(ss, ctx, onComment, onChompKeep);
          default:
            return null;
        }
      };
      let res = _stringify(type);
      if (res === null) {
        const { defaultKeyType, defaultStringType } = ctx.options;
        const t = implicitKey && defaultKeyType || defaultStringType;
        res = _stringify(t);
        if (res === null)
          throw new Error(`Unsupported default string type ${t}`);
      }
      return res;
    }
    exports.stringifyString = stringifyString;
  }
});

// node_modules/yaml/dist/stringify/stringify.js
var require_stringify = __commonJS({
  "node_modules/yaml/dist/stringify/stringify.js"(exports) {
    "use strict";
    var anchors = require_anchors();
    var identity = require_identity();
    var stringifyComment = require_stringifyComment();
    var stringifyString = require_stringifyString();
    function createStringifyContext(doc, options) {
      const opt = Object.assign({
        blockQuote: true,
        commentString: stringifyComment.stringifyComment,
        defaultKeyType: null,
        defaultStringType: "PLAIN",
        directives: null,
        doubleQuotedAsJSON: false,
        doubleQuotedMinMultiLineLength: 40,
        falseStr: "false",
        flowCollectionPadding: true,
        indentSeq: true,
        lineWidth: 80,
        minContentWidth: 20,
        nullStr: "null",
        simpleKeys: false,
        singleQuote: null,
        trailingComma: false,
        trueStr: "true",
        verifyAliasOrder: true
      }, doc.schema.toStringOptions, options);
      let inFlow;
      switch (opt.collectionStyle) {
        case "block":
          inFlow = false;
          break;
        case "flow":
          inFlow = true;
          break;
        default:
          inFlow = null;
      }
      return {
        anchors: /* @__PURE__ */ new Set(),
        doc,
        flowCollectionPadding: opt.flowCollectionPadding ? " " : "",
        indent: "",
        indentStep: typeof opt.indent === "number" ? " ".repeat(opt.indent) : "  ",
        inFlow,
        options: opt
      };
    }
    function getTagObject(tags, item) {
      if (item.tag) {
        const match = tags.filter((t) => t.tag === item.tag);
        if (match.length > 0)
          return match.find((t) => t.format === item.format) ?? match[0];
      }
      let tagObj = void 0;
      let obj;
      if (identity.isScalar(item)) {
        obj = item.value;
        let match = tags.filter((t) => t.identify?.(obj));
        if (match.length > 1) {
          const testMatch = match.filter((t) => t.test);
          if (testMatch.length > 0)
            match = testMatch;
        }
        tagObj = match.find((t) => t.format === item.format) ?? match.find((t) => !t.format);
      } else {
        obj = item;
        tagObj = tags.find((t) => t.nodeClass && obj instanceof t.nodeClass);
      }
      if (!tagObj) {
        const name = obj?.constructor?.name ?? (obj === null ? "null" : typeof obj);
        throw new Error(`Tag not resolved for ${name} value`);
      }
      return tagObj;
    }
    function stringifyProps(node, tagObj, { anchors: anchors$1, doc }) {
      if (!doc.directives)
        return "";
      const props = [];
      const anchor = (identity.isScalar(node) || identity.isCollection(node)) && node.anchor;
      if (anchor && anchors.anchorIsValid(anchor)) {
        anchors$1.add(anchor);
        props.push(`&${anchor}`);
      }
      const tag = node.tag ?? (tagObj.default ? null : tagObj.tag);
      if (tag)
        props.push(doc.directives.tagString(tag));
      return props.join(" ");
    }
    function stringify(item, ctx, onComment, onChompKeep) {
      if (identity.isPair(item))
        return item.toString(ctx, onComment, onChompKeep);
      if (identity.isAlias(item)) {
        if (ctx.doc.directives)
          return item.toString(ctx);
        if (ctx.resolvedAliases?.has(item)) {
          throw new TypeError(`Cannot stringify circular structure without alias nodes`);
        } else {
          if (ctx.resolvedAliases)
            ctx.resolvedAliases.add(item);
          else
            ctx.resolvedAliases = /* @__PURE__ */ new Set([item]);
          item = item.resolve(ctx.doc);
        }
      }
      let tagObj = void 0;
      const node = identity.isNode(item) ? item : ctx.doc.createNode(item, { onTagObj: (o) => tagObj = o });
      tagObj ?? (tagObj = getTagObject(ctx.doc.schema.tags, node));
      const props = stringifyProps(node, tagObj, ctx);
      if (props.length > 0)
        ctx.indentAtStart = (ctx.indentAtStart ?? 0) + props.length + 1;
      const str = typeof tagObj.stringify === "function" ? tagObj.stringify(node, ctx, onComment, onChompKeep) : identity.isScalar(node) ? stringifyString.stringifyString(node, ctx, onComment, onChompKeep) : node.toString(ctx, onComment, onChompKeep);
      if (!props)
        return str;
      return identity.isScalar(node) || str[0] === "{" || str[0] === "[" ? `${props} ${str}` : `${props}
${ctx.indent}${str}`;
    }
    exports.createStringifyContext = createStringifyContext;
    exports.stringify = stringify;
  }
});

// node_modules/yaml/dist/stringify/stringifyPair.js
var require_stringifyPair = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyPair.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyPair({ key, value }, ctx, onComment, onChompKeep) {
      const { allNullValues, doc, indent, indentStep, options: { commentString, indentSeq, simpleKeys } } = ctx;
      let keyComment = identity.isNode(key) && key.comment || null;
      if (simpleKeys) {
        if (keyComment) {
          throw new Error("With simple keys, key nodes cannot have comments");
        }
        if (identity.isCollection(key) || !identity.isNode(key) && typeof key === "object") {
          const msg = "With simple keys, collection cannot be used as a key value";
          throw new Error(msg);
        }
      }
      let explicitKey = !simpleKeys && (!key || keyComment && value == null && !ctx.inFlow || identity.isCollection(key) || (identity.isScalar(key) ? key.type === Scalar.Scalar.BLOCK_FOLDED || key.type === Scalar.Scalar.BLOCK_LITERAL : typeof key === "object"));
      ctx = Object.assign({}, ctx, {
        allNullValues: false,
        implicitKey: !explicitKey && (simpleKeys || !allNullValues),
        indent: indent + indentStep
      });
      let keyCommentDone = false;
      let chompKeep = false;
      let str = stringify.stringify(key, ctx, () => keyCommentDone = true, () => chompKeep = true);
      if (!explicitKey && !ctx.inFlow && str.length > 1024) {
        if (simpleKeys)
          throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
        explicitKey = true;
      }
      if (ctx.inFlow) {
        if (allNullValues || value == null) {
          if (keyCommentDone && onComment)
            onComment();
          return str === "" ? "?" : explicitKey ? `? ${str}` : str;
        }
      } else if (allNullValues && !simpleKeys || value == null && explicitKey) {
        str = `? ${str}`;
        if (keyComment && !keyCommentDone) {
          str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment));
        } else if (chompKeep && onChompKeep)
          onChompKeep();
        return str;
      }
      if (keyCommentDone)
        keyComment = null;
      if (explicitKey) {
        if (keyComment)
          str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment));
        str = `? ${str}
${indent}:`;
      } else {
        str = `${str}:`;
        if (keyComment)
          str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment));
      }
      let vsb, vcb, valueComment;
      if (identity.isNode(value)) {
        vsb = !!value.spaceBefore;
        vcb = value.commentBefore;
        valueComment = value.comment;
      } else {
        vsb = false;
        vcb = null;
        valueComment = null;
        if (value && typeof value === "object")
          value = doc.createNode(value);
      }
      ctx.implicitKey = false;
      if (!explicitKey && !keyComment && identity.isScalar(value))
        ctx.indentAtStart = str.length + 1;
      chompKeep = false;
      if (!indentSeq && indentStep.length >= 2 && !ctx.inFlow && !explicitKey && identity.isSeq(value) && !value.flow && !value.tag && !value.anchor) {
        ctx.indent = ctx.indent.substring(2);
      }
      let valueCommentDone = false;
      const valueStr = stringify.stringify(value, ctx, () => valueCommentDone = true, () => chompKeep = true);
      let ws = " ";
      if (keyComment || vsb || vcb) {
        ws = vsb ? "\n" : "";
        if (vcb) {
          const cs = commentString(vcb);
          ws += `
${stringifyComment.indentComment(cs, ctx.indent)}`;
        }
        if (valueStr === "" && !ctx.inFlow) {
          if (ws === "\n" && valueComment)
            ws = "\n\n";
        } else {
          ws += `
${ctx.indent}`;
        }
      } else if (!explicitKey && identity.isCollection(value)) {
        const vs0 = valueStr[0];
        const nl0 = valueStr.indexOf("\n");
        const hasNewline = nl0 !== -1;
        const flow = ctx.inFlow ?? value.flow ?? value.items.length === 0;
        if (hasNewline || !flow) {
          let hasPropsLine = false;
          if (hasNewline && (vs0 === "&" || vs0 === "!")) {
            let sp0 = valueStr.indexOf(" ");
            if (vs0 === "&" && sp0 !== -1 && sp0 < nl0 && valueStr[sp0 + 1] === "!") {
              sp0 = valueStr.indexOf(" ", sp0 + 1);
            }
            if (sp0 === -1 || nl0 < sp0)
              hasPropsLine = true;
          }
          if (!hasPropsLine)
            ws = `
${ctx.indent}`;
        }
      } else if (valueStr === "" || valueStr[0] === "\n") {
        ws = "";
      }
      str += ws + valueStr;
      if (ctx.inFlow) {
        if (valueCommentDone && onComment)
          onComment();
      } else if (valueComment && !valueCommentDone) {
        str += stringifyComment.lineComment(str, ctx.indent, commentString(valueComment));
      } else if (chompKeep && onChompKeep) {
        onChompKeep();
      }
      return str;
    }
    exports.stringifyPair = stringifyPair;
  }
});

// node_modules/yaml/dist/log.js
var require_log = __commonJS({
  "node_modules/yaml/dist/log.js"(exports) {
    "use strict";
    var node_process = __require("process");
    function debug(logLevel, ...messages) {
      if (logLevel === "debug")
        console.log(...messages);
    }
    function warn(logLevel, warning) {
      if (logLevel === "debug" || logLevel === "warn") {
        if (typeof node_process.emitWarning === "function")
          node_process.emitWarning(warning);
        else
          console.warn(warning);
      }
    }
    exports.debug = debug;
    exports.warn = warn;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/merge.js
var require_merge = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/merge.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var MERGE_KEY = "<<";
    var merge = {
      identify: (value) => value === MERGE_KEY || typeof value === "symbol" && value.description === MERGE_KEY,
      default: "key",
      tag: "tag:yaml.org,2002:merge",
      test: /^<<$/,
      resolve: () => Object.assign(new Scalar.Scalar(Symbol(MERGE_KEY)), {
        addToJSMap: addMergeToJSMap
      }),
      stringify: () => MERGE_KEY
    };
    var isMergeKey = (ctx, key) => (merge.identify(key) || identity.isScalar(key) && (!key.type || key.type === Scalar.Scalar.PLAIN) && merge.identify(key.value)) && ctx?.doc.schema.tags.some((tag) => tag.tag === merge.tag && tag.default);
    function addMergeToJSMap(ctx, map, value) {
      const source = resolveAliasValue(ctx, value);
      if (identity.isSeq(source))
        for (const it of source.items)
          mergeValue(ctx, map, it);
      else if (Array.isArray(source))
        for (const it of source)
          mergeValue(ctx, map, it);
      else
        mergeValue(ctx, map, source);
    }
    function mergeValue(ctx, map, value) {
      const source = resolveAliasValue(ctx, value);
      if (!identity.isMap(source))
        throw new Error("Merge sources must be maps or map aliases");
      const srcMap = source.toJSON(null, ctx, Map);
      for (const [key, value2] of srcMap) {
        if (map instanceof Map) {
          if (!map.has(key))
            map.set(key, value2);
        } else if (map instanceof Set) {
          map.add(key);
        } else if (!Object.prototype.hasOwnProperty.call(map, key)) {
          Object.defineProperty(map, key, {
            value: value2,
            writable: true,
            enumerable: true,
            configurable: true
          });
        }
      }
      return map;
    }
    function resolveAliasValue(ctx, value) {
      return ctx && identity.isAlias(value) ? value.resolve(ctx.doc, ctx) : value;
    }
    exports.addMergeToJSMap = addMergeToJSMap;
    exports.isMergeKey = isMergeKey;
    exports.merge = merge;
  }
});

// node_modules/yaml/dist/nodes/addPairToJSMap.js
var require_addPairToJSMap = __commonJS({
  "node_modules/yaml/dist/nodes/addPairToJSMap.js"(exports) {
    "use strict";
    var log = require_log();
    var merge = require_merge();
    var stringify = require_stringify();
    var identity = require_identity();
    var toJS = require_toJS();
    function addPairToJSMap(ctx, map, { key, value }) {
      if (identity.isNode(key) && key.addToJSMap)
        key.addToJSMap(ctx, map, value);
      else if (merge.isMergeKey(ctx, key))
        merge.addMergeToJSMap(ctx, map, value);
      else {
        const jsKey = toJS.toJS(key, "", ctx);
        if (map instanceof Map) {
          map.set(jsKey, toJS.toJS(value, jsKey, ctx));
        } else if (map instanceof Set) {
          map.add(jsKey);
        } else {
          const stringKey = stringifyKey(key, jsKey, ctx);
          const jsValue = toJS.toJS(value, stringKey, ctx);
          if (stringKey in map)
            Object.defineProperty(map, stringKey, {
              value: jsValue,
              writable: true,
              enumerable: true,
              configurable: true
            });
          else
            map[stringKey] = jsValue;
        }
      }
      return map;
    }
    function stringifyKey(key, jsKey, ctx) {
      if (jsKey === null)
        return "";
      if (typeof jsKey !== "object")
        return String(jsKey);
      if (identity.isNode(key) && ctx?.doc) {
        const strCtx = stringify.createStringifyContext(ctx.doc, {});
        strCtx.anchors = /* @__PURE__ */ new Set();
        for (const node of ctx.anchors.keys())
          strCtx.anchors.add(node.anchor);
        strCtx.inFlow = true;
        strCtx.inStringifyKey = true;
        const strKey = key.toString(strCtx);
        if (!ctx.mapKeyWarned) {
          let jsonStr = JSON.stringify(strKey);
          if (jsonStr.length > 40)
            jsonStr = jsonStr.substring(0, 36) + '..."';
          log.warn(ctx.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${jsonStr}. Set mapAsMap: true to use object keys.`);
          ctx.mapKeyWarned = true;
        }
        return strKey;
      }
      return JSON.stringify(jsKey);
    }
    exports.addPairToJSMap = addPairToJSMap;
  }
});

// node_modules/yaml/dist/nodes/Pair.js
var require_Pair = __commonJS({
  "node_modules/yaml/dist/nodes/Pair.js"(exports) {
    "use strict";
    var createNode = require_createNode();
    var stringifyPair = require_stringifyPair();
    var addPairToJSMap = require_addPairToJSMap();
    var identity = require_identity();
    function createPair(key, value, ctx) {
      const k = createNode.createNode(key, void 0, ctx);
      const v = createNode.createNode(value, void 0, ctx);
      return new Pair(k, v);
    }
    var Pair = class _Pair {
      constructor(key, value = null) {
        Object.defineProperty(this, identity.NODE_TYPE, { value: identity.PAIR });
        this.key = key;
        this.value = value;
      }
      clone(schema) {
        let { key, value } = this;
        if (identity.isNode(key))
          key = key.clone(schema);
        if (identity.isNode(value))
          value = value.clone(schema);
        return new _Pair(key, value);
      }
      toJSON(_, ctx) {
        const pair = ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
        return addPairToJSMap.addPairToJSMap(ctx, pair, this);
      }
      toString(ctx, onComment, onChompKeep) {
        return ctx?.doc ? stringifyPair.stringifyPair(this, ctx, onComment, onChompKeep) : JSON.stringify(this);
      }
    };
    exports.Pair = Pair;
    exports.createPair = createPair;
  }
});

// node_modules/yaml/dist/stringify/stringifyCollection.js
var require_stringifyCollection = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyCollection.js"(exports) {
    "use strict";
    var identity = require_identity();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyCollection(collection, ctx, options) {
      const flow = ctx.inFlow ?? collection.flow;
      const stringify2 = flow ? stringifyFlowCollection : stringifyBlockCollection;
      return stringify2(collection, ctx, options);
    }
    function stringifyBlockCollection({ comment, items }, ctx, { blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment }) {
      const { indent, options: { commentString } } = ctx;
      const itemCtx = Object.assign({}, ctx, { indent: itemIndent, type: null });
      let chompKeep = false;
      const lines = [];
      for (let i = 0; i < items.length; ++i) {
        const item = items[i];
        let comment2 = null;
        if (identity.isNode(item)) {
          if (!chompKeep && item.spaceBefore)
            lines.push("");
          addCommentBefore(ctx, lines, item.commentBefore, chompKeep);
          if (item.comment)
            comment2 = item.comment;
        } else if (identity.isPair(item)) {
          const ik = identity.isNode(item.key) ? item.key : null;
          if (ik) {
            if (!chompKeep && ik.spaceBefore)
              lines.push("");
            addCommentBefore(ctx, lines, ik.commentBefore, chompKeep);
          }
        }
        chompKeep = false;
        let str2 = stringify.stringify(item, itemCtx, () => comment2 = null, () => chompKeep = true);
        if (comment2)
          str2 += stringifyComment.lineComment(str2, itemIndent, commentString(comment2));
        if (chompKeep && comment2)
          chompKeep = false;
        lines.push(blockItemPrefix + str2);
      }
      let str;
      if (lines.length === 0) {
        str = flowChars.start + flowChars.end;
      } else {
        str = lines[0];
        for (let i = 1; i < lines.length; ++i) {
          const line = lines[i];
          str += line ? `
${indent}${line}` : "\n";
        }
      }
      if (comment) {
        str += "\n" + stringifyComment.indentComment(commentString(comment), indent);
        if (onComment)
          onComment();
      } else if (chompKeep && onChompKeep)
        onChompKeep();
      return str;
    }
    function stringifyFlowCollection({ items }, ctx, { flowChars, itemIndent }) {
      const { indent, indentStep, flowCollectionPadding: fcPadding, options: { commentString } } = ctx;
      itemIndent += indentStep;
      const itemCtx = Object.assign({}, ctx, {
        indent: itemIndent,
        inFlow: true,
        type: null
      });
      let reqNewline = false;
      let linesAtValue = 0;
      const lines = [];
      for (let i = 0; i < items.length; ++i) {
        const item = items[i];
        let comment = null;
        if (identity.isNode(item)) {
          if (item.spaceBefore)
            lines.push("");
          addCommentBefore(ctx, lines, item.commentBefore, false);
          if (item.comment)
            comment = item.comment;
        } else if (identity.isPair(item)) {
          const ik = identity.isNode(item.key) ? item.key : null;
          if (ik) {
            if (ik.spaceBefore)
              lines.push("");
            addCommentBefore(ctx, lines, ik.commentBefore, false);
            if (ik.comment)
              reqNewline = true;
          }
          const iv = identity.isNode(item.value) ? item.value : null;
          if (iv) {
            if (iv.comment)
              comment = iv.comment;
            if (iv.commentBefore)
              reqNewline = true;
          } else if (item.value == null && ik?.comment) {
            comment = ik.comment;
          }
        }
        if (comment)
          reqNewline = true;
        let str = stringify.stringify(item, itemCtx, () => comment = null);
        reqNewline || (reqNewline = lines.length > linesAtValue || str.includes("\n"));
        if (i < items.length - 1) {
          str += ",";
        } else if (ctx.options.trailingComma) {
          if (ctx.options.lineWidth > 0) {
            reqNewline || (reqNewline = lines.reduce((sum, line) => sum + line.length + 2, 2) + (str.length + 2) > ctx.options.lineWidth);
          }
          if (reqNewline) {
            str += ",";
          }
        }
        if (comment)
          str += stringifyComment.lineComment(str, itemIndent, commentString(comment));
        lines.push(str);
        linesAtValue = lines.length;
      }
      const { start, end } = flowChars;
      if (lines.length === 0) {
        return start + end;
      } else {
        if (!reqNewline) {
          const len = lines.reduce((sum, line) => sum + line.length + 2, 2);
          reqNewline = ctx.options.lineWidth > 0 && len > ctx.options.lineWidth;
        }
        if (reqNewline) {
          let str = start;
          for (const line of lines)
            str += line ? `
${indentStep}${indent}${line}` : "\n";
          return `${str}
${indent}${end}`;
        } else {
          return `${start}${fcPadding}${lines.join(" ")}${fcPadding}${end}`;
        }
      }
    }
    function addCommentBefore({ indent, options: { commentString } }, lines, comment, chompKeep) {
      if (comment && chompKeep)
        comment = comment.replace(/^\n+/, "");
      if (comment) {
        const ic = stringifyComment.indentComment(commentString(comment), indent);
        lines.push(ic.trimStart());
      }
    }
    exports.stringifyCollection = stringifyCollection;
  }
});

// node_modules/yaml/dist/nodes/YAMLMap.js
var require_YAMLMap = __commonJS({
  "node_modules/yaml/dist/nodes/YAMLMap.js"(exports) {
    "use strict";
    var stringifyCollection = require_stringifyCollection();
    var addPairToJSMap = require_addPairToJSMap();
    var Collection = require_Collection();
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar = require_Scalar();
    function findPair(items, key) {
      const k = identity.isScalar(key) ? key.value : key;
      for (const it of items) {
        if (identity.isPair(it)) {
          if (it.key === key || it.key === k)
            return it;
          if (identity.isScalar(it.key) && it.key.value === k)
            return it;
        }
      }
      return void 0;
    }
    var YAMLMap = class extends Collection.Collection {
      static get tagName() {
        return "tag:yaml.org,2002:map";
      }
      constructor(schema) {
        super(identity.MAP, schema);
        this.items = [];
      }
      /**
       * A generic collection parsing method that can be extended
       * to other node classes that inherit from YAMLMap
       */
      static from(schema, obj, ctx) {
        const { keepUndefined, replacer } = ctx;
        const map = new this(schema);
        const add = (key, value) => {
          if (typeof replacer === "function")
            value = replacer.call(obj, key, value);
          else if (Array.isArray(replacer) && !replacer.includes(key))
            return;
          if (value !== void 0 || keepUndefined)
            map.items.push(Pair.createPair(key, value, ctx));
        };
        if (obj instanceof Map) {
          for (const [key, value] of obj)
            add(key, value);
        } else if (obj && typeof obj === "object") {
          for (const key of Object.keys(obj))
            add(key, obj[key]);
        }
        if (typeof schema.sortMapEntries === "function") {
          map.items.sort(schema.sortMapEntries);
        }
        return map;
      }
      /**
       * Adds a value to the collection.
       *
       * @param overwrite - If not set `true`, using a key that is already in the
       *   collection will throw. Otherwise, overwrites the previous value.
       */
      add(pair, overwrite) {
        let _pair;
        if (identity.isPair(pair))
          _pair = pair;
        else if (!pair || typeof pair !== "object" || !("key" in pair)) {
          _pair = new Pair.Pair(pair, pair?.value);
        } else
          _pair = new Pair.Pair(pair.key, pair.value);
        const prev = findPair(this.items, _pair.key);
        const sortEntries = this.schema?.sortMapEntries;
        if (prev) {
          if (!overwrite)
            throw new Error(`Key ${_pair.key} already set`);
          if (identity.isScalar(prev.value) && Scalar.isScalarValue(_pair.value))
            prev.value.value = _pair.value;
          else
            prev.value = _pair.value;
        } else if (sortEntries) {
          const i = this.items.findIndex((item) => sortEntries(_pair, item) < 0);
          if (i === -1)
            this.items.push(_pair);
          else
            this.items.splice(i, 0, _pair);
        } else {
          this.items.push(_pair);
        }
      }
      delete(key) {
        const it = findPair(this.items, key);
        if (!it)
          return false;
        const del = this.items.splice(this.items.indexOf(it), 1);
        return del.length > 0;
      }
      get(key, keepScalar) {
        const it = findPair(this.items, key);
        const node = it?.value;
        return (!keepScalar && identity.isScalar(node) ? node.value : node) ?? void 0;
      }
      has(key) {
        return !!findPair(this.items, key);
      }
      set(key, value) {
        this.add(new Pair.Pair(key, value), true);
      }
      /**
       * @param ctx - Conversion context, originally set in Document#toJS()
       * @param {Class} Type - If set, forces the returned collection type
       * @returns Instance of Type, Map, or Object
       */
      toJSON(_, ctx, Type) {
        const map = Type ? new Type() : ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
        if (ctx?.onCreate)
          ctx.onCreate(map);
        for (const item of this.items)
          addPairToJSMap.addPairToJSMap(ctx, map, item);
        return map;
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        for (const item of this.items) {
          if (!identity.isPair(item))
            throw new Error(`Map items must all be pairs; found ${JSON.stringify(item)} instead`);
        }
        if (!ctx.allNullValues && this.hasAllNullValues(false))
          ctx = Object.assign({}, ctx, { allNullValues: true });
        return stringifyCollection.stringifyCollection(this, ctx, {
          blockItemPrefix: "",
          flowChars: { start: "{", end: "}" },
          itemIndent: ctx.indent || "",
          onChompKeep,
          onComment
        });
      }
    };
    exports.YAMLMap = YAMLMap;
    exports.findPair = findPair;
  }
});

// node_modules/yaml/dist/schema/common/map.js
var require_map = __commonJS({
  "node_modules/yaml/dist/schema/common/map.js"(exports) {
    "use strict";
    var identity = require_identity();
    var YAMLMap = require_YAMLMap();
    var map = {
      collection: "map",
      default: true,
      nodeClass: YAMLMap.YAMLMap,
      tag: "tag:yaml.org,2002:map",
      resolve(map2, onError) {
        if (!identity.isMap(map2))
          onError("Expected a mapping for this tag");
        return map2;
      },
      createNode: (schema, obj, ctx) => YAMLMap.YAMLMap.from(schema, obj, ctx)
    };
    exports.map = map;
  }
});

// node_modules/yaml/dist/nodes/YAMLSeq.js
var require_YAMLSeq = __commonJS({
  "node_modules/yaml/dist/nodes/YAMLSeq.js"(exports) {
    "use strict";
    var createNode = require_createNode();
    var stringifyCollection = require_stringifyCollection();
    var Collection = require_Collection();
    var identity = require_identity();
    var Scalar = require_Scalar();
    var toJS = require_toJS();
    var YAMLSeq = class extends Collection.Collection {
      static get tagName() {
        return "tag:yaml.org,2002:seq";
      }
      constructor(schema) {
        super(identity.SEQ, schema);
        this.items = [];
      }
      add(value) {
        this.items.push(value);
      }
      /**
       * Removes a value from the collection.
       *
       * `key` must contain a representation of an integer for this to succeed.
       * It may be wrapped in a `Scalar`.
       *
       * @returns `true` if the item was found and removed.
       */
      delete(key) {
        const idx = asItemIndex(key);
        if (typeof idx !== "number")
          return false;
        const del = this.items.splice(idx, 1);
        return del.length > 0;
      }
      get(key, keepScalar) {
        const idx = asItemIndex(key);
        if (typeof idx !== "number")
          return void 0;
        const it = this.items[idx];
        return !keepScalar && identity.isScalar(it) ? it.value : it;
      }
      /**
       * Checks if the collection includes a value with the key `key`.
       *
       * `key` must contain a representation of an integer for this to succeed.
       * It may be wrapped in a `Scalar`.
       */
      has(key) {
        const idx = asItemIndex(key);
        return typeof idx === "number" && idx < this.items.length;
      }
      /**
       * Sets a value in this collection. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       *
       * If `key` does not contain a representation of an integer, this will throw.
       * It may be wrapped in a `Scalar`.
       */
      set(key, value) {
        const idx = asItemIndex(key);
        if (typeof idx !== "number")
          throw new Error(`Expected a valid index, not ${key}.`);
        const prev = this.items[idx];
        if (identity.isScalar(prev) && Scalar.isScalarValue(value))
          prev.value = value;
        else
          this.items[idx] = value;
      }
      toJSON(_, ctx) {
        const seq = [];
        if (ctx?.onCreate)
          ctx.onCreate(seq);
        let i = 0;
        for (const item of this.items)
          seq.push(toJS.toJS(item, String(i++), ctx));
        return seq;
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        return stringifyCollection.stringifyCollection(this, ctx, {
          blockItemPrefix: "- ",
          flowChars: { start: "[", end: "]" },
          itemIndent: (ctx.indent || "") + "  ",
          onChompKeep,
          onComment
        });
      }
      static from(schema, obj, ctx) {
        const { replacer } = ctx;
        const seq = new this(schema);
        if (obj && Symbol.iterator in Object(obj)) {
          let i = 0;
          for (let it of obj) {
            if (typeof replacer === "function") {
              const key = obj instanceof Set ? it : String(i++);
              it = replacer.call(obj, key, it);
            }
            seq.items.push(createNode.createNode(it, void 0, ctx));
          }
        }
        return seq;
      }
    };
    function asItemIndex(key) {
      let idx = identity.isScalar(key) ? key.value : key;
      if (idx && typeof idx === "string")
        idx = Number(idx);
      return typeof idx === "number" && Number.isInteger(idx) && idx >= 0 ? idx : null;
    }
    exports.YAMLSeq = YAMLSeq;
  }
});

// node_modules/yaml/dist/schema/common/seq.js
var require_seq = __commonJS({
  "node_modules/yaml/dist/schema/common/seq.js"(exports) {
    "use strict";
    var identity = require_identity();
    var YAMLSeq = require_YAMLSeq();
    var seq = {
      collection: "seq",
      default: true,
      nodeClass: YAMLSeq.YAMLSeq,
      tag: "tag:yaml.org,2002:seq",
      resolve(seq2, onError) {
        if (!identity.isSeq(seq2))
          onError("Expected a sequence for this tag");
        return seq2;
      },
      createNode: (schema, obj, ctx) => YAMLSeq.YAMLSeq.from(schema, obj, ctx)
    };
    exports.seq = seq;
  }
});

// node_modules/yaml/dist/schema/common/string.js
var require_string = __commonJS({
  "node_modules/yaml/dist/schema/common/string.js"(exports) {
    "use strict";
    var stringifyString = require_stringifyString();
    var string = {
      identify: (value) => typeof value === "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (str) => str,
      stringify(item, ctx, onComment, onChompKeep) {
        ctx = Object.assign({ actualString: true }, ctx);
        return stringifyString.stringifyString(item, ctx, onComment, onChompKeep);
      }
    };
    exports.string = string;
  }
});

// node_modules/yaml/dist/schema/common/null.js
var require_null = __commonJS({
  "node_modules/yaml/dist/schema/common/null.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var nullTag = {
      identify: (value) => value == null,
      createNode: () => new Scalar.Scalar(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^(?:~|[Nn]ull|NULL)?$/,
      resolve: () => new Scalar.Scalar(null),
      stringify: ({ source }, ctx) => typeof source === "string" && nullTag.test.test(source) ? source : ctx.options.nullStr
    };
    exports.nullTag = nullTag;
  }
});

// node_modules/yaml/dist/schema/core/bool.js
var require_bool = __commonJS({
  "node_modules/yaml/dist/schema/core/bool.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var boolTag = {
      identify: (value) => typeof value === "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
      resolve: (str) => new Scalar.Scalar(str[0] === "t" || str[0] === "T"),
      stringify({ source, value }, ctx) {
        if (source && boolTag.test.test(source)) {
          const sv = source[0] === "t" || source[0] === "T";
          if (value === sv)
            return source;
        }
        return value ? ctx.options.trueStr : ctx.options.falseStr;
      }
    };
    exports.boolTag = boolTag;
  }
});

// node_modules/yaml/dist/stringify/stringifyNumber.js
var require_stringifyNumber = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyNumber.js"(exports) {
    "use strict";
    function stringifyNumber({ format, minFractionDigits, tag, value }) {
      if (typeof value === "bigint")
        return String(value);
      const num = typeof value === "number" ? value : Number(value);
      if (!isFinite(num))
        return isNaN(num) ? ".nan" : num < 0 ? "-.inf" : ".inf";
      let n = Object.is(value, -0) ? "-0" : JSON.stringify(value);
      if (!format && minFractionDigits && (!tag || tag === "tag:yaml.org,2002:float") && /^-?\d/.test(n) && !n.includes("e")) {
        let i = n.indexOf(".");
        if (i < 0) {
          i = n.length;
          n += ".";
        }
        let d = minFractionDigits - (n.length - i - 1);
        while (d-- > 0)
          n += "0";
      }
      return n;
    }
    exports.stringifyNumber = stringifyNumber;
  }
});

// node_modules/yaml/dist/schema/core/float.js
var require_float = __commonJS({
  "node_modules/yaml/dist/schema/core/float.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var stringifyNumber = require_stringifyNumber();
    var floatNaN = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
      resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
      stringify: stringifyNumber.stringifyNumber
    };
    var floatExp = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "EXP",
      test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
      resolve: (str) => parseFloat(str),
      stringify(node) {
        const num = Number(node.value);
        return isFinite(num) ? num.toExponential() : stringifyNumber.stringifyNumber(node);
      }
    };
    var float = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
      resolve(str) {
        const node = new Scalar.Scalar(parseFloat(str));
        const dot = str.indexOf(".");
        if (dot !== -1 && str[str.length - 1] === "0")
          node.minFractionDigits = str.length - dot - 1;
        return node;
      },
      stringify: stringifyNumber.stringifyNumber
    };
    exports.float = float;
    exports.floatExp = floatExp;
    exports.floatNaN = floatNaN;
  }
});

// node_modules/yaml/dist/schema/core/int.js
var require_int = __commonJS({
  "node_modules/yaml/dist/schema/core/int.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
    var intResolve = (str, offset, radix, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str.substring(offset), radix);
    function intStringify(node, radix, prefix) {
      const { value } = node;
      if (intIdentify(value) && value >= 0)
        return prefix + value.toString(radix);
      return stringifyNumber.stringifyNumber(node);
    }
    var intOct = {
      identify: (value) => intIdentify(value) && value >= 0,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "OCT",
      test: /^0o[0-7]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 8, opt),
      stringify: (node) => intStringify(node, 8, "0o")
    };
    var int = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^[-+]?[0-9]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
      stringify: stringifyNumber.stringifyNumber
    };
    var intHex = {
      identify: (value) => intIdentify(value) && value >= 0,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "HEX",
      test: /^0x[0-9a-fA-F]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
      stringify: (node) => intStringify(node, 16, "0x")
    };
    exports.int = int;
    exports.intHex = intHex;
    exports.intOct = intOct;
  }
});

// node_modules/yaml/dist/schema/core/schema.js
var require_schema = __commonJS({
  "node_modules/yaml/dist/schema/core/schema.js"(exports) {
    "use strict";
    var map = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string = require_string();
    var bool = require_bool();
    var float = require_float();
    var int = require_int();
    var schema = [
      map.map,
      seq.seq,
      string.string,
      _null.nullTag,
      bool.boolTag,
      int.intOct,
      int.int,
      int.intHex,
      float.floatNaN,
      float.floatExp,
      float.float
    ];
    exports.schema = schema;
  }
});

// node_modules/yaml/dist/schema/json/schema.js
var require_schema2 = __commonJS({
  "node_modules/yaml/dist/schema/json/schema.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var map = require_map();
    var seq = require_seq();
    function intIdentify(value) {
      return typeof value === "bigint" || Number.isInteger(value);
    }
    var stringifyJSON = ({ value }) => JSON.stringify(value);
    var jsonScalars = [
      {
        identify: (value) => typeof value === "string",
        default: true,
        tag: "tag:yaml.org,2002:str",
        resolve: (str) => str,
        stringify: stringifyJSON
      },
      {
        identify: (value) => value == null,
        createNode: () => new Scalar.Scalar(null),
        default: true,
        tag: "tag:yaml.org,2002:null",
        test: /^null$/,
        resolve: () => null,
        stringify: stringifyJSON
      },
      {
        identify: (value) => typeof value === "boolean",
        default: true,
        tag: "tag:yaml.org,2002:bool",
        test: /^true$|^false$/,
        resolve: (str) => str === "true",
        stringify: stringifyJSON
      },
      {
        identify: intIdentify,
        default: true,
        tag: "tag:yaml.org,2002:int",
        test: /^-?(?:0|[1-9][0-9]*)$/,
        resolve: (str, _onError, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str, 10),
        stringify: ({ value }) => intIdentify(value) ? value.toString() : JSON.stringify(value)
      },
      {
        identify: (value) => typeof value === "number",
        default: true,
        tag: "tag:yaml.org,2002:float",
        test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
        resolve: (str) => parseFloat(str),
        stringify: stringifyJSON
      }
    ];
    var jsonError = {
      default: true,
      tag: "",
      test: /^/,
      resolve(str, onError) {
        onError(`Unresolved plain scalar ${JSON.stringify(str)}`);
        return str;
      }
    };
    var schema = [map.map, seq.seq].concat(jsonScalars, jsonError);
    exports.schema = schema;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/binary.js
var require_binary = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/binary.js"(exports) {
    "use strict";
    var node_buffer = __require("buffer");
    var Scalar = require_Scalar();
    var stringifyString = require_stringifyString();
    var binary = {
      identify: (value) => value instanceof Uint8Array,
      // Buffer inherits from Uint8Array
      default: false,
      tag: "tag:yaml.org,2002:binary",
      /**
       * Returns a Buffer in node and an Uint8Array in browsers
       *
       * To use the resulting buffer as an image, you'll want to do something like:
       *
       *   const blob = new Blob([buffer], { type: 'image/jpeg' })
       *   document.querySelector('#photo').src = URL.createObjectURL(blob)
       */
      resolve(src, onError) {
        if (typeof node_buffer.Buffer === "function") {
          return node_buffer.Buffer.from(src, "base64");
        } else if (typeof atob === "function") {
          const str = atob(src.replace(/[\n\r]/g, ""));
          const buffer = new Uint8Array(str.length);
          for (let i = 0; i < str.length; ++i)
            buffer[i] = str.charCodeAt(i);
          return buffer;
        } else {
          onError("This environment does not support reading binary tags; either Buffer or atob is required");
          return src;
        }
      },
      stringify({ comment, type, value }, ctx, onComment, onChompKeep) {
        if (!value)
          return "";
        const buf = value;
        let str;
        if (typeof node_buffer.Buffer === "function") {
          str = buf instanceof node_buffer.Buffer ? buf.toString("base64") : node_buffer.Buffer.from(buf.buffer).toString("base64");
        } else if (typeof btoa === "function") {
          let s = "";
          for (let i = 0; i < buf.length; ++i)
            s += String.fromCharCode(buf[i]);
          str = btoa(s);
        } else {
          throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
        }
        type ?? (type = Scalar.Scalar.BLOCK_LITERAL);
        if (type !== Scalar.Scalar.QUOTE_DOUBLE) {
          const lineWidth = Math.max(ctx.options.lineWidth - ctx.indent.length, ctx.options.minContentWidth);
          const n = Math.ceil(str.length / lineWidth);
          const lines = new Array(n);
          for (let i = 0, o = 0; i < n; ++i, o += lineWidth) {
            lines[i] = str.substr(o, lineWidth);
          }
          str = lines.join(type === Scalar.Scalar.BLOCK_LITERAL ? "\n" : " ");
        }
        return stringifyString.stringifyString({ comment, type, value: str }, ctx, onComment, onChompKeep);
      }
    };
    exports.binary = binary;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/pairs.js
var require_pairs = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/pairs.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar = require_Scalar();
    var YAMLSeq = require_YAMLSeq();
    function resolvePairs(seq, onError) {
      if (identity.isSeq(seq)) {
        for (let i = 0; i < seq.items.length; ++i) {
          let item = seq.items[i];
          if (identity.isPair(item))
            continue;
          else if (identity.isMap(item)) {
            if (item.items.length > 1)
              onError("Each pair must have its own sequence indicator");
            const pair = item.items[0] || new Pair.Pair(new Scalar.Scalar(null));
            if (item.commentBefore)
              pair.key.commentBefore = pair.key.commentBefore ? `${item.commentBefore}
${pair.key.commentBefore}` : item.commentBefore;
            if (item.comment) {
              const cn = pair.value ?? pair.key;
              cn.comment = cn.comment ? `${item.comment}
${cn.comment}` : item.comment;
            }
            item = pair;
          }
          seq.items[i] = identity.isPair(item) ? item : new Pair.Pair(item);
        }
      } else
        onError("Expected a sequence for this tag");
      return seq;
    }
    function createPairs(schema, iterable, ctx) {
      const { replacer } = ctx;
      const pairs2 = new YAMLSeq.YAMLSeq(schema);
      pairs2.tag = "tag:yaml.org,2002:pairs";
      let i = 0;
      if (iterable && Symbol.iterator in Object(iterable))
        for (let it of iterable) {
          if (typeof replacer === "function")
            it = replacer.call(iterable, String(i++), it);
          let key, value;
          if (Array.isArray(it)) {
            if (it.length === 2) {
              key = it[0];
              value = it[1];
            } else
              throw new TypeError(`Expected [key, value] tuple: ${it}`);
          } else if (it && it instanceof Object) {
            const keys = Object.keys(it);
            if (keys.length === 1) {
              key = keys[0];
              value = it[key];
            } else {
              throw new TypeError(`Expected tuple with one key, not ${keys.length} keys`);
            }
          } else {
            key = it;
          }
          pairs2.items.push(Pair.createPair(key, value, ctx));
        }
      return pairs2;
    }
    var pairs = {
      collection: "seq",
      default: false,
      tag: "tag:yaml.org,2002:pairs",
      resolve: resolvePairs,
      createNode: createPairs
    };
    exports.createPairs = createPairs;
    exports.pairs = pairs;
    exports.resolvePairs = resolvePairs;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/omap.js
var require_omap = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/omap.js"(exports) {
    "use strict";
    var identity = require_identity();
    var toJS = require_toJS();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var pairs = require_pairs();
    var YAMLOMap = class _YAMLOMap extends YAMLSeq.YAMLSeq {
      constructor() {
        super();
        this.add = YAMLMap.YAMLMap.prototype.add.bind(this);
        this.delete = YAMLMap.YAMLMap.prototype.delete.bind(this);
        this.get = YAMLMap.YAMLMap.prototype.get.bind(this);
        this.has = YAMLMap.YAMLMap.prototype.has.bind(this);
        this.set = YAMLMap.YAMLMap.prototype.set.bind(this);
        this.tag = _YAMLOMap.tag;
      }
      /**
       * If `ctx` is given, the return type is actually `Map<unknown, unknown>`,
       * but TypeScript won't allow widening the signature of a child method.
       */
      toJSON(_, ctx) {
        if (!ctx)
          return super.toJSON(_);
        const map = /* @__PURE__ */ new Map();
        if (ctx?.onCreate)
          ctx.onCreate(map);
        for (const pair of this.items) {
          let key, value;
          if (identity.isPair(pair)) {
            key = toJS.toJS(pair.key, "", ctx);
            value = toJS.toJS(pair.value, key, ctx);
          } else {
            key = toJS.toJS(pair, "", ctx);
          }
          if (map.has(key))
            throw new Error("Ordered maps must not include duplicate keys");
          map.set(key, value);
        }
        return map;
      }
      static from(schema, iterable, ctx) {
        const pairs$1 = pairs.createPairs(schema, iterable, ctx);
        const omap2 = new this();
        omap2.items = pairs$1.items;
        return omap2;
      }
    };
    YAMLOMap.tag = "tag:yaml.org,2002:omap";
    var omap = {
      collection: "seq",
      identify: (value) => value instanceof Map,
      nodeClass: YAMLOMap,
      default: false,
      tag: "tag:yaml.org,2002:omap",
      resolve(seq, onError) {
        const pairs$1 = pairs.resolvePairs(seq, onError);
        const seenKeys = [];
        for (const { key } of pairs$1.items) {
          if (identity.isScalar(key)) {
            if (seenKeys.includes(key.value)) {
              onError(`Ordered maps must not include duplicate keys: ${key.value}`);
            } else {
              seenKeys.push(key.value);
            }
          }
        }
        return Object.assign(new YAMLOMap(), pairs$1);
      },
      createNode: (schema, iterable, ctx) => YAMLOMap.from(schema, iterable, ctx)
    };
    exports.YAMLOMap = YAMLOMap;
    exports.omap = omap;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/bool.js
var require_bool2 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/bool.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    function boolStringify({ value, source }, ctx) {
      const boolObj = value ? trueTag : falseTag;
      if (source && boolObj.test.test(source))
        return source;
      return value ? ctx.options.trueStr : ctx.options.falseStr;
    }
    var trueTag = {
      identify: (value) => value === true,
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
      resolve: () => new Scalar.Scalar(true),
      stringify: boolStringify
    };
    var falseTag = {
      identify: (value) => value === false,
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
      resolve: () => new Scalar.Scalar(false),
      stringify: boolStringify
    };
    exports.falseTag = falseTag;
    exports.trueTag = trueTag;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/float.js
var require_float2 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/float.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var stringifyNumber = require_stringifyNumber();
    var floatNaN = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
      resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
      stringify: stringifyNumber.stringifyNumber
    };
    var floatExp = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "EXP",
      test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
      resolve: (str) => parseFloat(str.replace(/_/g, "")),
      stringify(node) {
        const num = Number(node.value);
        return isFinite(num) ? num.toExponential() : stringifyNumber.stringifyNumber(node);
      }
    };
    var float = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
      resolve(str) {
        const node = new Scalar.Scalar(parseFloat(str.replace(/_/g, "")));
        const dot = str.indexOf(".");
        if (dot !== -1) {
          const f = str.substring(dot + 1).replace(/_/g, "");
          if (f[f.length - 1] === "0")
            node.minFractionDigits = f.length;
        }
        return node;
      },
      stringify: stringifyNumber.stringifyNumber
    };
    exports.float = float;
    exports.floatExp = floatExp;
    exports.floatNaN = floatNaN;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/int.js
var require_int2 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/int.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
    function intResolve(str, offset, radix, { intAsBigInt }) {
      const sign = str[0];
      if (sign === "-" || sign === "+")
        offset += 1;
      str = str.substring(offset).replace(/_/g, "");
      if (intAsBigInt) {
        switch (radix) {
          case 2:
            str = `0b${str}`;
            break;
          case 8:
            str = `0o${str}`;
            break;
          case 16:
            str = `0x${str}`;
            break;
        }
        const n2 = BigInt(str);
        return sign === "-" ? BigInt(-1) * n2 : n2;
      }
      const n = parseInt(str, radix);
      return sign === "-" ? -1 * n : n;
    }
    function intStringify(node, radix, prefix) {
      const { value } = node;
      if (intIdentify(value)) {
        const str = value.toString(radix);
        return value < 0 ? "-" + prefix + str.substr(1) : prefix + str;
      }
      return stringifyNumber.stringifyNumber(node);
    }
    var intBin = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "BIN",
      test: /^[-+]?0b[0-1_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 2, opt),
      stringify: (node) => intStringify(node, 2, "0b")
    };
    var intOct = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "OCT",
      test: /^[-+]?0[0-7_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 1, 8, opt),
      stringify: (node) => intStringify(node, 8, "0")
    };
    var int = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^[-+]?[0-9][0-9_]*$/,
      resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
      stringify: stringifyNumber.stringifyNumber
    };
    var intHex = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "HEX",
      test: /^[-+]?0x[0-9a-fA-F_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
      stringify: (node) => intStringify(node, 16, "0x")
    };
    exports.int = int;
    exports.intBin = intBin;
    exports.intHex = intHex;
    exports.intOct = intOct;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/set.js
var require_set = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/set.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var YAMLSet = class _YAMLSet extends YAMLMap.YAMLMap {
      constructor(schema) {
        super(schema);
        this.tag = _YAMLSet.tag;
      }
      add(key) {
        let pair;
        if (identity.isPair(key))
          pair = key;
        else if (key && typeof key === "object" && "key" in key && "value" in key && key.value === null)
          pair = new Pair.Pair(key.key, null);
        else
          pair = new Pair.Pair(key, null);
        const prev = YAMLMap.findPair(this.items, pair.key);
        if (!prev)
          this.items.push(pair);
      }
      /**
       * If `keepPair` is `true`, returns the Pair matching `key`.
       * Otherwise, returns the value of that Pair's key.
       */
      get(key, keepPair) {
        const pair = YAMLMap.findPair(this.items, key);
        return !keepPair && identity.isPair(pair) ? identity.isScalar(pair.key) ? pair.key.value : pair.key : pair;
      }
      set(key, value) {
        if (typeof value !== "boolean")
          throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof value}`);
        const prev = YAMLMap.findPair(this.items, key);
        if (prev && !value) {
          this.items.splice(this.items.indexOf(prev), 1);
        } else if (!prev && value) {
          this.items.push(new Pair.Pair(key));
        }
      }
      toJSON(_, ctx) {
        return super.toJSON(_, ctx, Set);
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        if (this.hasAllNullValues(true))
          return super.toString(Object.assign({}, ctx, { allNullValues: true }), onComment, onChompKeep);
        else
          throw new Error("Set items must all have null values");
      }
      static from(schema, iterable, ctx) {
        const { replacer } = ctx;
        const set2 = new this(schema);
        if (iterable && Symbol.iterator in Object(iterable))
          for (let value of iterable) {
            if (typeof replacer === "function")
              value = replacer.call(iterable, value, value);
            set2.items.push(Pair.createPair(value, null, ctx));
          }
        return set2;
      }
    };
    YAMLSet.tag = "tag:yaml.org,2002:set";
    var set = {
      collection: "map",
      identify: (value) => value instanceof Set,
      nodeClass: YAMLSet,
      default: false,
      tag: "tag:yaml.org,2002:set",
      createNode: (schema, iterable, ctx) => YAMLSet.from(schema, iterable, ctx),
      resolve(map, onError) {
        if (identity.isMap(map)) {
          if (map.hasAllNullValues(true))
            return Object.assign(new YAMLSet(), map);
          else
            onError("Set items must all have null values");
        } else
          onError("Expected a mapping for this tag");
        return map;
      }
    };
    exports.YAMLSet = YAMLSet;
    exports.set = set;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/timestamp.js
var require_timestamp = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/timestamp.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    function parseSexagesimal(str, asBigInt) {
      const sign = str[0];
      const parts = sign === "-" || sign === "+" ? str.substring(1) : str;
      const num = (n) => asBigInt ? BigInt(n) : Number(n);
      const res = parts.replace(/_/g, "").split(":").reduce((res2, p) => res2 * num(60) + num(p), num(0));
      return sign === "-" ? num(-1) * res : res;
    }
    function stringifySexagesimal(node) {
      let { value } = node;
      let num = (n) => n;
      if (typeof value === "bigint")
        num = (n) => BigInt(n);
      else if (isNaN(value) || !isFinite(value))
        return stringifyNumber.stringifyNumber(node);
      let sign = "";
      if (value < 0) {
        sign = "-";
        value *= num(-1);
      }
      const _60 = num(60);
      const parts = [value % _60];
      if (value < 60) {
        parts.unshift(0);
      } else {
        value = (value - parts[0]) / _60;
        parts.unshift(value % _60);
        if (value >= 60) {
          value = (value - parts[0]) / _60;
          parts.unshift(value);
        }
      }
      return sign + parts.map((n) => String(n).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
    }
    var intTime = {
      identify: (value) => typeof value === "bigint" || Number.isInteger(value),
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "TIME",
      test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
      resolve: (str, _onError, { intAsBigInt }) => parseSexagesimal(str, intAsBigInt),
      stringify: stringifySexagesimal
    };
    var floatTime = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "TIME",
      test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
      resolve: (str) => parseSexagesimal(str, false),
      stringify: stringifySexagesimal
    };
    var timestamp = {
      identify: (value) => value instanceof Date,
      default: true,
      tag: "tag:yaml.org,2002:timestamp",
      // If the time zone is omitted, the timestamp is assumed to be specified in UTC. The time part
      // may be omitted altogether, resulting in a date format. In such a case, the time part is
      // assumed to be 00:00:00Z (start of day, UTC).
      test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
      resolve(str) {
        const match = str.match(timestamp.test);
        if (!match)
          throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
        const [, year, month, day, hour, minute, second] = match.map(Number);
        const millisec = match[7] ? Number((match[7] + "00").substr(1, 3)) : 0;
        let date = Date.UTC(year, month - 1, day, hour || 0, minute || 0, second || 0, millisec);
        const tz = match[8];
        if (tz && tz !== "Z") {
          let d = parseSexagesimal(tz, false);
          if (Math.abs(d) < 30)
            d *= 60;
          date -= 6e4 * d;
        }
        return new Date(date);
      },
      stringify: ({ value }) => value?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
    };
    exports.floatTime = floatTime;
    exports.intTime = intTime;
    exports.timestamp = timestamp;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/schema.js
var require_schema3 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/schema.js"(exports) {
    "use strict";
    var map = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string = require_string();
    var binary = require_binary();
    var bool = require_bool2();
    var float = require_float2();
    var int = require_int2();
    var merge = require_merge();
    var omap = require_omap();
    var pairs = require_pairs();
    var set = require_set();
    var timestamp = require_timestamp();
    var schema = [
      map.map,
      seq.seq,
      string.string,
      _null.nullTag,
      bool.trueTag,
      bool.falseTag,
      int.intBin,
      int.intOct,
      int.int,
      int.intHex,
      float.floatNaN,
      float.floatExp,
      float.float,
      binary.binary,
      merge.merge,
      omap.omap,
      pairs.pairs,
      set.set,
      timestamp.intTime,
      timestamp.floatTime,
      timestamp.timestamp
    ];
    exports.schema = schema;
  }
});

// node_modules/yaml/dist/schema/tags.js
var require_tags = __commonJS({
  "node_modules/yaml/dist/schema/tags.js"(exports) {
    "use strict";
    var map = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string = require_string();
    var bool = require_bool();
    var float = require_float();
    var int = require_int();
    var schema = require_schema();
    var schema$1 = require_schema2();
    var binary = require_binary();
    var merge = require_merge();
    var omap = require_omap();
    var pairs = require_pairs();
    var schema$2 = require_schema3();
    var set = require_set();
    var timestamp = require_timestamp();
    var schemas = /* @__PURE__ */ new Map([
      ["core", schema.schema],
      ["failsafe", [map.map, seq.seq, string.string]],
      ["json", schema$1.schema],
      ["yaml11", schema$2.schema],
      ["yaml-1.1", schema$2.schema]
    ]);
    var tagsByName = {
      binary: binary.binary,
      bool: bool.boolTag,
      float: float.float,
      floatExp: float.floatExp,
      floatNaN: float.floatNaN,
      floatTime: timestamp.floatTime,
      int: int.int,
      intHex: int.intHex,
      intOct: int.intOct,
      intTime: timestamp.intTime,
      map: map.map,
      merge: merge.merge,
      null: _null.nullTag,
      omap: omap.omap,
      pairs: pairs.pairs,
      seq: seq.seq,
      set: set.set,
      timestamp: timestamp.timestamp
    };
    var coreKnownTags = {
      "tag:yaml.org,2002:binary": binary.binary,
      "tag:yaml.org,2002:merge": merge.merge,
      "tag:yaml.org,2002:omap": omap.omap,
      "tag:yaml.org,2002:pairs": pairs.pairs,
      "tag:yaml.org,2002:set": set.set,
      "tag:yaml.org,2002:timestamp": timestamp.timestamp
    };
    function getTags(customTags, schemaName, addMergeTag) {
      const schemaTags = schemas.get(schemaName);
      if (schemaTags && !customTags) {
        return addMergeTag && !schemaTags.includes(merge.merge) ? schemaTags.concat(merge.merge) : schemaTags.slice();
      }
      let tags = schemaTags;
      if (!tags) {
        if (Array.isArray(customTags))
          tags = [];
        else {
          const keys = Array.from(schemas.keys()).filter((key) => key !== "yaml11").map((key) => JSON.stringify(key)).join(", ");
          throw new Error(`Unknown schema "${schemaName}"; use one of ${keys} or define customTags array`);
        }
      }
      if (Array.isArray(customTags)) {
        for (const tag of customTags)
          tags = tags.concat(tag);
      } else if (typeof customTags === "function") {
        tags = customTags(tags.slice());
      }
      if (addMergeTag)
        tags = tags.concat(merge.merge);
      return tags.reduce((tags2, tag) => {
        const tagObj = typeof tag === "string" ? tagsByName[tag] : tag;
        if (!tagObj) {
          const tagName = JSON.stringify(tag);
          const keys = Object.keys(tagsByName).map((key) => JSON.stringify(key)).join(", ");
          throw new Error(`Unknown custom tag ${tagName}; use one of ${keys}`);
        }
        if (!tags2.includes(tagObj))
          tags2.push(tagObj);
        return tags2;
      }, []);
    }
    exports.coreKnownTags = coreKnownTags;
    exports.getTags = getTags;
  }
});

// node_modules/yaml/dist/schema/Schema.js
var require_Schema = __commonJS({
  "node_modules/yaml/dist/schema/Schema.js"(exports) {
    "use strict";
    var identity = require_identity();
    var map = require_map();
    var seq = require_seq();
    var string = require_string();
    var tags = require_tags();
    var sortMapEntriesByKey = (a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
    var Schema = class _Schema {
      constructor({ compat, customTags, merge, resolveKnownTags, schema, sortMapEntries, toStringDefaults }) {
        this.compat = Array.isArray(compat) ? tags.getTags(compat, "compat") : compat ? tags.getTags(null, compat) : null;
        this.name = typeof schema === "string" && schema || "core";
        this.knownTags = resolveKnownTags ? tags.coreKnownTags : {};
        this.tags = tags.getTags(customTags, this.name, merge);
        this.toStringOptions = toStringDefaults ?? null;
        Object.defineProperty(this, identity.MAP, { value: map.map });
        Object.defineProperty(this, identity.SCALAR, { value: string.string });
        Object.defineProperty(this, identity.SEQ, { value: seq.seq });
        this.sortMapEntries = typeof sortMapEntries === "function" ? sortMapEntries : sortMapEntries === true ? sortMapEntriesByKey : null;
      }
      clone() {
        const copy = Object.create(_Schema.prototype, Object.getOwnPropertyDescriptors(this));
        copy.tags = this.tags.slice();
        return copy;
      }
    };
    exports.Schema = Schema;
  }
});

// node_modules/yaml/dist/stringify/stringifyDocument.js
var require_stringifyDocument = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyDocument.js"(exports) {
    "use strict";
    var identity = require_identity();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyDocument(doc, options) {
      const lines = [];
      let hasDirectives = options.directives === true;
      if (options.directives !== false && doc.directives) {
        const dir = doc.directives.toString(doc);
        if (dir) {
          lines.push(dir);
          hasDirectives = true;
        } else if (doc.directives.docStart)
          hasDirectives = true;
      }
      if (hasDirectives)
        lines.push("---");
      const ctx = stringify.createStringifyContext(doc, options);
      const { commentString } = ctx.options;
      if (doc.commentBefore) {
        if (lines.length !== 1)
          lines.unshift("");
        const cs = commentString(doc.commentBefore);
        lines.unshift(stringifyComment.indentComment(cs, ""));
      }
      let chompKeep = false;
      let contentComment = null;
      if (doc.contents) {
        if (identity.isNode(doc.contents)) {
          if (doc.contents.spaceBefore && hasDirectives)
            lines.push("");
          if (doc.contents.commentBefore) {
            const cs = commentString(doc.contents.commentBefore);
            lines.push(stringifyComment.indentComment(cs, ""));
          }
          ctx.forceBlockIndent = !!doc.comment;
          contentComment = doc.contents.comment;
        }
        const onChompKeep = contentComment ? void 0 : () => chompKeep = true;
        let body = stringify.stringify(doc.contents, ctx, () => contentComment = null, onChompKeep);
        if (contentComment)
          body += stringifyComment.lineComment(body, "", commentString(contentComment));
        if ((body[0] === "|" || body[0] === ">") && lines[lines.length - 1] === "---") {
          lines[lines.length - 1] = `--- ${body}`;
        } else
          lines.push(body);
      } else {
        lines.push(stringify.stringify(doc.contents, ctx));
      }
      if (doc.directives?.docEnd) {
        if (doc.comment) {
          const cs = commentString(doc.comment);
          if (cs.includes("\n")) {
            lines.push("...");
            lines.push(stringifyComment.indentComment(cs, ""));
          } else {
            lines.push(`... ${cs}`);
          }
        } else {
          lines.push("...");
        }
      } else {
        let dc = doc.comment;
        if (dc && chompKeep)
          dc = dc.replace(/^\n+/, "");
        if (dc) {
          if ((!chompKeep || contentComment) && lines[lines.length - 1] !== "")
            lines.push("");
          lines.push(stringifyComment.indentComment(commentString(dc), ""));
        }
      }
      return lines.join("\n") + "\n";
    }
    exports.stringifyDocument = stringifyDocument;
  }
});

// node_modules/yaml/dist/doc/Document.js
var require_Document = __commonJS({
  "node_modules/yaml/dist/doc/Document.js"(exports) {
    "use strict";
    var Alias = require_Alias();
    var Collection = require_Collection();
    var identity = require_identity();
    var Pair = require_Pair();
    var toJS = require_toJS();
    var Schema = require_Schema();
    var stringifyDocument = require_stringifyDocument();
    var anchors = require_anchors();
    var applyReviver = require_applyReviver();
    var createNode = require_createNode();
    var directives = require_directives();
    var Document = class _Document {
      constructor(value, replacer, options) {
        this.commentBefore = null;
        this.comment = null;
        this.errors = [];
        this.warnings = [];
        Object.defineProperty(this, identity.NODE_TYPE, { value: identity.DOC });
        let _replacer = null;
        if (typeof replacer === "function" || Array.isArray(replacer)) {
          _replacer = replacer;
        } else if (options === void 0 && replacer) {
          options = replacer;
          replacer = void 0;
        }
        const opt = Object.assign({
          intAsBigInt: false,
          keepSourceTokens: false,
          logLevel: "warn",
          prettyErrors: true,
          strict: true,
          stringKeys: false,
          uniqueKeys: true,
          version: "1.2"
        }, options);
        this.options = opt;
        let { version } = opt;
        if (options?._directives) {
          this.directives = options._directives.atDocument();
          if (this.directives.yaml.explicit)
            version = this.directives.yaml.version;
        } else
          this.directives = new directives.Directives({ version });
        this.setSchema(version, options);
        this.contents = value === void 0 ? null : this.createNode(value, _replacer, options);
      }
      /**
       * Create a deep copy of this Document and its contents.
       *
       * Custom Node values that inherit from `Object` still refer to their original instances.
       */
      clone() {
        const copy = Object.create(_Document.prototype, {
          [identity.NODE_TYPE]: { value: identity.DOC }
        });
        copy.commentBefore = this.commentBefore;
        copy.comment = this.comment;
        copy.errors = this.errors.slice();
        copy.warnings = this.warnings.slice();
        copy.options = Object.assign({}, this.options);
        if (this.directives)
          copy.directives = this.directives.clone();
        copy.schema = this.schema.clone();
        copy.contents = identity.isNode(this.contents) ? this.contents.clone(copy.schema) : this.contents;
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      /** Adds a value to the document. */
      add(value) {
        if (assertCollection(this.contents))
          this.contents.add(value);
      }
      /** Adds a value to the document. */
      addIn(path, value) {
        if (assertCollection(this.contents))
          this.contents.addIn(path, value);
      }
      /**
       * Create a new `Alias` node, ensuring that the target `node` has the required anchor.
       *
       * If `node` already has an anchor, `name` is ignored.
       * Otherwise, the `node.anchor` value will be set to `name`,
       * or if an anchor with that name is already present in the document,
       * `name` will be used as a prefix for a new unique anchor.
       * If `name` is undefined, the generated anchor will use 'a' as a prefix.
       */
      createAlias(node, name) {
        if (!node.anchor) {
          const prev = anchors.anchorNames(this);
          node.anchor = // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
          !name || prev.has(name) ? anchors.findNewAnchor(name || "a", prev) : name;
        }
        return new Alias.Alias(node.anchor);
      }
      createNode(value, replacer, options) {
        let _replacer = void 0;
        if (typeof replacer === "function") {
          value = replacer.call({ "": value }, "", value);
          _replacer = replacer;
        } else if (Array.isArray(replacer)) {
          const keyToStr = (v) => typeof v === "number" || v instanceof String || v instanceof Number;
          const asStr = replacer.filter(keyToStr).map(String);
          if (asStr.length > 0)
            replacer = replacer.concat(asStr);
          _replacer = replacer;
        } else if (options === void 0 && replacer) {
          options = replacer;
          replacer = void 0;
        }
        const { aliasDuplicateObjects, anchorPrefix, flow, keepUndefined, onTagObj, tag } = options ?? {};
        const { onAnchor, setAnchors, sourceObjects } = anchors.createNodeAnchors(
          this,
          // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
          anchorPrefix || "a"
        );
        const ctx = {
          aliasDuplicateObjects: aliasDuplicateObjects ?? true,
          keepUndefined: keepUndefined ?? false,
          onAnchor,
          onTagObj,
          replacer: _replacer,
          schema: this.schema,
          sourceObjects
        };
        const node = createNode.createNode(value, tag, ctx);
        if (flow && identity.isCollection(node))
          node.flow = true;
        setAnchors();
        return node;
      }
      /**
       * Convert a key and a value into a `Pair` using the current schema,
       * recursively wrapping all values as `Scalar` or `Collection` nodes.
       */
      createPair(key, value, options = {}) {
        const k = this.createNode(key, null, options);
        const v = this.createNode(value, null, options);
        return new Pair.Pair(k, v);
      }
      /**
       * Removes a value from the document.
       * @returns `true` if the item was found and removed.
       */
      delete(key) {
        return assertCollection(this.contents) ? this.contents.delete(key) : false;
      }
      /**
       * Removes a value from the document.
       * @returns `true` if the item was found and removed.
       */
      deleteIn(path) {
        if (Collection.isEmptyPath(path)) {
          if (this.contents == null)
            return false;
          this.contents = null;
          return true;
        }
        return assertCollection(this.contents) ? this.contents.deleteIn(path) : false;
      }
      /**
       * Returns item at `key`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      get(key, keepScalar) {
        return identity.isCollection(this.contents) ? this.contents.get(key, keepScalar) : void 0;
      }
      /**
       * Returns item at `path`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      getIn(path, keepScalar) {
        if (Collection.isEmptyPath(path))
          return !keepScalar && identity.isScalar(this.contents) ? this.contents.value : this.contents;
        return identity.isCollection(this.contents) ? this.contents.getIn(path, keepScalar) : void 0;
      }
      /**
       * Checks if the document includes a value with the key `key`.
       */
      has(key) {
        return identity.isCollection(this.contents) ? this.contents.has(key) : false;
      }
      /**
       * Checks if the document includes a value at `path`.
       */
      hasIn(path) {
        if (Collection.isEmptyPath(path))
          return this.contents !== void 0;
        return identity.isCollection(this.contents) ? this.contents.hasIn(path) : false;
      }
      /**
       * Sets a value in this document. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      set(key, value) {
        if (this.contents == null) {
          this.contents = Collection.collectionFromPath(this.schema, [key], value);
        } else if (assertCollection(this.contents)) {
          this.contents.set(key, value);
        }
      }
      /**
       * Sets a value in this document. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      setIn(path, value) {
        if (Collection.isEmptyPath(path)) {
          this.contents = value;
        } else if (this.contents == null) {
          this.contents = Collection.collectionFromPath(this.schema, Array.from(path), value);
        } else if (assertCollection(this.contents)) {
          this.contents.setIn(path, value);
        }
      }
      /**
       * Change the YAML version and schema used by the document.
       * A `null` version disables support for directives, explicit tags, anchors, and aliases.
       * It also requires the `schema` option to be given as a `Schema` instance value.
       *
       * Overrides all previously set schema options.
       */
      setSchema(version, options = {}) {
        if (typeof version === "number")
          version = String(version);
        let opt;
        switch (version) {
          case "1.1":
            if (this.directives)
              this.directives.yaml.version = "1.1";
            else
              this.directives = new directives.Directives({ version: "1.1" });
            opt = { resolveKnownTags: false, schema: "yaml-1.1" };
            break;
          case "1.2":
          case "next":
            if (this.directives)
              this.directives.yaml.version = version;
            else
              this.directives = new directives.Directives({ version });
            opt = { resolveKnownTags: true, schema: "core" };
            break;
          case null:
            if (this.directives)
              delete this.directives;
            opt = null;
            break;
          default: {
            const sv = JSON.stringify(version);
            throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${sv}`);
          }
        }
        if (options.schema instanceof Object)
          this.schema = options.schema;
        else if (opt)
          this.schema = new Schema.Schema(Object.assign(opt, options));
        else
          throw new Error(`With a null YAML version, the { schema: Schema } option is required`);
      }
      // json & jsonArg are only used from toJSON()
      toJS({ json, jsonArg, mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
        const ctx = {
          anchors: /* @__PURE__ */ new Map(),
          doc: this,
          keep: !json,
          mapAsMap: mapAsMap === true,
          mapKeyWarned: false,
          maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
        };
        const res = toJS.toJS(this.contents, jsonArg ?? "", ctx);
        if (typeof onAnchor === "function")
          for (const { count, res: res2 } of ctx.anchors.values())
            onAnchor(res2, count);
        return typeof reviver === "function" ? applyReviver.applyReviver(reviver, { "": res }, "", res) : res;
      }
      /**
       * A JSON representation of the document `contents`.
       *
       * @param jsonArg Used by `JSON.stringify` to indicate the array index or
       *   property name.
       */
      toJSON(jsonArg, onAnchor) {
        return this.toJS({ json: true, jsonArg, mapAsMap: false, onAnchor });
      }
      /** A YAML representation of the document. */
      toString(options = {}) {
        if (this.errors.length > 0)
          throw new Error("Document with errors cannot be stringified");
        if ("indent" in options && (!Number.isInteger(options.indent) || Number(options.indent) <= 0)) {
          const s = JSON.stringify(options.indent);
          throw new Error(`"indent" option must be a positive integer, not ${s}`);
        }
        return stringifyDocument.stringifyDocument(this, options);
      }
    };
    function assertCollection(contents) {
      if (identity.isCollection(contents))
        return true;
      throw new Error("Expected a YAML collection as document contents");
    }
    exports.Document = Document;
  }
});

// node_modules/yaml/dist/errors.js
var require_errors = __commonJS({
  "node_modules/yaml/dist/errors.js"(exports) {
    "use strict";
    var YAMLError = class extends Error {
      constructor(name, pos, code, message) {
        super();
        this.name = name;
        this.code = code;
        this.message = message;
        this.pos = pos;
      }
    };
    var YAMLParseError = class extends YAMLError {
      constructor(pos, code, message) {
        super("YAMLParseError", pos, code, message);
      }
    };
    var YAMLWarning = class extends YAMLError {
      constructor(pos, code, message) {
        super("YAMLWarning", pos, code, message);
      }
    };
    var prettifyError = (src, lc) => (error) => {
      if (error.pos[0] === -1)
        return;
      error.linePos = error.pos.map((pos) => lc.linePos(pos));
      const { line, col } = error.linePos[0];
      error.message += ` at line ${line}, column ${col}`;
      let ci = col - 1;
      let lineStr = src.substring(lc.lineStarts[line - 1], lc.lineStarts[line]).replace(/[\n\r]+$/, "");
      if (ci >= 60 && lineStr.length > 80) {
        const trimStart = Math.min(ci - 39, lineStr.length - 79);
        lineStr = "\u2026" + lineStr.substring(trimStart);
        ci -= trimStart - 1;
      }
      if (lineStr.length > 80)
        lineStr = lineStr.substring(0, 79) + "\u2026";
      if (line > 1 && /^ *$/.test(lineStr.substring(0, ci))) {
        let prev = src.substring(lc.lineStarts[line - 2], lc.lineStarts[line - 1]);
        if (prev.length > 80)
          prev = prev.substring(0, 79) + "\u2026\n";
        lineStr = prev + lineStr;
      }
      if (/[^ ]/.test(lineStr)) {
        let count = 1;
        const end = error.linePos[1];
        if (end?.line === line && end.col > col) {
          count = Math.max(1, Math.min(end.col - col, 80 - ci));
        }
        const pointer = " ".repeat(ci) + "^".repeat(count);
        error.message += `:

${lineStr}
${pointer}
`;
      }
    };
    exports.YAMLError = YAMLError;
    exports.YAMLParseError = YAMLParseError;
    exports.YAMLWarning = YAMLWarning;
    exports.prettifyError = prettifyError;
  }
});

// node_modules/yaml/dist/compose/resolve-props.js
var require_resolve_props = __commonJS({
  "node_modules/yaml/dist/compose/resolve-props.js"(exports) {
    "use strict";
    function resolveProps(tokens, { flow, indicator, next, offset, onError, parentIndent, startOnNewline }) {
      let spaceBefore = false;
      let atNewline = startOnNewline;
      let hasSpace = startOnNewline;
      let comment = "";
      let commentSep = "";
      let hasNewline = false;
      let reqSpace = false;
      let tab = null;
      let anchor = null;
      let tag = null;
      let newlineAfterProp = null;
      let comma = null;
      let found = null;
      let start = null;
      for (const token of tokens) {
        if (reqSpace) {
          if (token.type !== "space" && token.type !== "newline" && token.type !== "comma")
            onError(token.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
          reqSpace = false;
        }
        if (tab) {
          if (atNewline && token.type !== "comment" && token.type !== "newline") {
            onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
          }
          tab = null;
        }
        switch (token.type) {
          case "space":
            if (!flow && (indicator !== "doc-start" || next?.type !== "flow-collection") && token.source.includes("	")) {
              tab = token;
            }
            hasSpace = true;
            break;
          case "comment": {
            if (!hasSpace)
              onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const cb = token.source.substring(1) || " ";
            if (!comment)
              comment = cb;
            else
              comment += commentSep + cb;
            commentSep = "";
            atNewline = false;
            break;
          }
          case "newline":
            if (atNewline) {
              if (comment)
                comment += token.source;
              else if (!found || indicator !== "seq-item-ind")
                spaceBefore = true;
            } else
              commentSep += token.source;
            atNewline = true;
            hasNewline = true;
            if (anchor || tag)
              newlineAfterProp = token;
            hasSpace = true;
            break;
          case "anchor":
            if (anchor)
              onError(token, "MULTIPLE_ANCHORS", "A node can have at most one anchor");
            if (token.source.endsWith(":"))
              onError(token.offset + token.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true);
            anchor = token;
            start ?? (start = token.offset);
            atNewline = false;
            hasSpace = false;
            reqSpace = true;
            break;
          case "tag": {
            if (tag)
              onError(token, "MULTIPLE_TAGS", "A node can have at most one tag");
            tag = token;
            start ?? (start = token.offset);
            atNewline = false;
            hasSpace = false;
            reqSpace = true;
            break;
          }
          case indicator:
            if (anchor || tag)
              onError(token, "BAD_PROP_ORDER", `Anchors and tags must be after the ${token.source} indicator`);
            if (found)
              onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.source} in ${flow ?? "collection"}`);
            found = token;
            atNewline = indicator === "seq-item-ind" || indicator === "explicit-key-ind";
            hasSpace = false;
            break;
          case "comma":
            if (flow) {
              if (comma)
                onError(token, "UNEXPECTED_TOKEN", `Unexpected , in ${flow}`);
              comma = token;
              atNewline = false;
              hasSpace = false;
              break;
            }
          // else fallthrough
          default:
            onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.type} token`);
            atNewline = false;
            hasSpace = false;
        }
      }
      const last = tokens[tokens.length - 1];
      const end = last ? last.offset + last.source.length : offset;
      if (reqSpace && next && next.type !== "space" && next.type !== "newline" && next.type !== "comma" && (next.type !== "scalar" || next.source !== "")) {
        onError(next.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
      }
      if (tab && (atNewline && tab.indent <= parentIndent || next?.type === "block-map" || next?.type === "block-seq"))
        onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
      return {
        comma,
        found,
        spaceBefore,
        comment,
        hasNewline,
        anchor,
        tag,
        newlineAfterProp,
        end,
        start: start ?? end
      };
    }
    exports.resolveProps = resolveProps;
  }
});

// node_modules/yaml/dist/compose/util-contains-newline.js
var require_util_contains_newline = __commonJS({
  "node_modules/yaml/dist/compose/util-contains-newline.js"(exports) {
    "use strict";
    function containsNewline(key) {
      if (!key)
        return null;
      switch (key.type) {
        case "alias":
        case "scalar":
        case "double-quoted-scalar":
        case "single-quoted-scalar":
          if (key.source.includes("\n"))
            return true;
          if (key.end) {
            for (const st of key.end)
              if (st.type === "newline")
                return true;
          }
          return false;
        case "flow-collection":
          for (const it of key.items) {
            for (const st of it.start)
              if (st.type === "newline")
                return true;
            if (it.sep) {
              for (const st of it.sep)
                if (st.type === "newline")
                  return true;
            }
            if (containsNewline(it.key) || containsNewline(it.value))
              return true;
          }
          return false;
        default:
          return true;
      }
    }
    exports.containsNewline = containsNewline;
  }
});

// node_modules/yaml/dist/compose/util-flow-indent-check.js
var require_util_flow_indent_check = __commonJS({
  "node_modules/yaml/dist/compose/util-flow-indent-check.js"(exports) {
    "use strict";
    var utilContainsNewline = require_util_contains_newline();
    function flowIndentCheck(indent, fc, onError) {
      if (fc?.type === "flow-collection") {
        const end = fc.end[0];
        if (end.indent === indent && (end.source === "]" || end.source === "}") && utilContainsNewline.containsNewline(fc)) {
          const msg = "Flow end indicator should be more indented than parent";
          onError(end, "BAD_INDENT", msg, true);
        }
      }
    }
    exports.flowIndentCheck = flowIndentCheck;
  }
});

// node_modules/yaml/dist/compose/util-map-includes.js
var require_util_map_includes = __commonJS({
  "node_modules/yaml/dist/compose/util-map-includes.js"(exports) {
    "use strict";
    var identity = require_identity();
    function mapIncludes(ctx, items, search) {
      const { uniqueKeys } = ctx.options;
      if (uniqueKeys === false)
        return false;
      const isEqual = typeof uniqueKeys === "function" ? uniqueKeys : (a, b) => a === b || identity.isScalar(a) && identity.isScalar(b) && a.value === b.value;
      return items.some((pair) => isEqual(pair.key, search));
    }
    exports.mapIncludes = mapIncludes;
  }
});

// node_modules/yaml/dist/compose/resolve-block-map.js
var require_resolve_block_map = __commonJS({
  "node_modules/yaml/dist/compose/resolve-block-map.js"(exports) {
    "use strict";
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var resolveProps = require_resolve_props();
    var utilContainsNewline = require_util_contains_newline();
    var utilFlowIndentCheck = require_util_flow_indent_check();
    var utilMapIncludes = require_util_map_includes();
    var startColMsg = "All mapping items must start at the same column";
    function resolveBlockMap({ composeNode, composeEmptyNode }, ctx, bm, onError, tag) {
      const NodeClass = tag?.nodeClass ?? YAMLMap.YAMLMap;
      const map = new NodeClass(ctx.schema);
      if (ctx.atRoot)
        ctx.atRoot = false;
      let offset = bm.offset;
      let commentEnd = null;
      for (const collItem of bm.items) {
        const { start, key, sep, value } = collItem;
        const keyProps = resolveProps.resolveProps(start, {
          indicator: "explicit-key-ind",
          next: key ?? sep?.[0],
          offset,
          onError,
          parentIndent: bm.indent,
          startOnNewline: true
        });
        const implicitKey = !keyProps.found;
        if (implicitKey) {
          if (key) {
            if (key.type === "block-seq")
              onError(offset, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key");
            else if ("indent" in key && key.indent !== bm.indent)
              onError(offset, "BAD_INDENT", startColMsg);
          }
          if (!keyProps.anchor && !keyProps.tag && !sep) {
            commentEnd = keyProps.end;
            if (keyProps.comment) {
              if (map.comment)
                map.comment += "\n" + keyProps.comment;
              else
                map.comment = keyProps.comment;
            }
            continue;
          }
          if (keyProps.newlineAfterProp || utilContainsNewline.containsNewline(key)) {
            onError(key ?? start[start.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
          }
        } else if (keyProps.found?.indent !== bm.indent) {
          onError(offset, "BAD_INDENT", startColMsg);
        }
        ctx.atKey = true;
        const keyStart = keyProps.end;
        const keyNode = key ? composeNode(ctx, key, keyProps, onError) : composeEmptyNode(ctx, keyStart, start, null, keyProps, onError);
        if (ctx.schema.compat)
          utilFlowIndentCheck.flowIndentCheck(bm.indent, key, onError);
        ctx.atKey = false;
        if (utilMapIncludes.mapIncludes(ctx, map.items, keyNode))
          onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
        const valueProps = resolveProps.resolveProps(sep ?? [], {
          indicator: "map-value-ind",
          next: value,
          offset: keyNode.range[2],
          onError,
          parentIndent: bm.indent,
          startOnNewline: !key || key.type === "block-scalar"
        });
        offset = valueProps.end;
        if (valueProps.found) {
          if (implicitKey) {
            if (value?.type === "block-map" && !valueProps.hasNewline)
              onError(offset, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings");
            if (ctx.options.strict && keyProps.start < valueProps.found.offset - 1024)
              onError(keyNode.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key");
          }
          const valueNode = value ? composeNode(ctx, value, valueProps, onError) : composeEmptyNode(ctx, offset, sep, null, valueProps, onError);
          if (ctx.schema.compat)
            utilFlowIndentCheck.flowIndentCheck(bm.indent, value, onError);
          offset = valueNode.range[2];
          const pair = new Pair.Pair(keyNode, valueNode);
          if (ctx.options.keepSourceTokens)
            pair.srcToken = collItem;
          map.items.push(pair);
        } else {
          if (implicitKey)
            onError(keyNode.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values");
          if (valueProps.comment) {
            if (keyNode.comment)
              keyNode.comment += "\n" + valueProps.comment;
            else
              keyNode.comment = valueProps.comment;
          }
          const pair = new Pair.Pair(keyNode);
          if (ctx.options.keepSourceTokens)
            pair.srcToken = collItem;
          map.items.push(pair);
        }
      }
      if (commentEnd && commentEnd < offset)
        onError(commentEnd, "IMPOSSIBLE", "Map comment with trailing content");
      map.range = [bm.offset, offset, commentEnd ?? offset];
      return map;
    }
    exports.resolveBlockMap = resolveBlockMap;
  }
});

// node_modules/yaml/dist/compose/resolve-block-seq.js
var require_resolve_block_seq = __commonJS({
  "node_modules/yaml/dist/compose/resolve-block-seq.js"(exports) {
    "use strict";
    var YAMLSeq = require_YAMLSeq();
    var resolveProps = require_resolve_props();
    var utilFlowIndentCheck = require_util_flow_indent_check();
    function resolveBlockSeq({ composeNode, composeEmptyNode }, ctx, bs, onError, tag) {
      const NodeClass = tag?.nodeClass ?? YAMLSeq.YAMLSeq;
      const seq = new NodeClass(ctx.schema);
      if (ctx.atRoot)
        ctx.atRoot = false;
      if (ctx.atKey)
        ctx.atKey = false;
      let offset = bs.offset;
      let commentEnd = null;
      for (const { start, value } of bs.items) {
        const props = resolveProps.resolveProps(start, {
          indicator: "seq-item-ind",
          next: value,
          offset,
          onError,
          parentIndent: bs.indent,
          startOnNewline: true
        });
        if (!props.found) {
          if (props.anchor || props.tag || value) {
            if (value?.type === "block-seq")
              onError(props.end, "BAD_INDENT", "All sequence items must start at the same column");
            else
              onError(offset, "MISSING_CHAR", "Sequence item without - indicator");
          } else {
            commentEnd = props.end;
            if (props.comment)
              seq.comment = props.comment;
            continue;
          }
        }
        const node = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, start, null, props, onError);
        if (ctx.schema.compat)
          utilFlowIndentCheck.flowIndentCheck(bs.indent, value, onError);
        offset = node.range[2];
        seq.items.push(node);
      }
      seq.range = [bs.offset, offset, commentEnd ?? offset];
      return seq;
    }
    exports.resolveBlockSeq = resolveBlockSeq;
  }
});

// node_modules/yaml/dist/compose/resolve-end.js
var require_resolve_end = __commonJS({
  "node_modules/yaml/dist/compose/resolve-end.js"(exports) {
    "use strict";
    function resolveEnd(end, offset, reqSpace, onError) {
      let comment = "";
      if (end) {
        let hasSpace = false;
        let sep = "";
        for (const token of end) {
          const { source, type } = token;
          switch (type) {
            case "space":
              hasSpace = true;
              break;
            case "comment": {
              if (reqSpace && !hasSpace)
                onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
              const cb = source.substring(1) || " ";
              if (!comment)
                comment = cb;
              else
                comment += sep + cb;
              sep = "";
              break;
            }
            case "newline":
              if (comment)
                sep += source;
              hasSpace = true;
              break;
            default:
              onError(token, "UNEXPECTED_TOKEN", `Unexpected ${type} at node end`);
          }
          offset += source.length;
        }
      }
      return { comment, offset };
    }
    exports.resolveEnd = resolveEnd;
  }
});

// node_modules/yaml/dist/compose/resolve-flow-collection.js
var require_resolve_flow_collection = __commonJS({
  "node_modules/yaml/dist/compose/resolve-flow-collection.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var resolveEnd = require_resolve_end();
    var resolveProps = require_resolve_props();
    var utilContainsNewline = require_util_contains_newline();
    var utilMapIncludes = require_util_map_includes();
    var blockMsg = "Block collections are not allowed within flow collections";
    var isBlock = (token) => token && (token.type === "block-map" || token.type === "block-seq");
    function resolveFlowCollection({ composeNode, composeEmptyNode }, ctx, fc, onError, tag) {
      const isMap = fc.start.source === "{";
      const fcName = isMap ? "flow map" : "flow sequence";
      const NodeClass = tag?.nodeClass ?? (isMap ? YAMLMap.YAMLMap : YAMLSeq.YAMLSeq);
      const coll = new NodeClass(ctx.schema);
      coll.flow = true;
      const atRoot = ctx.atRoot;
      if (atRoot)
        ctx.atRoot = false;
      if (ctx.atKey)
        ctx.atKey = false;
      let offset = fc.offset + fc.start.source.length;
      for (let i = 0; i < fc.items.length; ++i) {
        const collItem = fc.items[i];
        const { start, key, sep, value } = collItem;
        const props = resolveProps.resolveProps(start, {
          flow: fcName,
          indicator: "explicit-key-ind",
          next: key ?? sep?.[0],
          offset,
          onError,
          parentIndent: fc.indent,
          startOnNewline: false
        });
        if (!props.found) {
          if (!props.anchor && !props.tag && !sep && !value) {
            if (i === 0 && props.comma)
              onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
            else if (i < fc.items.length - 1)
              onError(props.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${fcName}`);
            if (props.comment) {
              if (coll.comment)
                coll.comment += "\n" + props.comment;
              else
                coll.comment = props.comment;
            }
            offset = props.end;
            continue;
          }
          if (!isMap && ctx.options.strict && utilContainsNewline.containsNewline(key))
            onError(
              key,
              // checked by containsNewline()
              "MULTILINE_IMPLICIT_KEY",
              "Implicit keys of flow sequence pairs need to be on a single line"
            );
        }
        if (i === 0) {
          if (props.comma)
            onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
        } else {
          if (!props.comma)
            onError(props.start, "MISSING_CHAR", `Missing , between ${fcName} items`);
          if (props.comment) {
            let prevItemComment = "";
            loop: for (const st of start) {
              switch (st.type) {
                case "comma":
                case "space":
                  break;
                case "comment":
                  prevItemComment = st.source.substring(1);
                  break loop;
                default:
                  break loop;
              }
            }
            if (prevItemComment) {
              let prev = coll.items[coll.items.length - 1];
              if (identity.isPair(prev))
                prev = prev.value ?? prev.key;
              if (prev.comment)
                prev.comment += "\n" + prevItemComment;
              else
                prev.comment = prevItemComment;
              props.comment = props.comment.substring(prevItemComment.length + 1);
            }
          }
        }
        if (!isMap && !sep && !props.found) {
          const valueNode = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, sep, null, props, onError);
          coll.items.push(valueNode);
          offset = valueNode.range[2];
          if (isBlock(value))
            onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
        } else {
          ctx.atKey = true;
          const keyStart = props.end;
          const keyNode = key ? composeNode(ctx, key, props, onError) : composeEmptyNode(ctx, keyStart, start, null, props, onError);
          if (isBlock(key))
            onError(keyNode.range, "BLOCK_IN_FLOW", blockMsg);
          ctx.atKey = false;
          const valueProps = resolveProps.resolveProps(sep ?? [], {
            flow: fcName,
            indicator: "map-value-ind",
            next: value,
            offset: keyNode.range[2],
            onError,
            parentIndent: fc.indent,
            startOnNewline: false
          });
          if (valueProps.found) {
            if (!isMap && !props.found && ctx.options.strict) {
              if (sep)
                for (const st of sep) {
                  if (st === valueProps.found)
                    break;
                  if (st.type === "newline") {
                    onError(st, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                    break;
                  }
                }
              if (props.start < valueProps.found.offset - 1024)
                onError(valueProps.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
            }
          } else if (value) {
            if ("source" in value && value.source?.[0] === ":")
              onError(value, "MISSING_CHAR", `Missing space after : in ${fcName}`);
            else
              onError(valueProps.start, "MISSING_CHAR", `Missing , or : between ${fcName} items`);
          }
          const valueNode = value ? composeNode(ctx, value, valueProps, onError) : valueProps.found ? composeEmptyNode(ctx, valueProps.end, sep, null, valueProps, onError) : null;
          if (valueNode) {
            if (isBlock(value))
              onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
          } else if (valueProps.comment) {
            if (keyNode.comment)
              keyNode.comment += "\n" + valueProps.comment;
            else
              keyNode.comment = valueProps.comment;
          }
          const pair = new Pair.Pair(keyNode, valueNode);
          if (ctx.options.keepSourceTokens)
            pair.srcToken = collItem;
          if (isMap) {
            const map = coll;
            if (utilMapIncludes.mapIncludes(ctx, map.items, keyNode))
              onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
            map.items.push(pair);
          } else {
            const map = new YAMLMap.YAMLMap(ctx.schema);
            map.flow = true;
            map.items.push(pair);
            const endRange = (valueNode ?? keyNode).range;
            map.range = [keyNode.range[0], endRange[1], endRange[2]];
            coll.items.push(map);
          }
          offset = valueNode ? valueNode.range[2] : valueProps.end;
        }
      }
      const expectedEnd = isMap ? "}" : "]";
      const [ce, ...ee] = fc.end;
      let cePos = offset;
      if (ce?.source === expectedEnd)
        cePos = ce.offset + ce.source.length;
      else {
        const name = fcName[0].toUpperCase() + fcName.substring(1);
        const msg = atRoot ? `${name} must end with a ${expectedEnd}` : `${name} in block collection must be sufficiently indented and end with a ${expectedEnd}`;
        onError(offset, atRoot ? "MISSING_CHAR" : "BAD_INDENT", msg);
        if (ce && ce.source.length !== 1)
          ee.unshift(ce);
      }
      if (ee.length > 0) {
        const end = resolveEnd.resolveEnd(ee, cePos, ctx.options.strict, onError);
        if (end.comment) {
          if (coll.comment)
            coll.comment += "\n" + end.comment;
          else
            coll.comment = end.comment;
        }
        coll.range = [fc.offset, cePos, end.offset];
      } else {
        coll.range = [fc.offset, cePos, cePos];
      }
      return coll;
    }
    exports.resolveFlowCollection = resolveFlowCollection;
  }
});

// node_modules/yaml/dist/compose/compose-collection.js
var require_compose_collection = __commonJS({
  "node_modules/yaml/dist/compose/compose-collection.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var resolveBlockMap = require_resolve_block_map();
    var resolveBlockSeq = require_resolve_block_seq();
    var resolveFlowCollection = require_resolve_flow_collection();
    function resolveCollection(CN, ctx, token, onError, tagName, tag) {
      const coll = token.type === "block-map" ? resolveBlockMap.resolveBlockMap(CN, ctx, token, onError, tag) : token.type === "block-seq" ? resolveBlockSeq.resolveBlockSeq(CN, ctx, token, onError, tag) : resolveFlowCollection.resolveFlowCollection(CN, ctx, token, onError, tag);
      const Coll = coll.constructor;
      if (tagName === "!" || tagName === Coll.tagName) {
        coll.tag = Coll.tagName;
        return coll;
      }
      if (tagName)
        coll.tag = tagName;
      return coll;
    }
    function composeCollection(CN, ctx, token, props, onError) {
      const tagToken = props.tag;
      const tagName = !tagToken ? null : ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg));
      if (token.type === "block-seq") {
        const { anchor, newlineAfterProp: nl } = props;
        const lastProp = anchor && tagToken ? anchor.offset > tagToken.offset ? anchor : tagToken : anchor ?? tagToken;
        if (lastProp && (!nl || nl.offset < lastProp.offset)) {
          const message = "Missing newline after block sequence props";
          onError(lastProp, "MISSING_CHAR", message);
        }
      }
      const expType = token.type === "block-map" ? "map" : token.type === "block-seq" ? "seq" : token.start.source === "{" ? "map" : "seq";
      if (!tagToken || !tagName || tagName === "!" || tagName === YAMLMap.YAMLMap.tagName && expType === "map" || tagName === YAMLSeq.YAMLSeq.tagName && expType === "seq") {
        return resolveCollection(CN, ctx, token, onError, tagName);
      }
      let tag = ctx.schema.tags.find((t) => t.tag === tagName && t.collection === expType);
      if (!tag) {
        const kt = ctx.schema.knownTags[tagName];
        if (kt?.collection === expType) {
          ctx.schema.tags.push(Object.assign({}, kt, { default: false }));
          tag = kt;
        } else {
          if (kt) {
            onError(tagToken, "BAD_COLLECTION_TYPE", `${kt.tag} used for ${expType} collection, but expects ${kt.collection ?? "scalar"}`, true);
          } else {
            onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, true);
          }
          return resolveCollection(CN, ctx, token, onError, tagName);
        }
      }
      const coll = resolveCollection(CN, ctx, token, onError, tagName, tag);
      const res = tag.resolve?.(coll, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg), ctx.options) ?? coll;
      const node = identity.isNode(res) ? res : new Scalar.Scalar(res);
      node.range = coll.range;
      node.tag = tagName;
      if (tag?.format)
        node.format = tag.format;
      return node;
    }
    exports.composeCollection = composeCollection;
  }
});

// node_modules/yaml/dist/compose/resolve-block-scalar.js
var require_resolve_block_scalar = __commonJS({
  "node_modules/yaml/dist/compose/resolve-block-scalar.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    function resolveBlockScalar(ctx, scalar, onError) {
      const start = scalar.offset;
      const header = parseBlockScalarHeader(scalar, ctx.options.strict, onError);
      if (!header)
        return { value: "", type: null, comment: "", range: [start, start, start] };
      const type = header.mode === ">" ? Scalar.Scalar.BLOCK_FOLDED : Scalar.Scalar.BLOCK_LITERAL;
      const lines = scalar.source ? splitLines(scalar.source) : [];
      let chompStart = lines.length;
      for (let i = lines.length - 1; i >= 0; --i) {
        const content = lines[i][1];
        if (content === "" || content === "\r")
          chompStart = i;
        else
          break;
      }
      if (chompStart === 0) {
        const value2 = header.chomp === "+" && lines.length > 0 ? "\n".repeat(Math.max(1, lines.length - 1)) : "";
        let end2 = start + header.length;
        if (scalar.source)
          end2 += scalar.source.length;
        return { value: value2, type, comment: header.comment, range: [start, end2, end2] };
      }
      let trimIndent = scalar.indent + header.indent;
      let offset = scalar.offset + header.length;
      let contentStart = 0;
      for (let i = 0; i < chompStart; ++i) {
        const [indent, content] = lines[i];
        if (content === "" || content === "\r") {
          if (header.indent === 0 && indent.length > trimIndent)
            trimIndent = indent.length;
        } else {
          if (indent.length < trimIndent) {
            const message = "Block scalars with more-indented leading empty lines must use an explicit indentation indicator";
            onError(offset + indent.length, "MISSING_CHAR", message);
          }
          if (header.indent === 0)
            trimIndent = indent.length;
          contentStart = i;
          if (trimIndent === 0 && !ctx.atRoot) {
            const message = "Block scalar values in collections must be indented";
            onError(offset, "BAD_INDENT", message);
          }
          break;
        }
        offset += indent.length + content.length + 1;
      }
      for (let i = lines.length - 1; i >= chompStart; --i) {
        if (lines[i][0].length > trimIndent)
          chompStart = i + 1;
      }
      let value = "";
      let sep = "";
      let prevMoreIndented = false;
      for (let i = 0; i < contentStart; ++i)
        value += lines[i][0].slice(trimIndent) + "\n";
      for (let i = contentStart; i < chompStart; ++i) {
        let [indent, content] = lines[i];
        offset += indent.length + content.length + 1;
        const crlf = content[content.length - 1] === "\r";
        if (crlf)
          content = content.slice(0, -1);
        if (content && indent.length < trimIndent) {
          const src = header.indent ? "explicit indentation indicator" : "first line";
          const message = `Block scalar lines must not be less indented than their ${src}`;
          onError(offset - content.length - (crlf ? 2 : 1), "BAD_INDENT", message);
          indent = "";
        }
        if (type === Scalar.Scalar.BLOCK_LITERAL) {
          value += sep + indent.slice(trimIndent) + content;
          sep = "\n";
        } else if (indent.length > trimIndent || content[0] === "	") {
          if (sep === " ")
            sep = "\n";
          else if (!prevMoreIndented && sep === "\n")
            sep = "\n\n";
          value += sep + indent.slice(trimIndent) + content;
          sep = "\n";
          prevMoreIndented = true;
        } else if (content === "") {
          if (sep === "\n")
            value += "\n";
          else
            sep = "\n";
        } else {
          value += sep + content;
          sep = " ";
          prevMoreIndented = false;
        }
      }
      switch (header.chomp) {
        case "-":
          break;
        case "+":
          for (let i = chompStart; i < lines.length; ++i)
            value += "\n" + lines[i][0].slice(trimIndent);
          if (value[value.length - 1] !== "\n")
            value += "\n";
          break;
        default:
          value += "\n";
      }
      const end = start + header.length + scalar.source.length;
      return { value, type, comment: header.comment, range: [start, end, end] };
    }
    function parseBlockScalarHeader({ offset, props }, strict, onError) {
      if (props[0].type !== "block-scalar-header") {
        onError(props[0], "IMPOSSIBLE", "Block scalar header not found");
        return null;
      }
      const { source } = props[0];
      const mode = source[0];
      let indent = 0;
      let chomp = "";
      let error = -1;
      for (let i = 1; i < source.length; ++i) {
        const ch = source[i];
        if (!chomp && (ch === "-" || ch === "+"))
          chomp = ch;
        else {
          const n = Number(ch);
          if (!indent && n)
            indent = n;
          else if (error === -1)
            error = offset + i;
        }
      }
      if (error !== -1)
        onError(error, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${source}`);
      let hasSpace = false;
      let comment = "";
      let length = source.length;
      for (let i = 1; i < props.length; ++i) {
        const token = props[i];
        switch (token.type) {
          case "space":
            hasSpace = true;
          // fallthrough
          case "newline":
            length += token.source.length;
            break;
          case "comment":
            if (strict && !hasSpace) {
              const message = "Comments must be separated from other tokens by white space characters";
              onError(token, "MISSING_CHAR", message);
            }
            length += token.source.length;
            comment = token.source.substring(1);
            break;
          case "error":
            onError(token, "UNEXPECTED_TOKEN", token.message);
            length += token.source.length;
            break;
          /* istanbul ignore next should not happen */
          default: {
            const message = `Unexpected token in block scalar header: ${token.type}`;
            onError(token, "UNEXPECTED_TOKEN", message);
            const ts = token.source;
            if (ts && typeof ts === "string")
              length += ts.length;
          }
        }
      }
      return { mode, indent, chomp, comment, length };
    }
    function splitLines(source) {
      const split = source.split(/\n( *)/);
      const first = split[0];
      const m = first.match(/^( *)/);
      const line0 = m?.[1] ? [m[1], first.slice(m[1].length)] : ["", first];
      const lines = [line0];
      for (let i = 1; i < split.length; i += 2)
        lines.push([split[i], split[i + 1]]);
      return lines;
    }
    exports.resolveBlockScalar = resolveBlockScalar;
  }
});

// node_modules/yaml/dist/compose/resolve-flow-scalar.js
var require_resolve_flow_scalar = __commonJS({
  "node_modules/yaml/dist/compose/resolve-flow-scalar.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var resolveEnd = require_resolve_end();
    function resolveFlowScalar(scalar, strict, onError) {
      const { offset, type, source, end } = scalar;
      let _type;
      let value;
      const _onError = (rel, code, msg) => onError(offset + rel, code, msg);
      switch (type) {
        case "scalar":
          _type = Scalar.Scalar.PLAIN;
          value = plainValue(source, _onError);
          break;
        case "single-quoted-scalar":
          _type = Scalar.Scalar.QUOTE_SINGLE;
          value = singleQuotedValue(source, _onError);
          break;
        case "double-quoted-scalar":
          _type = Scalar.Scalar.QUOTE_DOUBLE;
          value = doubleQuotedValue(source, _onError);
          break;
        /* istanbul ignore next should not happen */
        default:
          onError(scalar, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${type}`);
          return {
            value: "",
            type: null,
            comment: "",
            range: [offset, offset + source.length, offset + source.length]
          };
      }
      const valueEnd = offset + source.length;
      const re = resolveEnd.resolveEnd(end, valueEnd, strict, onError);
      return {
        value,
        type: _type,
        comment: re.comment,
        range: [offset, valueEnd, re.offset]
      };
    }
    function plainValue(source, onError) {
      let badChar = "";
      switch (source[0]) {
        /* istanbul ignore next should not happen */
        case "	":
          badChar = "a tab character";
          break;
        case ",":
          badChar = "flow indicator character ,";
          break;
        case "%":
          badChar = "directive indicator character %";
          break;
        case "|":
        case ">": {
          badChar = `block scalar indicator ${source[0]}`;
          break;
        }
        case "@":
        case "`": {
          badChar = `reserved character ${source[0]}`;
          break;
        }
      }
      if (badChar)
        onError(0, "BAD_SCALAR_START", `Plain value cannot start with ${badChar}`);
      return unfoldLines(source);
    }
    function singleQuotedValue(source, onError) {
      if (source[source.length - 1] !== "'" || source.length === 1)
        onError(source.length, "MISSING_CHAR", "Missing closing 'quote");
      return unfoldLines(source.slice(1, -1)).replace(/''/g, "'");
    }
    function unfoldLines(source) {
      const line = /(.*?)\r?\n/sy;
      let match = line.exec(source);
      if (!match)
        return source;
      let trimEnd, trimBoth;
      try {
        trimEnd = new RegExp("(?<![ 	])[ 	]+$");
        trimBoth = new RegExp("^[ 	]+|(?<![ 	])[ 	]+$", "g");
      } catch {
        trimEnd = /[ \t]+$/;
        trimBoth = /^[ \t]+|[ \t]+$/g;
      }
      let res = match[1].replace(trimEnd, "");
      let sep = " ";
      let pos = line.lastIndex;
      while (match = line.exec(source)) {
        const lm = match[1].replace(trimBoth, "");
        if (lm === "") {
          if (sep === "\n")
            res += sep;
          else
            sep = "\n";
        } else {
          res += sep + lm;
          sep = " ";
        }
        pos = line.lastIndex;
      }
      const last = /[ \t]*(.*)/sy;
      last.lastIndex = pos;
      match = last.exec(source);
      return res + sep + (match?.[1] ?? "");
    }
    function doubleQuotedValue(source, onError) {
      let res = "";
      for (let i = 1; i < source.length - 1; ++i) {
        const ch = source[i];
        if (ch === "\r" && source[i + 1] === "\n")
          continue;
        if (ch === "\n") {
          const { fold, offset } = foldNewline(source, i);
          res += fold;
          i = offset;
        } else if (ch === "\\") {
          let next = source[++i];
          const cc = escapeCodes[next];
          if (cc)
            res += cc;
          else if (next === "\n") {
            next = source[i + 1];
            while (next === " " || next === "	")
              next = source[++i + 1];
          } else if (next === "\r" && source[i + 1] === "\n") {
            next = source[++i + 1];
            while (next === " " || next === "	")
              next = source[++i + 1];
          } else if (next === "x" || next === "u" || next === "U") {
            const length = next === "x" ? 2 : next === "u" ? 4 : 8;
            res += parseCharCode(source, i + 1, length, onError);
            i += length;
          } else {
            const raw = source.substr(i - 1, 2);
            onError(i - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
            res += raw;
          }
        } else if (ch === " " || ch === "	") {
          const wsStart = i;
          let next = source[i + 1];
          while (next === " " || next === "	")
            next = source[++i + 1];
          if (next !== "\n" && !(next === "\r" && source[i + 2] === "\n"))
            res += i > wsStart ? source.slice(wsStart, i + 1) : ch;
        } else {
          res += ch;
        }
      }
      if (source[source.length - 1] !== '"' || source.length === 1)
        onError(source.length, "MISSING_CHAR", 'Missing closing "quote');
      return res;
    }
    function foldNewline(source, offset) {
      let fold = "";
      let ch = source[offset + 1];
      while (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
        if (ch === "\r" && source[offset + 2] !== "\n")
          break;
        if (ch === "\n")
          fold += "\n";
        offset += 1;
        ch = source[offset + 1];
      }
      if (!fold)
        fold = " ";
      return { fold, offset };
    }
    var escapeCodes = {
      "0": "\0",
      // null character
      a: "\x07",
      // bell character
      b: "\b",
      // backspace
      e: "\x1B",
      // escape character
      f: "\f",
      // form feed
      n: "\n",
      // line feed
      r: "\r",
      // carriage return
      t: "	",
      // horizontal tab
      v: "\v",
      // vertical tab
      N: "\x85",
      // Unicode next line
      _: "\xA0",
      // Unicode non-breaking space
      L: "\u2028",
      // Unicode line separator
      P: "\u2029",
      // Unicode paragraph separator
      " ": " ",
      '"': '"',
      "/": "/",
      "\\": "\\",
      "	": "	"
    };
    function parseCharCode(source, offset, length, onError) {
      const cc = source.substr(offset, length);
      const ok = cc.length === length && /^[0-9a-fA-F]+$/.test(cc);
      const code = ok ? parseInt(cc, 16) : NaN;
      try {
        return String.fromCodePoint(code);
      } catch {
        const raw = source.substr(offset - 2, length + 2);
        onError(offset - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
        return raw;
      }
    }
    exports.resolveFlowScalar = resolveFlowScalar;
  }
});

// node_modules/yaml/dist/compose/compose-scalar.js
var require_compose_scalar = __commonJS({
  "node_modules/yaml/dist/compose/compose-scalar.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var resolveBlockScalar = require_resolve_block_scalar();
    var resolveFlowScalar = require_resolve_flow_scalar();
    function composeScalar(ctx, token, tagToken, onError) {
      const { value, type, comment, range } = token.type === "block-scalar" ? resolveBlockScalar.resolveBlockScalar(ctx, token, onError) : resolveFlowScalar.resolveFlowScalar(token, ctx.options.strict, onError);
      const tagName = tagToken ? ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg)) : null;
      let tag;
      if (ctx.options.stringKeys && ctx.atKey) {
        tag = ctx.schema[identity.SCALAR];
      } else if (tagName)
        tag = findScalarTagByName(ctx.schema, value, tagName, tagToken, onError);
      else if (token.type === "scalar")
        tag = findScalarTagByTest(ctx, value, token, onError);
      else
        tag = ctx.schema[identity.SCALAR];
      let scalar;
      try {
        const res = tag.resolve(value, (msg) => onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg), ctx.options);
        scalar = identity.isScalar(res) ? res : new Scalar.Scalar(res);
      } catch (error) {
        const msg = error instanceof Error ? error.message : String(error);
        onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg);
        scalar = new Scalar.Scalar(value);
      }
      scalar.range = range;
      scalar.source = value;
      if (type)
        scalar.type = type;
      if (tagName)
        scalar.tag = tagName;
      if (tag.format)
        scalar.format = tag.format;
      if (comment)
        scalar.comment = comment;
      return scalar;
    }
    function findScalarTagByName(schema, value, tagName, tagToken, onError) {
      if (tagName === "!")
        return schema[identity.SCALAR];
      const matchWithTest = [];
      for (const tag of schema.tags) {
        if (!tag.collection && tag.tag === tagName) {
          if (tag.default && tag.test)
            matchWithTest.push(tag);
          else
            return tag;
        }
      }
      for (const tag of matchWithTest)
        if (tag.test?.test(value))
          return tag;
      const kt = schema.knownTags[tagName];
      if (kt && !kt.collection) {
        schema.tags.push(Object.assign({}, kt, { default: false, test: void 0 }));
        return kt;
      }
      onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, tagName !== "tag:yaml.org,2002:str");
      return schema[identity.SCALAR];
    }
    function findScalarTagByTest({ atKey, directives, schema }, value, token, onError) {
      const tag = schema.tags.find((tag2) => (tag2.default === true || atKey && tag2.default === "key") && tag2.test?.test(value)) || schema[identity.SCALAR];
      if (schema.compat) {
        const compat = schema.compat.find((tag2) => tag2.default && tag2.test?.test(value)) ?? schema[identity.SCALAR];
        if (tag.tag !== compat.tag) {
          const ts = directives.tagString(tag.tag);
          const cs = directives.tagString(compat.tag);
          const msg = `Value may be parsed as either ${ts} or ${cs}`;
          onError(token, "TAG_RESOLVE_FAILED", msg, true);
        }
      }
      return tag;
    }
    exports.composeScalar = composeScalar;
  }
});

// node_modules/yaml/dist/compose/util-empty-scalar-position.js
var require_util_empty_scalar_position = __commonJS({
  "node_modules/yaml/dist/compose/util-empty-scalar-position.js"(exports) {
    "use strict";
    function emptyScalarPosition(offset, before, pos) {
      if (before) {
        pos ?? (pos = before.length);
        for (let i = pos - 1; i >= 0; --i) {
          let st = before[i];
          switch (st.type) {
            case "space":
            case "comment":
            case "newline":
              offset -= st.source.length;
              continue;
          }
          st = before[++i];
          while (st?.type === "space") {
            offset += st.source.length;
            st = before[++i];
          }
          break;
        }
      }
      return offset;
    }
    exports.emptyScalarPosition = emptyScalarPosition;
  }
});

// node_modules/yaml/dist/compose/compose-node.js
var require_compose_node = __commonJS({
  "node_modules/yaml/dist/compose/compose-node.js"(exports) {
    "use strict";
    var Alias = require_Alias();
    var identity = require_identity();
    var composeCollection = require_compose_collection();
    var composeScalar = require_compose_scalar();
    var resolveEnd = require_resolve_end();
    var utilEmptyScalarPosition = require_util_empty_scalar_position();
    var CN = { composeNode, composeEmptyNode };
    function composeNode(ctx, token, props, onError) {
      const atKey = ctx.atKey;
      const { spaceBefore, comment, anchor, tag } = props;
      let node;
      let isSrcToken = true;
      switch (token.type) {
        case "alias":
          node = composeAlias(ctx, token, onError);
          if (anchor || tag)
            onError(token, "ALIAS_PROPS", "An alias node must not specify any properties");
          break;
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
        case "block-scalar":
          node = composeScalar.composeScalar(ctx, token, tag, onError);
          if (anchor)
            node.anchor = anchor.source.substring(1);
          break;
        case "block-map":
        case "block-seq":
        case "flow-collection":
          try {
            node = composeCollection.composeCollection(CN, ctx, token, props, onError);
            if (anchor)
              node.anchor = anchor.source.substring(1);
          } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            onError(token, "RESOURCE_EXHAUSTION", message);
          }
          break;
        default: {
          const message = token.type === "error" ? token.message : `Unsupported token (type: ${token.type})`;
          onError(token, "UNEXPECTED_TOKEN", message);
          isSrcToken = false;
        }
      }
      node ?? (node = composeEmptyNode(ctx, token.offset, void 0, null, props, onError));
      if (anchor && node.anchor === "")
        onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
      if (atKey && ctx.options.stringKeys && (!identity.isScalar(node) || typeof node.value !== "string" || node.tag && node.tag !== "tag:yaml.org,2002:str")) {
        const msg = "With stringKeys, all keys must be strings";
        onError(tag ?? token, "NON_STRING_KEY", msg);
      }
      if (spaceBefore)
        node.spaceBefore = true;
      if (comment) {
        if (token.type === "scalar" && token.source === "")
          node.comment = comment;
        else
          node.commentBefore = comment;
      }
      if (ctx.options.keepSourceTokens && isSrcToken)
        node.srcToken = token;
      return node;
    }
    function composeEmptyNode(ctx, offset, before, pos, { spaceBefore, comment, anchor, tag, end }, onError) {
      const token = {
        type: "scalar",
        offset: utilEmptyScalarPosition.emptyScalarPosition(offset, before, pos),
        indent: -1,
        source: ""
      };
      const node = composeScalar.composeScalar(ctx, token, tag, onError);
      if (anchor) {
        node.anchor = anchor.source.substring(1);
        if (node.anchor === "")
          onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
      }
      if (spaceBefore)
        node.spaceBefore = true;
      if (comment) {
        node.comment = comment;
        node.range[2] = end;
      }
      return node;
    }
    function composeAlias({ options }, { offset, source, end }, onError) {
      const alias = new Alias.Alias(source.substring(1));
      if (alias.source === "")
        onError(offset, "BAD_ALIAS", "Alias cannot be an empty string");
      if (alias.source.endsWith(":"))
        onError(offset + source.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
      const valueEnd = offset + source.length;
      const re = resolveEnd.resolveEnd(end, valueEnd, options.strict, onError);
      alias.range = [offset, valueEnd, re.offset];
      if (re.comment)
        alias.comment = re.comment;
      return alias;
    }
    exports.composeEmptyNode = composeEmptyNode;
    exports.composeNode = composeNode;
  }
});

// node_modules/yaml/dist/compose/compose-doc.js
var require_compose_doc = __commonJS({
  "node_modules/yaml/dist/compose/compose-doc.js"(exports) {
    "use strict";
    var Document = require_Document();
    var composeNode = require_compose_node();
    var resolveEnd = require_resolve_end();
    var resolveProps = require_resolve_props();
    function composeDoc(options, directives, { offset, start, value, end }, onError) {
      const opts = Object.assign({ _directives: directives }, options);
      const doc = new Document.Document(void 0, opts);
      const ctx = {
        atKey: false,
        atRoot: true,
        directives: doc.directives,
        options: doc.options,
        schema: doc.schema
      };
      const props = resolveProps.resolveProps(start, {
        indicator: "doc-start",
        next: value ?? end?.[0],
        offset,
        onError,
        parentIndent: 0,
        startOnNewline: true
      });
      if (props.found) {
        doc.directives.docStart = true;
        if (value && (value.type === "block-map" || value.type === "block-seq") && !props.hasNewline)
          onError(props.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker");
      }
      doc.contents = value ? composeNode.composeNode(ctx, value, props, onError) : composeNode.composeEmptyNode(ctx, props.end, start, null, props, onError);
      const contentEnd = doc.contents.range[2];
      const re = resolveEnd.resolveEnd(end, contentEnd, false, onError);
      if (re.comment)
        doc.comment = re.comment;
      doc.range = [offset, contentEnd, re.offset];
      return doc;
    }
    exports.composeDoc = composeDoc;
  }
});

// node_modules/yaml/dist/compose/composer.js
var require_composer = __commonJS({
  "node_modules/yaml/dist/compose/composer.js"(exports) {
    "use strict";
    var node_process = __require("process");
    var directives = require_directives();
    var Document = require_Document();
    var errors = require_errors();
    var identity = require_identity();
    var composeDoc = require_compose_doc();
    var resolveEnd = require_resolve_end();
    function getErrorPos(src) {
      if (typeof src === "number")
        return [src, src + 1];
      if (Array.isArray(src))
        return src.length === 2 ? src : [src[0], src[1]];
      const { offset, source } = src;
      return [offset, offset + (typeof source === "string" ? source.length : 1)];
    }
    function parsePrelude(prelude) {
      let comment = "";
      let atComment = false;
      let afterEmptyLine = false;
      for (let i = 0; i < prelude.length; ++i) {
        const source = prelude[i];
        switch (source[0]) {
          case "#":
            comment += (comment === "" ? "" : afterEmptyLine ? "\n\n" : "\n") + (source.substring(1) || " ");
            atComment = true;
            afterEmptyLine = false;
            break;
          case "%":
            if (prelude[i + 1]?.[0] !== "#")
              i += 1;
            atComment = false;
            break;
          default:
            if (!atComment)
              afterEmptyLine = true;
            atComment = false;
        }
      }
      return { comment, afterEmptyLine };
    }
    var Composer = class {
      constructor(options = {}) {
        this.doc = null;
        this.atDirectives = false;
        this.prelude = [];
        this.errors = [];
        this.warnings = [];
        this.onError = (source, code, message, warning) => {
          const pos = getErrorPos(source);
          if (warning)
            this.warnings.push(new errors.YAMLWarning(pos, code, message));
          else
            this.errors.push(new errors.YAMLParseError(pos, code, message));
        };
        this.directives = new directives.Directives({ version: options.version || "1.2" });
        this.options = options;
      }
      decorate(doc, afterDoc) {
        const { comment, afterEmptyLine } = parsePrelude(this.prelude);
        if (comment) {
          const dc = doc.contents;
          if (afterDoc) {
            doc.comment = doc.comment ? `${doc.comment}
${comment}` : comment;
          } else if (afterEmptyLine || doc.directives.docStart || !dc) {
            doc.commentBefore = comment;
          } else if (identity.isCollection(dc) && !dc.flow && dc.items.length > 0) {
            let it = dc.items[0];
            if (identity.isPair(it))
              it = it.key;
            const cb = it.commentBefore;
            it.commentBefore = cb ? `${comment}
${cb}` : comment;
          } else {
            const cb = dc.commentBefore;
            dc.commentBefore = cb ? `${comment}
${cb}` : comment;
          }
        }
        if (afterDoc) {
          for (let i = 0; i < this.errors.length; ++i)
            doc.errors.push(this.errors[i]);
          for (let i = 0; i < this.warnings.length; ++i)
            doc.warnings.push(this.warnings[i]);
        } else {
          doc.errors = this.errors;
          doc.warnings = this.warnings;
        }
        this.prelude = [];
        this.errors = [];
        this.warnings = [];
      }
      /**
       * Current stream status information.
       *
       * Mostly useful at the end of input for an empty stream.
       */
      streamInfo() {
        return {
          comment: parsePrelude(this.prelude).comment,
          directives: this.directives,
          errors: this.errors,
          warnings: this.warnings
        };
      }
      /**
       * Compose tokens into documents.
       *
       * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
       * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
       */
      *compose(tokens, forceDoc = false, endOffset = -1) {
        for (const token of tokens)
          yield* this.next(token);
        yield* this.end(forceDoc, endOffset);
      }
      /** Advance the composer by one CST token. */
      *next(token) {
        if (node_process.env.LOG_STREAM)
          console.dir(token, { depth: null });
        switch (token.type) {
          case "directive":
            this.directives.add(token.source, (offset, message, warning) => {
              const pos = getErrorPos(token);
              pos[0] += offset;
              this.onError(pos, "BAD_DIRECTIVE", message, warning);
            });
            this.prelude.push(token.source);
            this.atDirectives = true;
            break;
          case "document": {
            const doc = composeDoc.composeDoc(this.options, this.directives, token, this.onError);
            if (this.atDirectives && !doc.directives.docStart)
              this.onError(token, "MISSING_CHAR", "Missing directives-end/doc-start indicator line");
            this.decorate(doc, false);
            if (this.doc)
              yield this.doc;
            this.doc = doc;
            this.atDirectives = false;
            break;
          }
          case "byte-order-mark":
          case "space":
            break;
          case "comment":
          case "newline":
            this.prelude.push(token.source);
            break;
          case "error": {
            const msg = token.source ? `${token.message}: ${JSON.stringify(token.source)}` : token.message;
            const error = new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg);
            if (this.atDirectives || !this.doc)
              this.errors.push(error);
            else
              this.doc.errors.push(error);
            break;
          }
          case "doc-end": {
            if (!this.doc) {
              const msg = "Unexpected doc-end without preceding document";
              this.errors.push(new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg));
              break;
            }
            this.doc.directives.docEnd = true;
            const end = resolveEnd.resolveEnd(token.end, token.offset + token.source.length, this.doc.options.strict, this.onError);
            this.decorate(this.doc, true);
            if (end.comment) {
              const dc = this.doc.comment;
              this.doc.comment = dc ? `${dc}
${end.comment}` : end.comment;
            }
            this.doc.range[2] = end.offset;
            break;
          }
          default:
            this.errors.push(new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", `Unsupported token ${token.type}`));
        }
      }
      /**
       * Call at end of input to yield any remaining document.
       *
       * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
       * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
       */
      *end(forceDoc = false, endOffset = -1) {
        if (this.doc) {
          this.decorate(this.doc, true);
          yield this.doc;
          this.doc = null;
        } else if (forceDoc) {
          const opts = Object.assign({ _directives: this.directives }, this.options);
          const doc = new Document.Document(void 0, opts);
          if (this.atDirectives)
            this.onError(endOffset, "MISSING_CHAR", "Missing directives-end indicator line");
          doc.range = [0, endOffset, endOffset];
          this.decorate(doc, false);
          yield doc;
        }
      }
    };
    exports.Composer = Composer;
  }
});

// node_modules/yaml/dist/parse/cst-scalar.js
var require_cst_scalar = __commonJS({
  "node_modules/yaml/dist/parse/cst-scalar.js"(exports) {
    "use strict";
    var resolveBlockScalar = require_resolve_block_scalar();
    var resolveFlowScalar = require_resolve_flow_scalar();
    var errors = require_errors();
    var stringifyString = require_stringifyString();
    function resolveAsScalar(token, strict = true, onError) {
      if (token) {
        const _onError = (pos, code, message) => {
          const offset = typeof pos === "number" ? pos : Array.isArray(pos) ? pos[0] : pos.offset;
          if (onError)
            onError(offset, code, message);
          else
            throw new errors.YAMLParseError([offset, offset + 1], code, message);
        };
        switch (token.type) {
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return resolveFlowScalar.resolveFlowScalar(token, strict, _onError);
          case "block-scalar":
            return resolveBlockScalar.resolveBlockScalar({ options: { strict } }, token, _onError);
        }
      }
      return null;
    }
    function createScalarToken(value, context) {
      const { implicitKey = false, indent, inFlow = false, offset = -1, type = "PLAIN" } = context;
      const source = stringifyString.stringifyString({ type, value }, {
        implicitKey,
        indent: indent > 0 ? " ".repeat(indent) : "",
        inFlow,
        options: { blockQuote: true, lineWidth: -1 }
      });
      const end = context.end ?? [
        { type: "newline", offset: -1, indent, source: "\n" }
      ];
      switch (source[0]) {
        case "|":
        case ">": {
          const he = source.indexOf("\n");
          const head = source.substring(0, he);
          const body = source.substring(he + 1) + "\n";
          const props = [
            { type: "block-scalar-header", offset, indent, source: head }
          ];
          if (!addEndtoBlockProps(props, end))
            props.push({ type: "newline", offset: -1, indent, source: "\n" });
          return { type: "block-scalar", offset, indent, props, source: body };
        }
        case '"':
          return { type: "double-quoted-scalar", offset, indent, source, end };
        case "'":
          return { type: "single-quoted-scalar", offset, indent, source, end };
        default:
          return { type: "scalar", offset, indent, source, end };
      }
    }
    function setScalarValue(token, value, context = {}) {
      let { afterKey = false, implicitKey = false, inFlow = false, type } = context;
      let indent = "indent" in token ? token.indent : null;
      if (afterKey && typeof indent === "number")
        indent += 2;
      if (!type)
        switch (token.type) {
          case "single-quoted-scalar":
            type = "QUOTE_SINGLE";
            break;
          case "double-quoted-scalar":
            type = "QUOTE_DOUBLE";
            break;
          case "block-scalar": {
            const header = token.props[0];
            if (header.type !== "block-scalar-header")
              throw new Error("Invalid block scalar header");
            type = header.source[0] === ">" ? "BLOCK_FOLDED" : "BLOCK_LITERAL";
            break;
          }
          default:
            type = "PLAIN";
        }
      const source = stringifyString.stringifyString({ type, value }, {
        implicitKey: implicitKey || indent === null,
        indent: indent !== null && indent > 0 ? " ".repeat(indent) : "",
        inFlow,
        options: { blockQuote: true, lineWidth: -1 }
      });
      switch (source[0]) {
        case "|":
        case ">":
          setBlockScalarValue(token, source);
          break;
        case '"':
          setFlowScalarValue(token, source, "double-quoted-scalar");
          break;
        case "'":
          setFlowScalarValue(token, source, "single-quoted-scalar");
          break;
        default:
          setFlowScalarValue(token, source, "scalar");
      }
    }
    function setBlockScalarValue(token, source) {
      const he = source.indexOf("\n");
      const head = source.substring(0, he);
      const body = source.substring(he + 1) + "\n";
      if (token.type === "block-scalar") {
        const header = token.props[0];
        if (header.type !== "block-scalar-header")
          throw new Error("Invalid block scalar header");
        header.source = head;
        token.source = body;
      } else {
        const { offset } = token;
        const indent = "indent" in token ? token.indent : -1;
        const props = [
          { type: "block-scalar-header", offset, indent, source: head }
        ];
        if (!addEndtoBlockProps(props, "end" in token ? token.end : void 0))
          props.push({ type: "newline", offset: -1, indent, source: "\n" });
        for (const key of Object.keys(token))
          if (key !== "type" && key !== "offset")
            delete token[key];
        Object.assign(token, { type: "block-scalar", indent, props, source: body });
      }
    }
    function addEndtoBlockProps(props, end) {
      if (end)
        for (const st of end)
          switch (st.type) {
            case "space":
            case "comment":
              props.push(st);
              break;
            case "newline":
              props.push(st);
              return true;
          }
      return false;
    }
    function setFlowScalarValue(token, source, type) {
      switch (token.type) {
        case "scalar":
        case "double-quoted-scalar":
        case "single-quoted-scalar":
          token.type = type;
          token.source = source;
          break;
        case "block-scalar": {
          const end = token.props.slice(1);
          let oa = source.length;
          if (token.props[0].type === "block-scalar-header")
            oa -= token.props[0].source.length;
          for (const tok of end)
            tok.offset += oa;
          delete token.props;
          Object.assign(token, { type, source, end });
          break;
        }
        case "block-map":
        case "block-seq": {
          const offset = token.offset + source.length;
          const nl = { type: "newline", offset, indent: token.indent, source: "\n" };
          delete token.items;
          Object.assign(token, { type, source, end: [nl] });
          break;
        }
        default: {
          const indent = "indent" in token ? token.indent : -1;
          const end = "end" in token && Array.isArray(token.end) ? token.end.filter((st) => st.type === "space" || st.type === "comment" || st.type === "newline") : [];
          for (const key of Object.keys(token))
            if (key !== "type" && key !== "offset")
              delete token[key];
          Object.assign(token, { type, indent, source, end });
        }
      }
    }
    exports.createScalarToken = createScalarToken;
    exports.resolveAsScalar = resolveAsScalar;
    exports.setScalarValue = setScalarValue;
  }
});

// node_modules/yaml/dist/parse/cst-stringify.js
var require_cst_stringify = __commonJS({
  "node_modules/yaml/dist/parse/cst-stringify.js"(exports) {
    "use strict";
    var stringify = (cst) => "type" in cst ? stringifyToken(cst) : stringifyItem(cst);
    function stringifyToken(token) {
      switch (token.type) {
        case "block-scalar": {
          let res = "";
          for (const tok of token.props)
            res += stringifyToken(tok);
          return res + token.source;
        }
        case "block-map":
        case "block-seq": {
          let res = "";
          for (const item of token.items)
            res += stringifyItem(item);
          return res;
        }
        case "flow-collection": {
          let res = token.start.source;
          for (const item of token.items)
            res += stringifyItem(item);
          for (const st of token.end)
            res += st.source;
          return res;
        }
        case "document": {
          let res = stringifyItem(token);
          if (token.end)
            for (const st of token.end)
              res += st.source;
          return res;
        }
        default: {
          let res = token.source;
          if ("end" in token && token.end)
            for (const st of token.end)
              res += st.source;
          return res;
        }
      }
    }
    function stringifyItem({ start, key, sep, value }) {
      let res = "";
      for (const st of start)
        res += st.source;
      if (key)
        res += stringifyToken(key);
      if (sep)
        for (const st of sep)
          res += st.source;
      if (value)
        res += stringifyToken(value);
      return res;
    }
    exports.stringify = stringify;
  }
});

// node_modules/yaml/dist/parse/cst-visit.js
var require_cst_visit = __commonJS({
  "node_modules/yaml/dist/parse/cst-visit.js"(exports) {
    "use strict";
    var BREAK = /* @__PURE__ */ Symbol("break visit");
    var SKIP = /* @__PURE__ */ Symbol("skip children");
    var REMOVE = /* @__PURE__ */ Symbol("remove item");
    function visit(cst, visitor) {
      if ("type" in cst && cst.type === "document")
        cst = { start: cst.start, value: cst.value };
      _visit(Object.freeze([]), cst, visitor);
    }
    visit.BREAK = BREAK;
    visit.SKIP = SKIP;
    visit.REMOVE = REMOVE;
    visit.itemAtPath = (cst, path) => {
      let item = cst;
      for (const [field, index] of path) {
        const tok = item?.[field];
        if (tok && "items" in tok) {
          item = tok.items[index];
        } else
          return void 0;
      }
      return item;
    };
    visit.parentCollection = (cst, path) => {
      const parent = visit.itemAtPath(cst, path.slice(0, -1));
      const field = path[path.length - 1][0];
      const coll = parent?.[field];
      if (coll && "items" in coll)
        return coll;
      throw new Error("Parent collection not found");
    };
    function _visit(path, item, visitor) {
      let ctrl = visitor(item, path);
      if (typeof ctrl === "symbol")
        return ctrl;
      for (const field of ["key", "value"]) {
        const token = item[field];
        if (token && "items" in token) {
          for (let i = 0; i < token.items.length; ++i) {
            const ci = _visit(Object.freeze(path.concat([[field, i]])), token.items[i], visitor);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              token.items.splice(i, 1);
              i -= 1;
            }
          }
          if (typeof ctrl === "function" && field === "key")
            ctrl = ctrl(item, path);
        }
      }
      return typeof ctrl === "function" ? ctrl(item, path) : ctrl;
    }
    exports.visit = visit;
  }
});

// node_modules/yaml/dist/parse/cst.js
var require_cst = __commonJS({
  "node_modules/yaml/dist/parse/cst.js"(exports) {
    "use strict";
    var cstScalar = require_cst_scalar();
    var cstStringify = require_cst_stringify();
    var cstVisit = require_cst_visit();
    var BOM = "\uFEFF";
    var DOCUMENT = "";
    var FLOW_END = "";
    var SCALAR = "";
    var isCollection = (token) => !!token && "items" in token;
    var isScalar = (token) => !!token && (token.type === "scalar" || token.type === "single-quoted-scalar" || token.type === "double-quoted-scalar" || token.type === "block-scalar");
    function prettyToken(token) {
      switch (token) {
        case BOM:
          return "<BOM>";
        case DOCUMENT:
          return "<DOC>";
        case FLOW_END:
          return "<FLOW_END>";
        case SCALAR:
          return "<SCALAR>";
        default:
          return JSON.stringify(token);
      }
    }
    function tokenType(source) {
      switch (source) {
        case BOM:
          return "byte-order-mark";
        case DOCUMENT:
          return "doc-mode";
        case FLOW_END:
          return "flow-error-end";
        case SCALAR:
          return "scalar";
        case "---":
          return "doc-start";
        case "...":
          return "doc-end";
        case "":
        case "\n":
        case "\r\n":
          return "newline";
        case "-":
          return "seq-item-ind";
        case "?":
          return "explicit-key-ind";
        case ":":
          return "map-value-ind";
        case "{":
          return "flow-map-start";
        case "}":
          return "flow-map-end";
        case "[":
          return "flow-seq-start";
        case "]":
          return "flow-seq-end";
        case ",":
          return "comma";
      }
      switch (source[0]) {
        case " ":
        case "	":
          return "space";
        case "#":
          return "comment";
        case "%":
          return "directive-line";
        case "*":
          return "alias";
        case "&":
          return "anchor";
        case "!":
          return "tag";
        case "'":
          return "single-quoted-scalar";
        case '"':
          return "double-quoted-scalar";
        case "|":
        case ">":
          return "block-scalar-header";
      }
      return null;
    }
    exports.createScalarToken = cstScalar.createScalarToken;
    exports.resolveAsScalar = cstScalar.resolveAsScalar;
    exports.setScalarValue = cstScalar.setScalarValue;
    exports.stringify = cstStringify.stringify;
    exports.visit = cstVisit.visit;
    exports.BOM = BOM;
    exports.DOCUMENT = DOCUMENT;
    exports.FLOW_END = FLOW_END;
    exports.SCALAR = SCALAR;
    exports.isCollection = isCollection;
    exports.isScalar = isScalar;
    exports.prettyToken = prettyToken;
    exports.tokenType = tokenType;
  }
});

// node_modules/yaml/dist/parse/lexer.js
var require_lexer = __commonJS({
  "node_modules/yaml/dist/parse/lexer.js"(exports) {
    "use strict";
    var cst = require_cst();
    function isEmpty(ch) {
      switch (ch) {
        case void 0:
        case " ":
        case "\n":
        case "\r":
        case "	":
          return true;
        default:
          return false;
      }
    }
    var hexDigits = new Set("0123456789ABCDEFabcdef");
    var tagChars = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()");
    var flowIndicatorChars = new Set(",[]{}");
    var invalidAnchorChars = new Set(" ,[]{}\n\r	");
    var isNotAnchorChar = (ch) => !ch || invalidAnchorChars.has(ch);
    var Lexer = class {
      constructor() {
        this.atEnd = false;
        this.blockScalarIndent = -1;
        this.blockScalarKeep = false;
        this.buffer = "";
        this.flowKey = false;
        this.flowLevel = 0;
        this.indentNext = 0;
        this.indentValue = 0;
        this.lineEndPos = null;
        this.next = null;
        this.pos = 0;
      }
      /**
       * Generate YAML tokens from the `source` string. If `incomplete`,
       * a part of the last line may be left as a buffer for the next call.
       *
       * @returns A generator of lexical tokens
       */
      *lex(source, incomplete = false) {
        if (source) {
          if (typeof source !== "string")
            throw TypeError("source is not a string");
          this.buffer = this.buffer ? this.buffer + source : source;
          this.lineEndPos = null;
        }
        this.atEnd = !incomplete;
        let next = this.next ?? "stream";
        while (next && (incomplete || this.hasChars(1)))
          next = yield* this.parseNext(next);
      }
      atLineEnd() {
        let i = this.pos;
        let ch = this.buffer[i];
        while (ch === " " || ch === "	")
          ch = this.buffer[++i];
        if (!ch || ch === "#" || ch === "\n")
          return true;
        if (ch === "\r")
          return this.buffer[i + 1] === "\n";
        return false;
      }
      charAt(n) {
        return this.buffer[this.pos + n];
      }
      continueScalar(offset) {
        let ch = this.buffer[offset];
        if (this.indentNext > 0) {
          let indent = 0;
          while (ch === " ")
            ch = this.buffer[++indent + offset];
          if (ch === "\r") {
            const next = this.buffer[indent + offset + 1];
            if (next === "\n" || !next && !this.atEnd)
              return offset + indent + 1;
          }
          return ch === "\n" || indent >= this.indentNext || !ch && !this.atEnd ? offset + indent : -1;
        }
        if (ch === "-" || ch === ".") {
          const dt = this.buffer.substr(offset, 3);
          if ((dt === "---" || dt === "...") && isEmpty(this.buffer[offset + 3]))
            return -1;
        }
        return offset;
      }
      getLine() {
        let end = this.lineEndPos;
        if (typeof end !== "number" || end !== -1 && end < this.pos) {
          end = this.buffer.indexOf("\n", this.pos);
          this.lineEndPos = end;
        }
        if (end === -1)
          return this.atEnd ? this.buffer.substring(this.pos) : null;
        if (this.buffer[end - 1] === "\r")
          end -= 1;
        return this.buffer.substring(this.pos, end);
      }
      hasChars(n) {
        return this.pos + n <= this.buffer.length;
      }
      setNext(state) {
        this.buffer = this.buffer.substring(this.pos);
        this.pos = 0;
        this.lineEndPos = null;
        this.next = state;
        return null;
      }
      peek(n) {
        return this.buffer.substr(this.pos, n);
      }
      *parseNext(next) {
        switch (next) {
          case "stream":
            return yield* this.parseStream();
          case "line-start":
            return yield* this.parseLineStart();
          case "block-start":
            return yield* this.parseBlockStart();
          case "doc":
            return yield* this.parseDocument();
          case "flow":
            return yield* this.parseFlowCollection();
          case "quoted-scalar":
            return yield* this.parseQuotedScalar();
          case "block-scalar":
            return yield* this.parseBlockScalar();
          case "plain-scalar":
            return yield* this.parsePlainScalar();
        }
      }
      *parseStream() {
        let line = this.getLine();
        if (line === null)
          return this.setNext("stream");
        if (line[0] === cst.BOM) {
          yield* this.pushCount(1);
          line = line.substring(1);
        }
        if (line[0] === "%") {
          let dirEnd = line.length;
          let cs = line.indexOf("#");
          while (cs !== -1) {
            const ch = line[cs - 1];
            if (ch === " " || ch === "	") {
              dirEnd = cs - 1;
              break;
            } else {
              cs = line.indexOf("#", cs + 1);
            }
          }
          while (true) {
            const ch = line[dirEnd - 1];
            if (ch === " " || ch === "	")
              dirEnd -= 1;
            else
              break;
          }
          const n = (yield* this.pushCount(dirEnd)) + (yield* this.pushSpaces(true));
          yield* this.pushCount(line.length - n);
          this.pushNewline();
          return "stream";
        }
        if (this.atLineEnd()) {
          const sp = yield* this.pushSpaces(true);
          yield* this.pushCount(line.length - sp);
          yield* this.pushNewline();
          return "stream";
        }
        yield cst.DOCUMENT;
        return yield* this.parseLineStart();
      }
      *parseLineStart() {
        const ch = this.charAt(0);
        if (!ch && !this.atEnd)
          return this.setNext("line-start");
        if (ch === "-" || ch === ".") {
          if (!this.atEnd && !this.hasChars(4))
            return this.setNext("line-start");
          const s = this.peek(3);
          if ((s === "---" || s === "...") && isEmpty(this.charAt(3))) {
            yield* this.pushCount(3);
            this.indentValue = 0;
            this.indentNext = 0;
            return s === "---" ? "doc" : "stream";
          }
        }
        this.indentValue = yield* this.pushSpaces(false);
        if (this.indentNext > this.indentValue && !isEmpty(this.charAt(1)))
          this.indentNext = this.indentValue;
        return yield* this.parseBlockStart();
      }
      *parseBlockStart() {
        const [ch0, ch1] = this.peek(2);
        if (!ch1 && !this.atEnd)
          return this.setNext("block-start");
        if ((ch0 === "-" || ch0 === "?" || ch0 === ":") && isEmpty(ch1)) {
          const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
          this.indentNext = this.indentValue + 1;
          this.indentValue += n;
          return "block-start";
        }
        return "doc";
      }
      *parseDocument() {
        yield* this.pushSpaces(true);
        const line = this.getLine();
        if (line === null)
          return this.setNext("doc");
        let n = yield* this.pushIndicators();
        switch (line[n]) {
          case "#":
            yield* this.pushCount(line.length - n);
          // fallthrough
          case void 0:
            yield* this.pushNewline();
            return yield* this.parseLineStart();
          case "{":
          case "[":
            yield* this.pushCount(1);
            this.flowKey = false;
            this.flowLevel = 1;
            return "flow";
          case "}":
          case "]":
            yield* this.pushCount(1);
            return "doc";
          case "*":
            yield* this.pushUntil(isNotAnchorChar);
            return "doc";
          case '"':
          case "'":
            return yield* this.parseQuotedScalar();
          case "|":
          case ">":
            n += yield* this.parseBlockScalarHeader();
            n += yield* this.pushSpaces(true);
            yield* this.pushCount(line.length - n);
            yield* this.pushNewline();
            return yield* this.parseBlockScalar();
          default:
            return yield* this.parsePlainScalar();
        }
      }
      *parseFlowCollection() {
        let nl, sp;
        let indent = -1;
        do {
          nl = yield* this.pushNewline();
          if (nl > 0) {
            sp = yield* this.pushSpaces(false);
            this.indentValue = indent = sp;
          } else {
            sp = 0;
          }
          sp += yield* this.pushSpaces(true);
        } while (nl + sp > 0);
        const line = this.getLine();
        if (line === null)
          return this.setNext("flow");
        if (indent !== -1 && indent < this.indentNext && line[0] !== "#" || indent === 0 && (line.startsWith("---") || line.startsWith("...")) && isEmpty(line[3])) {
          const atFlowEndMarker = indent === this.indentNext - 1 && this.flowLevel === 1 && (line[0] === "]" || line[0] === "}");
          if (!atFlowEndMarker) {
            this.flowLevel = 0;
            yield cst.FLOW_END;
            return yield* this.parseLineStart();
          }
        }
        let n = 0;
        while (line[n] === ",") {
          n += yield* this.pushCount(1);
          n += yield* this.pushSpaces(true);
          this.flowKey = false;
        }
        n += yield* this.pushIndicators();
        switch (line[n]) {
          case void 0:
            return "flow";
          case "#":
            yield* this.pushCount(line.length - n);
            return "flow";
          case "{":
          case "[":
            yield* this.pushCount(1);
            this.flowKey = false;
            this.flowLevel += 1;
            return "flow";
          case "}":
          case "]":
            yield* this.pushCount(1);
            this.flowKey = true;
            this.flowLevel -= 1;
            return this.flowLevel ? "flow" : "doc";
          case "*":
            yield* this.pushUntil(isNotAnchorChar);
            return "flow";
          case '"':
          case "'":
            this.flowKey = true;
            return yield* this.parseQuotedScalar();
          case ":": {
            const next = this.charAt(1);
            if (this.flowKey || isEmpty(next) || next === ",") {
              this.flowKey = false;
              yield* this.pushCount(1);
              yield* this.pushSpaces(true);
              return "flow";
            }
          }
          // fallthrough
          default:
            this.flowKey = false;
            return yield* this.parsePlainScalar();
        }
      }
      *parseQuotedScalar() {
        const quote = this.charAt(0);
        let end = this.buffer.indexOf(quote, this.pos + 1);
        if (quote === "'") {
          while (end !== -1 && this.buffer[end + 1] === "'")
            end = this.buffer.indexOf("'", end + 2);
        } else {
          while (end !== -1) {
            let n = 0;
            while (this.buffer[end - 1 - n] === "\\")
              n += 1;
            if (n % 2 === 0)
              break;
            end = this.buffer.indexOf('"', end + 1);
          }
        }
        const qb = this.buffer.substring(0, end);
        let nl = qb.indexOf("\n", this.pos);
        if (nl !== -1) {
          while (nl !== -1) {
            const cs = this.continueScalar(nl + 1);
            if (cs === -1)
              break;
            nl = qb.indexOf("\n", cs);
          }
          if (nl !== -1) {
            end = nl - (qb[nl - 1] === "\r" ? 2 : 1);
          }
        }
        if (end === -1) {
          if (!this.atEnd)
            return this.setNext("quoted-scalar");
          end = this.buffer.length;
        }
        yield* this.pushToIndex(end + 1, false);
        return this.flowLevel ? "flow" : "doc";
      }
      *parseBlockScalarHeader() {
        this.blockScalarIndent = -1;
        this.blockScalarKeep = false;
        let i = this.pos;
        while (true) {
          const ch = this.buffer[++i];
          if (ch === "+")
            this.blockScalarKeep = true;
          else if (ch > "0" && ch <= "9")
            this.blockScalarIndent = Number(ch) - 1;
          else if (ch !== "-")
            break;
        }
        return yield* this.pushUntil((ch) => isEmpty(ch) || ch === "#");
      }
      *parseBlockScalar() {
        let nl = this.pos - 1;
        let indent = 0;
        let ch;
        loop: for (let i2 = this.pos; ch = this.buffer[i2]; ++i2) {
          switch (ch) {
            case " ":
              indent += 1;
              break;
            case "\n":
              nl = i2;
              indent = 0;
              break;
            case "\r": {
              const next = this.buffer[i2 + 1];
              if (!next && !this.atEnd)
                return this.setNext("block-scalar");
              if (next === "\n")
                break;
            }
            // fallthrough
            default:
              break loop;
          }
        }
        if (!ch && !this.atEnd)
          return this.setNext("block-scalar");
        if (indent >= this.indentNext) {
          if (this.blockScalarIndent === -1)
            this.indentNext = indent;
          else {
            this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
          }
          do {
            const cs = this.continueScalar(nl + 1);
            if (cs === -1)
              break;
            nl = this.buffer.indexOf("\n", cs);
          } while (nl !== -1);
          if (nl === -1) {
            if (!this.atEnd)
              return this.setNext("block-scalar");
            nl = this.buffer.length;
          }
        }
        let i = nl + 1;
        ch = this.buffer[i];
        while (ch === " ")
          ch = this.buffer[++i];
        if (ch === "	") {
          while (ch === "	" || ch === " " || ch === "\r" || ch === "\n")
            ch = this.buffer[++i];
          nl = i - 1;
        } else if (!this.blockScalarKeep) {
          do {
            let i2 = nl - 1;
            let ch2 = this.buffer[i2];
            if (ch2 === "\r")
              ch2 = this.buffer[--i2];
            const lastChar = i2;
            while (ch2 === " ")
              ch2 = this.buffer[--i2];
            if (ch2 === "\n" && i2 >= this.pos && i2 + 1 + indent > lastChar)
              nl = i2;
            else
              break;
          } while (true);
        }
        yield cst.SCALAR;
        yield* this.pushToIndex(nl + 1, true);
        return yield* this.parseLineStart();
      }
      *parsePlainScalar() {
        const inFlow = this.flowLevel > 0;
        let end = this.pos - 1;
        let i = this.pos - 1;
        let ch;
        while (ch = this.buffer[++i]) {
          if (ch === ":") {
            const next = this.buffer[i + 1];
            if (isEmpty(next) || inFlow && flowIndicatorChars.has(next))
              break;
            end = i;
          } else if (isEmpty(ch)) {
            let next = this.buffer[i + 1];
            if (ch === "\r") {
              if (next === "\n") {
                i += 1;
                ch = "\n";
                next = this.buffer[i + 1];
              } else
                end = i;
            }
            if (next === "#" || inFlow && flowIndicatorChars.has(next))
              break;
            if (ch === "\n") {
              const cs = this.continueScalar(i + 1);
              if (cs === -1)
                break;
              i = Math.max(i, cs - 2);
            }
          } else {
            if (inFlow && flowIndicatorChars.has(ch))
              break;
            end = i;
          }
        }
        if (!ch && !this.atEnd)
          return this.setNext("plain-scalar");
        yield cst.SCALAR;
        yield* this.pushToIndex(end + 1, true);
        return inFlow ? "flow" : "doc";
      }
      *pushCount(n) {
        if (n > 0) {
          yield this.buffer.substr(this.pos, n);
          this.pos += n;
          return n;
        }
        return 0;
      }
      *pushToIndex(i, allowEmpty) {
        const s = this.buffer.slice(this.pos, i);
        if (s) {
          yield s;
          this.pos += s.length;
          return s.length;
        } else if (allowEmpty)
          yield "";
        return 0;
      }
      *pushIndicators() {
        let n = 0;
        loop: while (true) {
          switch (this.charAt(0)) {
            case "!":
              n += yield* this.pushTag();
              n += yield* this.pushSpaces(true);
              continue loop;
            case "&":
              n += yield* this.pushUntil(isNotAnchorChar);
              n += yield* this.pushSpaces(true);
              continue loop;
            case "-":
            // this is an error
            case "?":
            // this is an error outside flow collections
            case ":": {
              const inFlow = this.flowLevel > 0;
              const ch1 = this.charAt(1);
              if (isEmpty(ch1) || inFlow && flowIndicatorChars.has(ch1)) {
                if (!inFlow)
                  this.indentNext = this.indentValue + 1;
                else if (this.flowKey)
                  this.flowKey = false;
                n += yield* this.pushCount(1);
                n += yield* this.pushSpaces(true);
                continue loop;
              }
            }
          }
          break loop;
        }
        return n;
      }
      *pushTag() {
        if (this.charAt(1) === "<") {
          let i = this.pos + 2;
          let ch = this.buffer[i];
          while (!isEmpty(ch) && ch !== ">")
            ch = this.buffer[++i];
          return yield* this.pushToIndex(ch === ">" ? i + 1 : i, false);
        } else {
          let i = this.pos + 1;
          let ch = this.buffer[i];
          while (ch) {
            if (tagChars.has(ch))
              ch = this.buffer[++i];
            else if (ch === "%" && hexDigits.has(this.buffer[i + 1]) && hexDigits.has(this.buffer[i + 2])) {
              ch = this.buffer[i += 3];
            } else
              break;
          }
          return yield* this.pushToIndex(i, false);
        }
      }
      *pushNewline() {
        const ch = this.buffer[this.pos];
        if (ch === "\n")
          return yield* this.pushCount(1);
        else if (ch === "\r" && this.charAt(1) === "\n")
          return yield* this.pushCount(2);
        else
          return 0;
      }
      *pushSpaces(allowTabs) {
        let i = this.pos - 1;
        let ch;
        do {
          ch = this.buffer[++i];
        } while (ch === " " || allowTabs && ch === "	");
        const n = i - this.pos;
        if (n > 0) {
          yield this.buffer.substr(this.pos, n);
          this.pos = i;
        }
        return n;
      }
      *pushUntil(test) {
        let i = this.pos;
        let ch = this.buffer[i];
        while (!test(ch))
          ch = this.buffer[++i];
        return yield* this.pushToIndex(i, false);
      }
    };
    exports.Lexer = Lexer;
  }
});

// node_modules/yaml/dist/parse/line-counter.js
var require_line_counter = __commonJS({
  "node_modules/yaml/dist/parse/line-counter.js"(exports) {
    "use strict";
    var LineCounter = class {
      constructor() {
        this.lineStarts = [];
        this.addNewLine = (offset) => this.lineStarts.push(offset);
        this.linePos = (offset) => {
          let low = 0;
          let high = this.lineStarts.length;
          while (low < high) {
            const mid = low + high >> 1;
            if (this.lineStarts[mid] < offset)
              low = mid + 1;
            else
              high = mid;
          }
          if (this.lineStarts[low] === offset)
            return { line: low + 1, col: 1 };
          if (low === 0)
            return { line: 0, col: offset };
          const start = this.lineStarts[low - 1];
          return { line: low, col: offset - start + 1 };
        };
      }
    };
    exports.LineCounter = LineCounter;
  }
});

// node_modules/yaml/dist/parse/parser.js
var require_parser = __commonJS({
  "node_modules/yaml/dist/parse/parser.js"(exports) {
    "use strict";
    var node_process = __require("process");
    var cst = require_cst();
    var lexer = require_lexer();
    function includesToken(list2, type) {
      for (let i = 0; i < list2.length; ++i)
        if (list2[i].type === type)
          return true;
      return false;
    }
    function findNonEmptyIndex(list2) {
      for (let i = 0; i < list2.length; ++i) {
        switch (list2[i].type) {
          case "space":
          case "comment":
          case "newline":
            break;
          default:
            return i;
        }
      }
      return -1;
    }
    function isFlowToken(token) {
      switch (token?.type) {
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
        case "flow-collection":
          return true;
        default:
          return false;
      }
    }
    function getPrevProps(parent) {
      switch (parent.type) {
        case "document":
          return parent.start;
        case "block-map": {
          const it = parent.items[parent.items.length - 1];
          return it.sep ?? it.start;
        }
        case "block-seq":
          return parent.items[parent.items.length - 1].start;
        /* istanbul ignore next should not happen */
        default:
          return [];
      }
    }
    function getFirstKeyStartProps(prev) {
      if (prev.length === 0)
        return [];
      let i = prev.length;
      loop: while (--i >= 0) {
        switch (prev[i].type) {
          case "doc-start":
          case "explicit-key-ind":
          case "map-value-ind":
          case "seq-item-ind":
          case "newline":
            break loop;
        }
      }
      while (prev[++i]?.type === "space") {
      }
      return prev.splice(i, prev.length);
    }
    function arrayPushArray(target, source) {
      if (source.length < 1e5)
        Array.prototype.push.apply(target, source);
      else
        for (let i = 0; i < source.length; ++i)
          target.push(source[i]);
    }
    function fixFlowSeqItems(fc) {
      if (fc.start.type === "flow-seq-start") {
        for (const it of fc.items) {
          if (it.sep && !it.value && !includesToken(it.start, "explicit-key-ind") && !includesToken(it.sep, "map-value-ind")) {
            if (it.key)
              it.value = it.key;
            delete it.key;
            if (isFlowToken(it.value)) {
              if (it.value.end)
                arrayPushArray(it.value.end, it.sep);
              else
                it.value.end = it.sep;
            } else
              arrayPushArray(it.start, it.sep);
            delete it.sep;
          }
        }
      }
    }
    var Parser = class {
      /**
       * @param onNewLine - If defined, called separately with the start position of
       *   each new line (in `parse()`, including the start of input).
       */
      constructor(onNewLine) {
        this.atNewLine = true;
        this.atScalar = false;
        this.indent = 0;
        this.offset = 0;
        this.onKeyLine = false;
        this.stack = [];
        this.source = "";
        this.type = "";
        this.lexer = new lexer.Lexer();
        this.onNewLine = onNewLine;
      }
      /**
       * Parse `source` as a YAML stream.
       * If `incomplete`, a part of the last line may be left as a buffer for the next call.
       *
       * Errors are not thrown, but yielded as `{ type: 'error', message }` tokens.
       *
       * @returns A generator of tokens representing each directive, document, and other structure.
       */
      *parse(source, incomplete = false) {
        if (this.onNewLine && this.offset === 0)
          this.onNewLine(0);
        for (const lexeme of this.lexer.lex(source, incomplete))
          yield* this.next(lexeme);
        if (!incomplete)
          yield* this.end();
      }
      /**
       * Advance the parser by the `source` of one lexical token.
       */
      *next(source) {
        this.source = source;
        if (node_process.env.LOG_TOKENS)
          console.log("|", cst.prettyToken(source));
        if (this.atScalar) {
          this.atScalar = false;
          yield* this.step();
          this.offset += source.length;
          return;
        }
        const type = cst.tokenType(source);
        if (!type) {
          const message = `Not a YAML token: ${source}`;
          yield* this.pop({ type: "error", offset: this.offset, message, source });
          this.offset += source.length;
        } else if (type === "scalar") {
          this.atNewLine = false;
          this.atScalar = true;
          this.type = "scalar";
        } else {
          this.type = type;
          yield* this.step();
          switch (type) {
            case "newline":
              this.atNewLine = true;
              this.indent = 0;
              if (this.onNewLine)
                this.onNewLine(this.offset + source.length);
              break;
            case "space":
              if (this.atNewLine && source[0] === " ")
                this.indent += source.length;
              break;
            case "explicit-key-ind":
            case "map-value-ind":
            case "seq-item-ind":
              if (this.atNewLine)
                this.indent += source.length;
              break;
            case "doc-mode":
            case "flow-error-end":
              return;
            default:
              this.atNewLine = false;
          }
          this.offset += source.length;
        }
      }
      /** Call at end of input to push out any remaining constructions */
      *end() {
        while (this.stack.length > 0)
          yield* this.pop();
      }
      get sourceToken() {
        const st = {
          type: this.type,
          offset: this.offset,
          indent: this.indent,
          source: this.source
        };
        return st;
      }
      *step() {
        const top = this.peek(1);
        if (this.type === "doc-end" && top?.type !== "doc-end") {
          while (this.stack.length > 0)
            yield* this.pop();
          this.stack.push({
            type: "doc-end",
            offset: this.offset,
            source: this.source
          });
          return;
        }
        if (!top)
          return yield* this.stream();
        switch (top.type) {
          case "document":
            return yield* this.document(top);
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return yield* this.scalar(top);
          case "block-scalar":
            return yield* this.blockScalar(top);
          case "block-map":
            return yield* this.blockMap(top);
          case "block-seq":
            return yield* this.blockSequence(top);
          case "flow-collection":
            return yield* this.flowCollection(top);
          case "doc-end":
            return yield* this.documentEnd(top);
        }
        yield* this.pop();
      }
      peek(n) {
        return this.stack[this.stack.length - n];
      }
      *pop(error) {
        const token = error ?? this.stack.pop();
        if (!token) {
          const message = "Tried to pop an empty stack";
          yield { type: "error", offset: this.offset, source: "", message };
        } else if (this.stack.length === 0) {
          yield token;
        } else {
          const top = this.peek(1);
          if (token.type === "block-scalar") {
            token.indent = "indent" in top ? top.indent : 0;
          } else if (token.type === "flow-collection" && top.type === "document") {
            token.indent = 0;
          }
          if (token.type === "flow-collection")
            fixFlowSeqItems(token);
          switch (top.type) {
            case "document":
              top.value = token;
              break;
            case "block-scalar":
              top.props.push(token);
              break;
            case "block-map": {
              const it = top.items[top.items.length - 1];
              if (it.value) {
                top.items.push({ start: [], key: token, sep: [] });
                this.onKeyLine = true;
                return;
              } else if (it.sep) {
                it.value = token;
              } else {
                Object.assign(it, { key: token, sep: [] });
                this.onKeyLine = !it.explicitKey;
                return;
              }
              break;
            }
            case "block-seq": {
              const it = top.items[top.items.length - 1];
              if (it.value)
                top.items.push({ start: [], value: token });
              else
                it.value = token;
              break;
            }
            case "flow-collection": {
              const it = top.items[top.items.length - 1];
              if (!it || it.value)
                top.items.push({ start: [], key: token, sep: [] });
              else if (it.sep)
                it.value = token;
              else
                Object.assign(it, { key: token, sep: [] });
              return;
            }
            /* istanbul ignore next should not happen */
            default:
              yield* this.pop();
              yield* this.pop(token);
          }
          if ((top.type === "document" || top.type === "block-map" || top.type === "block-seq") && (token.type === "block-map" || token.type === "block-seq")) {
            const last = token.items[token.items.length - 1];
            if (last && !last.sep && !last.value && last.start.length > 0 && findNonEmptyIndex(last.start) === -1 && (token.indent === 0 || last.start.every((st) => st.type !== "comment" || st.indent < token.indent))) {
              if (top.type === "document")
                top.end = last.start;
              else
                top.items.push({ start: last.start });
              token.items.splice(-1, 1);
            }
          }
        }
      }
      *stream() {
        switch (this.type) {
          case "directive-line":
            yield { type: "directive", offset: this.offset, source: this.source };
            return;
          case "byte-order-mark":
          case "space":
          case "comment":
          case "newline":
            yield this.sourceToken;
            return;
          case "doc-mode":
          case "doc-start": {
            const doc = {
              type: "document",
              offset: this.offset,
              start: []
            };
            if (this.type === "doc-start")
              doc.start.push(this.sourceToken);
            this.stack.push(doc);
            return;
          }
        }
        yield {
          type: "error",
          offset: this.offset,
          message: `Unexpected ${this.type} token in YAML stream`,
          source: this.source
        };
      }
      *document(doc) {
        if (doc.value)
          return yield* this.lineEnd(doc);
        switch (this.type) {
          case "doc-start": {
            if (findNonEmptyIndex(doc.start) !== -1) {
              yield* this.pop();
              yield* this.step();
            } else
              doc.start.push(this.sourceToken);
            return;
          }
          case "anchor":
          case "tag":
          case "space":
          case "comment":
          case "newline":
            doc.start.push(this.sourceToken);
            return;
        }
        const bv = this.startBlockValue(doc);
        if (bv)
          this.stack.push(bv);
        else {
          yield {
            type: "error",
            offset: this.offset,
            message: `Unexpected ${this.type} token in YAML document`,
            source: this.source
          };
        }
      }
      *scalar(scalar) {
        if (this.type === "map-value-ind") {
          const prev = getPrevProps(this.peek(2));
          const start = getFirstKeyStartProps(prev);
          let sep;
          if (scalar.end) {
            sep = scalar.end;
            sep.push(this.sourceToken);
            delete scalar.end;
          } else
            sep = [this.sourceToken];
          const map = {
            type: "block-map",
            offset: scalar.offset,
            indent: scalar.indent,
            items: [{ start, key: scalar, sep }]
          };
          this.onKeyLine = true;
          this.stack[this.stack.length - 1] = map;
        } else
          yield* this.lineEnd(scalar);
      }
      *blockScalar(scalar) {
        switch (this.type) {
          case "space":
          case "comment":
          case "newline":
            scalar.props.push(this.sourceToken);
            return;
          case "scalar":
            scalar.source = this.source;
            this.atNewLine = true;
            this.indent = 0;
            if (this.onNewLine) {
              let nl = this.source.indexOf("\n") + 1;
              while (nl !== 0) {
                this.onNewLine(this.offset + nl);
                nl = this.source.indexOf("\n", nl) + 1;
              }
            }
            yield* this.pop();
            break;
          /* istanbul ignore next should not happen */
          default:
            yield* this.pop();
            yield* this.step();
        }
      }
      *blockMap(map) {
        const it = map.items[map.items.length - 1];
        switch (this.type) {
          case "newline":
            this.onKeyLine = false;
            if (it.value) {
              const end = "end" in it.value ? it.value.end : void 0;
              const last = Array.isArray(end) ? end[end.length - 1] : void 0;
              if (last?.type === "comment")
                end?.push(this.sourceToken);
              else
                map.items.push({ start: [this.sourceToken] });
            } else if (it.sep) {
              it.sep.push(this.sourceToken);
            } else {
              it.start.push(this.sourceToken);
            }
            return;
          case "space":
          case "comment":
            if (it.value) {
              map.items.push({ start: [this.sourceToken] });
            } else if (it.sep) {
              it.sep.push(this.sourceToken);
            } else {
              if (this.atIndentedComment(it.start, map.indent)) {
                const prev = map.items[map.items.length - 2];
                const end = prev?.value?.end;
                if (Array.isArray(end)) {
                  arrayPushArray(end, it.start);
                  end.push(this.sourceToken);
                  map.items.pop();
                  return;
                }
              }
              it.start.push(this.sourceToken);
            }
            return;
        }
        if (this.indent >= map.indent) {
          const atMapIndent = !this.onKeyLine && this.indent === map.indent;
          const atNextItem = atMapIndent && (it.sep || it.explicitKey) && this.type !== "seq-item-ind";
          let start = [];
          if (atNextItem && it.sep && !it.value) {
            const nl = [];
            for (let i = 0; i < it.sep.length; ++i) {
              const st = it.sep[i];
              switch (st.type) {
                case "newline":
                  nl.push(i);
                  break;
                case "space":
                  break;
                case "comment":
                  if (st.indent > map.indent)
                    nl.length = 0;
                  break;
                default:
                  nl.length = 0;
              }
            }
            if (nl.length >= 2)
              start = it.sep.splice(nl[1]);
          }
          switch (this.type) {
            case "anchor":
            case "tag":
              if (atNextItem || it.value) {
                start.push(this.sourceToken);
                map.items.push({ start });
                this.onKeyLine = true;
              } else if (it.sep) {
                it.sep.push(this.sourceToken);
              } else {
                it.start.push(this.sourceToken);
              }
              return;
            case "explicit-key-ind":
              if (!it.sep && !it.explicitKey) {
                it.start.push(this.sourceToken);
                it.explicitKey = true;
              } else if (atNextItem || it.value) {
                start.push(this.sourceToken);
                map.items.push({ start, explicitKey: true });
              } else {
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: [this.sourceToken], explicitKey: true }]
                });
              }
              this.onKeyLine = true;
              return;
            case "map-value-ind":
              if (it.explicitKey) {
                if (!it.sep) {
                  if (includesToken(it.start, "newline")) {
                    Object.assign(it, { key: null, sep: [this.sourceToken] });
                  } else {
                    const start2 = getFirstKeyStartProps(it.start);
                    this.stack.push({
                      type: "block-map",
                      offset: this.offset,
                      indent: this.indent,
                      items: [{ start: start2, key: null, sep: [this.sourceToken] }]
                    });
                  }
                } else if (it.value) {
                  map.items.push({ start: [], key: null, sep: [this.sourceToken] });
                } else if (includesToken(it.sep, "map-value-ind")) {
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start, key: null, sep: [this.sourceToken] }]
                  });
                } else if (isFlowToken(it.key) && !includesToken(it.sep, "newline")) {
                  const start2 = getFirstKeyStartProps(it.start);
                  const key = it.key;
                  const sep = it.sep;
                  sep.push(this.sourceToken);
                  delete it.key;
                  delete it.sep;
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: start2, key, sep }]
                  });
                } else if (start.length > 0) {
                  it.sep = it.sep.concat(start, this.sourceToken);
                } else {
                  it.sep.push(this.sourceToken);
                }
              } else {
                if (!it.sep) {
                  Object.assign(it, { key: null, sep: [this.sourceToken] });
                } else if (it.value || atNextItem) {
                  map.items.push({ start, key: null, sep: [this.sourceToken] });
                } else if (includesToken(it.sep, "map-value-ind")) {
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: [], key: null, sep: [this.sourceToken] }]
                  });
                } else {
                  it.sep.push(this.sourceToken);
                }
              }
              this.onKeyLine = true;
              return;
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar": {
              const fs = this.flowScalar(this.type);
              if (atNextItem || it.value) {
                map.items.push({ start, key: fs, sep: [] });
                this.onKeyLine = true;
              } else if (it.sep) {
                this.stack.push(fs);
              } else {
                Object.assign(it, { key: fs, sep: [] });
                this.onKeyLine = true;
              }
              return;
            }
            default: {
              const bv = this.startBlockValue(map);
              if (bv) {
                if (bv.type === "block-seq") {
                  if (!it.explicitKey && it.sep && !includesToken(it.sep, "newline")) {
                    yield* this.pop({
                      type: "error",
                      offset: this.offset,
                      message: "Unexpected block-seq-ind on same line with key",
                      source: this.source
                    });
                    return;
                  }
                } else if (atMapIndent) {
                  map.items.push({ start });
                }
                this.stack.push(bv);
                return;
              }
            }
          }
        }
        yield* this.pop();
        yield* this.step();
      }
      *blockSequence(seq) {
        const it = seq.items[seq.items.length - 1];
        switch (this.type) {
          case "newline":
            if (it.value) {
              const end = "end" in it.value ? it.value.end : void 0;
              const last = Array.isArray(end) ? end[end.length - 1] : void 0;
              if (last?.type === "comment")
                end?.push(this.sourceToken);
              else
                seq.items.push({ start: [this.sourceToken] });
            } else
              it.start.push(this.sourceToken);
            return;
          case "space":
          case "comment":
            if (it.value)
              seq.items.push({ start: [this.sourceToken] });
            else {
              if (this.atIndentedComment(it.start, seq.indent)) {
                const prev = seq.items[seq.items.length - 2];
                const end = prev?.value?.end;
                if (Array.isArray(end)) {
                  arrayPushArray(end, it.start);
                  end.push(this.sourceToken);
                  seq.items.pop();
                  return;
                }
              }
              it.start.push(this.sourceToken);
            }
            return;
          case "anchor":
          case "tag":
            if (it.value || this.indent <= seq.indent)
              break;
            it.start.push(this.sourceToken);
            return;
          case "seq-item-ind":
            if (this.indent !== seq.indent)
              break;
            if (it.value || includesToken(it.start, "seq-item-ind"))
              seq.items.push({ start: [this.sourceToken] });
            else
              it.start.push(this.sourceToken);
            return;
        }
        if (this.indent > seq.indent) {
          const bv = this.startBlockValue(seq);
          if (bv) {
            this.stack.push(bv);
            return;
          }
        }
        yield* this.pop();
        yield* this.step();
      }
      *flowCollection(fc) {
        const it = fc.items[fc.items.length - 1];
        if (this.type === "flow-error-end") {
          let top;
          do {
            yield* this.pop();
            top = this.peek(1);
          } while (top?.type === "flow-collection");
        } else if (fc.end.length === 0) {
          switch (this.type) {
            case "comma":
            case "explicit-key-ind":
              if (!it || it.sep)
                fc.items.push({ start: [this.sourceToken] });
              else
                it.start.push(this.sourceToken);
              return;
            case "map-value-ind":
              if (!it || it.value)
                fc.items.push({ start: [], key: null, sep: [this.sourceToken] });
              else if (it.sep)
                it.sep.push(this.sourceToken);
              else
                Object.assign(it, { key: null, sep: [this.sourceToken] });
              return;
            case "space":
            case "comment":
            case "newline":
            case "anchor":
            case "tag":
              if (!it || it.value)
                fc.items.push({ start: [this.sourceToken] });
              else if (it.sep)
                it.sep.push(this.sourceToken);
              else
                it.start.push(this.sourceToken);
              return;
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar": {
              const fs = this.flowScalar(this.type);
              if (!it || it.value)
                fc.items.push({ start: [], key: fs, sep: [] });
              else if (it.sep)
                this.stack.push(fs);
              else
                Object.assign(it, { key: fs, sep: [] });
              return;
            }
            case "flow-map-end":
            case "flow-seq-end":
              fc.end.push(this.sourceToken);
              return;
          }
          const bv = this.startBlockValue(fc);
          if (bv)
            this.stack.push(bv);
          else {
            yield* this.pop();
            yield* this.step();
          }
        } else {
          const parent = this.peek(2);
          if (parent.type === "block-map" && (this.type === "map-value-ind" && parent.indent === fc.indent || this.type === "newline" && !parent.items[parent.items.length - 1].sep)) {
            yield* this.pop();
            yield* this.step();
          } else if (this.type === "map-value-ind" && parent.type !== "flow-collection") {
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            fixFlowSeqItems(fc);
            const sep = fc.end.splice(1, fc.end.length);
            sep.push(this.sourceToken);
            const map = {
              type: "block-map",
              offset: fc.offset,
              indent: fc.indent,
              items: [{ start, key: fc, sep }]
            };
            this.onKeyLine = true;
            this.stack[this.stack.length - 1] = map;
          } else {
            yield* this.lineEnd(fc);
          }
        }
      }
      flowScalar(type) {
        if (this.onNewLine) {
          let nl = this.source.indexOf("\n") + 1;
          while (nl !== 0) {
            this.onNewLine(this.offset + nl);
            nl = this.source.indexOf("\n", nl) + 1;
          }
        }
        return {
          type,
          offset: this.offset,
          indent: this.indent,
          source: this.source
        };
      }
      startBlockValue(parent) {
        switch (this.type) {
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return this.flowScalar(this.type);
          case "block-scalar-header":
            return {
              type: "block-scalar",
              offset: this.offset,
              indent: this.indent,
              props: [this.sourceToken],
              source: ""
            };
          case "flow-map-start":
          case "flow-seq-start":
            return {
              type: "flow-collection",
              offset: this.offset,
              indent: this.indent,
              start: this.sourceToken,
              items: [],
              end: []
            };
          case "seq-item-ind":
            return {
              type: "block-seq",
              offset: this.offset,
              indent: this.indent,
              items: [{ start: [this.sourceToken] }]
            };
          case "explicit-key-ind": {
            this.onKeyLine = true;
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            start.push(this.sourceToken);
            return {
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start, explicitKey: true }]
            };
          }
          case "map-value-ind": {
            this.onKeyLine = true;
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            return {
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start, key: null, sep: [this.sourceToken] }]
            };
          }
        }
        return null;
      }
      atIndentedComment(start, indent) {
        if (this.type !== "comment")
          return false;
        if (this.indent <= indent)
          return false;
        return start.every((st) => st.type === "newline" || st.type === "space");
      }
      *documentEnd(docEnd) {
        if (this.type !== "doc-mode") {
          if (docEnd.end)
            docEnd.end.push(this.sourceToken);
          else
            docEnd.end = [this.sourceToken];
          if (this.type === "newline")
            yield* this.pop();
        }
      }
      *lineEnd(token) {
        switch (this.type) {
          case "comma":
          case "doc-start":
          case "doc-end":
          case "flow-seq-end":
          case "flow-map-end":
          case "map-value-ind":
            yield* this.pop();
            yield* this.step();
            break;
          case "newline":
            this.onKeyLine = false;
          // fallthrough
          case "space":
          case "comment":
          default:
            if (token.end)
              token.end.push(this.sourceToken);
            else
              token.end = [this.sourceToken];
            if (this.type === "newline")
              yield* this.pop();
        }
      }
    };
    exports.Parser = Parser;
  }
});

// node_modules/yaml/dist/public-api.js
var require_public_api = __commonJS({
  "node_modules/yaml/dist/public-api.js"(exports) {
    "use strict";
    var composer = require_composer();
    var Document = require_Document();
    var errors = require_errors();
    var log = require_log();
    var identity = require_identity();
    var lineCounter = require_line_counter();
    var parser = require_parser();
    function parseOptions(options) {
      const prettyErrors = options.prettyErrors !== false;
      const lineCounter$1 = options.lineCounter || prettyErrors && new lineCounter.LineCounter() || null;
      return { lineCounter: lineCounter$1, prettyErrors };
    }
    function parseAllDocuments(source, options = {}) {
      const { lineCounter: lineCounter2, prettyErrors } = parseOptions(options);
      const parser$1 = new parser.Parser(lineCounter2?.addNewLine);
      const composer$1 = new composer.Composer(options);
      const docs = Array.from(composer$1.compose(parser$1.parse(source)));
      if (prettyErrors && lineCounter2)
        for (const doc of docs) {
          doc.errors.forEach(errors.prettifyError(source, lineCounter2));
          doc.warnings.forEach(errors.prettifyError(source, lineCounter2));
        }
      if (docs.length > 0)
        return docs;
      return Object.assign([], { empty: true }, composer$1.streamInfo());
    }
    function parseDocument(source, options = {}) {
      const { lineCounter: lineCounter2, prettyErrors } = parseOptions(options);
      const parser$1 = new parser.Parser(lineCounter2?.addNewLine);
      const composer$1 = new composer.Composer(options);
      let doc = null;
      for (const _doc of composer$1.compose(parser$1.parse(source), true, source.length)) {
        if (!doc)
          doc = _doc;
        else if (doc.options.logLevel !== "silent") {
          doc.errors.push(new errors.YAMLParseError(_doc.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
          break;
        }
      }
      if (prettyErrors && lineCounter2) {
        doc.errors.forEach(errors.prettifyError(source, lineCounter2));
        doc.warnings.forEach(errors.prettifyError(source, lineCounter2));
      }
      return doc;
    }
    function parse2(src, reviver, options) {
      let _reviver = void 0;
      if (typeof reviver === "function") {
        _reviver = reviver;
      } else if (options === void 0 && reviver && typeof reviver === "object") {
        options = reviver;
      }
      const doc = parseDocument(src, options);
      if (!doc)
        return null;
      doc.warnings.forEach((warning) => log.warn(doc.options.logLevel, warning));
      if (doc.errors.length > 0) {
        if (doc.options.logLevel !== "silent")
          throw doc.errors[0];
        else
          doc.errors = [];
      }
      return doc.toJS(Object.assign({ reviver: _reviver }, options));
    }
    function stringify(value, replacer, options) {
      let _replacer = null;
      if (typeof replacer === "function" || Array.isArray(replacer)) {
        _replacer = replacer;
      } else if (options === void 0 && replacer) {
        options = replacer;
      }
      if (typeof options === "string")
        options = options.length;
      if (typeof options === "number") {
        const indent = Math.round(options);
        options = indent < 1 ? void 0 : indent > 8 ? { indent: 8 } : { indent };
      }
      if (value === void 0) {
        const { keepUndefined } = options ?? replacer ?? {};
        if (!keepUndefined)
          return void 0;
      }
      if (identity.isDocument(value) && !_replacer)
        return value.toString(options);
      return new Document.Document(value, _replacer, options).toString(options);
    }
    exports.parse = parse2;
    exports.parseAllDocuments = parseAllDocuments;
    exports.parseDocument = parseDocument;
    exports.stringify = stringify;
  }
});

// node_modules/yaml/dist/index.js
var require_dist = __commonJS({
  "node_modules/yaml/dist/index.js"(exports) {
    "use strict";
    var composer = require_composer();
    var Document = require_Document();
    var Schema = require_Schema();
    var errors = require_errors();
    var Alias = require_Alias();
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar = require_Scalar();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var cst = require_cst();
    var lexer = require_lexer();
    var lineCounter = require_line_counter();
    var parser = require_parser();
    var publicApi = require_public_api();
    var visit = require_visit();
    exports.Composer = composer.Composer;
    exports.Document = Document.Document;
    exports.Schema = Schema.Schema;
    exports.YAMLError = errors.YAMLError;
    exports.YAMLParseError = errors.YAMLParseError;
    exports.YAMLWarning = errors.YAMLWarning;
    exports.Alias = Alias.Alias;
    exports.isAlias = identity.isAlias;
    exports.isCollection = identity.isCollection;
    exports.isDocument = identity.isDocument;
    exports.isMap = identity.isMap;
    exports.isNode = identity.isNode;
    exports.isPair = identity.isPair;
    exports.isScalar = identity.isScalar;
    exports.isSeq = identity.isSeq;
    exports.Pair = Pair.Pair;
    exports.Scalar = Scalar.Scalar;
    exports.YAMLMap = YAMLMap.YAMLMap;
    exports.YAMLSeq = YAMLSeq.YAMLSeq;
    exports.CST = cst;
    exports.Lexer = lexer.Lexer;
    exports.LineCounter = lineCounter.LineCounter;
    exports.Parser = parser.Parser;
    exports.parse = publicApi.parse;
    exports.parseAllDocuments = publicApi.parseAllDocuments;
    exports.parseDocument = publicApi.parseDocument;
    exports.stringify = publicApi.stringify;
    exports.visit = visit.visit;
    exports.visitAsync = visit.visitAsync;
  }
});

// src/action.ts
import { appendFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

// src/config.ts
var import_yaml = __toESM(require_dist(), 1);
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// src/manifest.ts
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
var SECTIONS = [
  { key: "optionalDependencies", scope: "optional", peer: false },
  { key: "dependencies", scope: "prod", peer: false },
  { key: "devDependencies", scope: "dev", peer: false },
  { key: "peerDependencies", scope: "prod", peer: true }
];
var NPM_ALIAS = /^npm:((?:@[^/@\s]+\/)?[^@\s]+)/i;
var LOCAL = /^(file|link|portal|workspace):|^[./~]/i;
var GIT = /^(git(\+[a-z]+)?|github|gitlab|bitbucket|gist):/i;
var GITHUB_SHORTHAND = /^[^@\s:/][^\s:]*\/[^\s:]+$/;
var URL2 = /^https?:/i;
function specSource(spec) {
  if (LOCAL.test(spec)) return "file";
  if (GIT.test(spec) || GITHUB_SHORTHAND.test(spec)) return "git";
  if (URL2.test(spec)) return "remote";
  return "registry";
}
function parsePackageJson(text) {
  const data = JSON.parse(text);
  if (!isRecord(data)) throw new Error("package.json is not a JSON object");
  const seen = /* @__PURE__ */ new Set();
  const dependencies = [];
  for (const section of SECTIONS) {
    const deps = data[section.key];
    if (!isRecord(deps)) continue;
    for (const [key, value] of Object.entries(deps)) {
      if (typeof value !== "string" || seen.has(key)) continue;
      seen.add(key);
      const spec = value.trim();
      const alias = NPM_ALIAS.exec(spec);
      const dep = alias ? { name: alias[1], installedAs: key, spec, scope: section.scope, peer: section.peer, source: "registry" } : { name: key, spec, scope: section.scope, peer: section.peer, source: specSource(spec) };
      dependencies.push(dep);
    }
  }
  return {
    ...typeof data["name"] === "string" ? { name: data["name"] } : {},
    ...typeof data["version"] === "string" ? { version: data["version"] } : {},
    dependencies
  };
}

// src/config.ts
var ConfigError = class extends Error {
};
var FAIL_ON = ["high", "medium", "low", "none"];
var DEFAULT_CONFIG = {
  weights: {
    vulnerabilities: { critical: 25, high: 10, moderate: 4, low: 1, unknown: 4 },
    signals: { high: 20, medium: 3, info: 0 },
    devOnlyFactor: 0.5
  },
  levels: { good: 80, fair: 50 },
  ignore: []
};
var CONFIG_FILES = [".tedarik-radari.yml", ".tedarik-radari.yaml"];
var SIGNAL_KINDS = [
  "missing",
  "maybe-private",
  "version-removed",
  "typosquat",
  "new-package",
  "new-version",
  "install-script",
  "deprecated",
  "single-maintainer"
];
function checkKeys(value, allowed, where) {
  for (const key of Object.keys(value)) {
    if (!allowed.includes(key)) throw new ConfigError(`${where}: unknown setting "${key}" (expected one of: ${allowed.join(", ")})`);
  }
}
function numbers(value, defaults, where) {
  if (value === void 0) return { ...defaults };
  if (!isRecord(value)) throw new ConfigError(`${where} must be a map`);
  checkKeys(value, Object.keys(defaults), where);
  const result = { ...defaults };
  for (const [key, n] of Object.entries(value)) {
    if (typeof n !== "number" || !Number.isFinite(n) || n < 0) throw new ConfigError(`${where}.${key} must be a number of 0 or more`);
    result[key] = n;
  }
  return result;
}
function splitPackage(text) {
  const at = text.lastIndexOf("@");
  return at > 0 ? { name: text.slice(0, at), version: text.slice(at + 1) } : { name: text };
}
function ignoreRule(value, index) {
  const where = `ignore[${index}]`;
  if (!isRecord(value)) throw new ConfigError(`${where} must be a map`);
  checkKeys(value, ["id", "package", "signal", "reason", "until"], where);
  const { id, package: pkg, signal, reason, until } = value;
  if (id === void 0 === (pkg === void 0)) throw new ConfigError(`${where}: give either "id" or "package"`);
  if (id !== void 0 && (typeof id !== "string" || !id.trim())) throw new ConfigError(`${where}.id must be text`);
  if (pkg !== void 0 && (typeof pkg !== "string" || !pkg.trim())) throw new ConfigError(`${where}.package must be text`);
  if (signal !== void 0) {
    if (pkg === void 0) throw new ConfigError(`${where}: "signal" only goes with "package"`);
    if (typeof signal !== "string" || !SIGNAL_KINDS.includes(signal)) {
      throw new ConfigError(`${where}.signal must be one of: ${SIGNAL_KINDS.join(", ")}`);
    }
  }
  if (typeof reason !== "string" || !reason.trim()) throw new ConfigError(`${where}: "reason" is required`);
  if (until !== void 0 && (typeof until !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(until) || Number.isNaN(Date.parse(until)))) {
    throw new ConfigError(`${where}.until must be a date like 2027-01-31`);
  }
  const target = typeof pkg === "string" ? splitPackage(pkg.trim()) : void 0;
  const label = target ? `${pkg.trim()}${signal ? ` (${signal})` : ""}` : id.trim();
  return {
    ...typeof id === "string" ? { id: id.trim() } : {},
    ...target ? { package: target.name, ...target.version ? { version: target.version } : {} } : {},
    ...signal ? { signal } : {},
    reason: reason.trim(),
    ...until ? { until } : {},
    label
  };
}
function parseConfig(text, file) {
  let data;
  try {
    data = (0, import_yaml.parse)(text);
  } catch (error) {
    throw new ConfigError(`${file} is not valid YAML (${error instanceof Error ? error.message.split("\n")[0] : String(error)})`);
  }
  if (data === null || data === void 0) return { ...DEFAULT_CONFIG, file };
  if (!isRecord(data)) throw new ConfigError(`${file} must be a map of settings`);
  checkKeys(data, ["weights", "levels", "failOn", "ignore"], file);
  const weights = data["weights"];
  if (weights !== void 0 && !isRecord(weights)) throw new ConfigError(`${file}: weights must be a map`);
  if (weights) checkKeys(weights, ["vulnerabilities", "signals", "devOnlyFactor"], `${file}: weights`);
  const devOnlyFactor = weights?.["devOnlyFactor"] ?? DEFAULT_CONFIG.weights.devOnlyFactor;
  if (typeof devOnlyFactor !== "number" || devOnlyFactor < 0 || devOnlyFactor > 1) {
    throw new ConfigError(`${file}: weights.devOnlyFactor must be between 0 and 1`);
  }
  const levels = numbers(data["levels"], DEFAULT_CONFIG.levels, `${file}: levels`);
  if (levels.good > 100 || levels.fair > levels.good) {
    throw new ConfigError(`${file}: levels need 0 \u2264 fair \u2264 good \u2264 100`);
  }
  const failOn = data["failOn"];
  if (failOn !== void 0 && !FAIL_ON.includes(failOn)) {
    throw new ConfigError(`${file}: failOn must be one of: ${FAIL_ON.join(", ")}`);
  }
  const ignore = data["ignore"] ?? [];
  if (!Array.isArray(ignore)) throw new ConfigError(`${file}: ignore must be a list`);
  return {
    file,
    weights: {
      vulnerabilities: numbers(weights?.["vulnerabilities"], DEFAULT_CONFIG.weights.vulnerabilities, `${file}: weights.vulnerabilities`),
      signals: numbers(weights?.["signals"], DEFAULT_CONFIG.weights.signals, `${file}: weights.signals`),
      devOnlyFactor
    },
    levels,
    ...failOn ? { failOn } : {},
    ignore: ignore.map((rule, i) => {
      try {
        return ignoreRule(rule, i);
      } catch (error) {
        throw error instanceof ConfigError ? new ConfigError(`${file}: ${error.message}`) : error;
      }
    })
  };
}
async function loadConfig(dir) {
  for (const name of CONFIG_FILES) {
    let text;
    try {
      text = await readFile(join(dir, name), "utf8");
    } catch (error) {
      if (error.code === "ENOENT") continue;
      throw error;
    }
    return parseConfig(text, name);
  }
  return DEFAULT_CONFIG;
}

// src/i18n.ts
var LANGS = ["en", "tr"];
var list = (items) => items.join(", ");
var en = {
  unnamedProject: "(unnamed project)",
  label: {
    health: "Health:",
    source: "Source:",
    packages: "Packages:",
    scopes: "Scopes:",
    platform: "Platform:",
    ignored: "Ignored:",
    warning: "Warning:"
  },
  healthLevel: { good: "good", fair: "fair", poor: "poor" },
  malwareFound: "malware found",
  incomplete: "incomplete, some checks did not run",
  packagesLine: (total, unique, direct, transitive) => `${total} in total (${unique} unique name@version) \xB7 ${direct} direct \xB7 ${transitive} transitive`,
  platformLine: (n) => `${n} package(s) are only installed on some operating systems or CPUs`,
  ignoredLine: (n, file) => `${n} finding(s) left out by ${file}`,
  severity: { critical: "critical", high: "high", moderate: "moderate", low: "low", unknown: "unknown" },
  level: { high: "high", medium: "medium", info: "info" },
  signalKind: {
    missing: "missing",
    "maybe-private": "maybe-private",
    "version-removed": "version-removed",
    typosquat: "typosquat",
    "new-package": "new-package",
    "new-version": "new-version",
    "install-script": "install-script",
    deprecated: "deprecated",
    "single-maintainer": "single-maintainer"
  },
  signalMessage(s, version) {
    const ago = (n) => n === 0 ? "today" : n === 1 ? "1 day ago" : `${n} days ago`;
    switch (s.kind) {
      case "missing":
        return "Does not exist on npm: possibly a name an AI assistant made up (slopsquatting) or a removed package.";
      case "maybe-private":
        return "Not on the public npm registry; fine if it is your private package, otherwise it does not exist.";
      case "version-removed":
        return `Version ${version} is no longer on npm; npm removes versions that turned out to be malicious.`;
      case "typosquat": {
        const how = { "one-edit": "one letter away from", separators: "the same letters as", affix: "a variation of" }[s.lookAlike ?? "one-edit"];
        return `Name is ${how} the popular package "${s.imitates}"; check that this is the package you meant.`;
      }
      case "new-package":
        return `First published ${ago(s.ageDays ?? 0)}; no track record yet.`;
      case "new-version":
        return `Version ${version} was published ${ago(s.ageDays ?? 0)}.`;
      case "install-script":
        return "Runs a script when installed (preinstall/install/postinstall).";
      case "deprecated":
        return "Deprecated by its maintainers.";
      case "single-maintainer":
        return "One maintainer: a single stolen account can publish a malicious version.";
    }
  },
  notice(n) {
    const sample = (items, count) => `${list(items)}${count > items.length ? ", \u2026" : ""}`;
    switch (n.code) {
      case "no-lockfile":
        return "No package-lock.json: only direct dependencies are listed and their exact versions are unknown.";
      case "other-lockfile":
        return `${n.file} found, but only npm lock files are supported for now.`;
      case "unresolved-dependencies":
        return `${n.count} required dependenc${n.count === 1 ? "y is" : "ies are"} missing from ${n.file} (${sample(n.sample, n.count)}). Is the lock file up to date?`;
      case "osv-not-registry":
        return `${n.count} package(s) from git, local files or URLs were not checked against OSV.`;
      case "osv-records-failed":
        return `${n.count} advisory record(s) could not be loaded from OSV (${sample(n.sample, n.count)}); they are listed with unknown severity.`;
      case "osv-failed":
        return `Vulnerability check failed: ${n.detail}`;
      case "osv-skipped-no-lockfile":
        return "No lock file, so exact versions are unknown; vulnerabilities were not checked.";
      case "npm-other-registry":
        return `${n.count} package(s) come from another registry and were not looked up on npm.`;
      case "npm-lookups-failed":
        return `${n.count} package(s) could not be looked up on npm (${sample(n.sample, n.count)}).`;
      case "npm-failed":
        return `npm registry check failed: could not reach registry.npmjs.org (${n.detail})`;
      case "ignore-expired":
        return `Ignore rule for ${n.rule} expired on ${n.until}; its findings count again.`;
      case "ignore-unused":
        return `Ignore rule for ${n.rule} matched nothing; it can be removed.`;
    }
  },
  malwareTitle: (n) => `MALWARE (${n})`,
  malwareAdvice: "remove it now",
  vulnerabilitiesNone: (checked) => `Vulnerabilities: none found (${checked} checked with OSV)`,
  vulnerabilitiesFound: (total, packages, bySeverity, checked) => `Vulnerabilities: ${total} in ${packages} package(s) \xB7 ${bySeverity} (${checked} checked with OSV)`,
  notChecked: (reason) => `Vulnerabilities: not checked \xB7 ${reason}`,
  shippedTitle: (n) => `Vulnerable packages (${n})`,
  devOnlyTitle: (n) => `Vulnerable dev-only packages, not shipped (${n})`,
  vulnHeaders: ["SEVERITY", "PACKAGE", "ADVISORIES", "FIX", "FROM"],
  advisoryHeaders: ["SEVERITY", "PACKAGE", "ADVISORY", "FIXED IN", "FROM", "SUMMARY"],
  noFix: "no fix yet",
  unfixed: (n) => `${n} without a fix`,
  direct: "direct",
  via: (names2) => `via ${names2}`,
  more: (n) => `+${n} more`,
  detailsHint: "Run with --details to list every advisory.",
  allAdvisories: (n) => `All advisories (${n})`,
  malwareHeaders: ["PACKAGE", "ADVISORY", "FROM"],
  signalsFound: (found, checked) => `Suspicious packages: ${found} (${checked} name(s) looked up on npm)`,
  signalsNone: (checked) => `Suspicious packages: none (${checked} name(s) looked up on npm)`,
  signalsNpmDown: "Suspicious packages: npm not reachable \xB7 only look-alike names and install scripts were checked",
  signalHeaders: ["LEVEL", "PACKAGE", "SIGNAL", "FROM", "DETAIL"],
  siblings: (n) => `${n} platform builds`,
  installScripts: (n, items) => `Install scripts (${n}): ${items}`,
  deprecated: (pkg, note) => `Deprecated: ${pkg} \xB7 ${note}`,
  singleMaintainer: (n) => `Single maintainer: ${n} package(s); listed in --json`,
  deductionsTitle: "Score deductions (largest first)",
  deductionCause(d) {
    switch (d.cause.kind) {
      case "malware":
        return "malware";
      case "vulnerability":
        return `${en.severity[d.cause.severity]} vulnerability`;
      case "signal":
        return `${en.level[d.cause.level]} signal: ${d.cause.signal}`;
    }
  },
  devOnlyNote: "dev only",
  deductionHeaders: ["POINTS", "PACKAGE", "CAUSE"],
  warningsTitle: "Warnings",
  listHint: (n) => `Run with --list to show all ${n} packages.`,
  directTitle: (n) => `Direct dependencies (${n})`,
  transitiveTitle: (n) => `Transitive dependencies (${n})`,
  directHeaders: ["NAME", "VERSION", "SCOPE", "SOURCE"],
  transitiveHeaders: ["NAME", "VERSION", "SCOPE", "VIA"],
  issueTitle: (project, score, level) => `Tedarik Radar\u0131: ${project} \xB7 ${score}/100 \xB7 ${level}`,
  newFindings: (n) => `New findings (${n})`,
  levelDropped: (from, to) => `Health dropped from ${from} to ${to}.`,
  allClear: "No vulnerabilities or suspicious packages are left. Closing this issue; it reopens if findings come back.",
  incompleteRun: "Some checks could not run this time, so earlier findings are kept until a complete run.",
  seeRun: (url) => `Run: ${url}`,
  findingMalware: (pkg, id) => `MALWARE ${id} in ${pkg}`,
  findingVulnerability: (pkg, id, severity) => `${severity} vulnerability ${id} in ${pkg}`,
  findingSignal: (pkg, kind, level) => `${level} signal: ${kind} (${pkg})`,
  reportTruncated: "The report was too long for an issue and was shortened; the full report is in the run summary."
};
var tr = {
  unnamedProject: "(ads\u0131z proje)",
  label: {
    health: "Sa\u011Fl\u0131k:",
    source: "Kaynak:",
    packages: "Paketler:",
    scopes: "Kapsam:",
    platform: "Platform:",
    ignored: "Yok say\u0131lan:",
    warning: "Uyar\u0131:"
  },
  healthLevel: { good: "iyi", fair: "orta", poor: "k\xF6t\xFC" },
  malwareFound: "zararl\u0131 paket bulundu",
  incomplete: "eksik, baz\u0131 kontroller yap\u0131lamad\u0131",
  packagesLine: (total, unique, direct, transitive) => `toplam ${total} (${unique} farkl\u0131 ad@s\xFCr\xFCm) \xB7 ${direct} do\u011Frudan \xB7 ${transitive} dolayl\u0131`,
  platformLine: (n) => `${n} paket yaln\u0131zca baz\u0131 i\u015Fletim sistemlerinde veya i\u015Flemcilerde kurulur`,
  ignoredLine: (n, file) => `${n} bulgu ${file} ile yok say\u0131ld\u0131`,
  severity: { critical: "kritik", high: "y\xFCksek", moderate: "orta", low: "d\xFC\u015F\xFCk", unknown: "bilinmiyor" },
  level: { high: "y\xFCksek", medium: "orta", info: "bilgi" },
  signalKind: {
    missing: "paket yok",
    "maybe-private": "\xF6zel olabilir",
    "version-removed": "s\xFCr\xFCm kald\u0131r\u0131lm\u0131\u015F",
    typosquat: "benzer ad",
    "new-package": "yeni paket",
    "new-version": "yeni s\xFCr\xFCm",
    "install-script": "kurulum beti\u011Fi",
    deprecated: "kullan\u0131mdan kalkm\u0131\u015F",
    "single-maintainer": "tek bak\u0131mc\u0131"
  },
  signalMessage(s, version) {
    const ago = (n) => n === 0 ? "bug\xFCn" : `${n} g\xFCn \xF6nce`;
    switch (s.kind) {
      case "missing":
        return "npm'de yok: YZ asistan\u0131n\u0131n uydurdu\u011Fu bir ad (slopsquatting) ya da kald\u0131r\u0131lm\u0131\u015F bir paket olabilir.";
      case "maybe-private":
        return "A\xE7\u0131k npm kay\u0131t servisinde yok; sizin \xF6zel paketinizse sorun de\u011Fil, de\u011Filse b\xF6yle bir paket yok.";
      case "version-removed":
        return `${version} s\xFCr\xFCm\xFC art\u0131k npm'de yok; npm zararl\u0131 \xE7\u0131kan s\xFCr\xFCmleri kald\u0131r\u0131r.`;
      case "typosquat": {
        const how = {
          "one-edit": "ad\u0131ndan tek harf farkl\u0131",
          separators: "ad\u0131yla ayn\u0131 harflerden olu\u015Fuyor",
          affix: "ad\u0131n\u0131n bir t\xFCrevi"
        }[s.lookAlike ?? "one-edit"];
        return `Ad\u0131 pop\xFCler "${s.imitates}" paketinin ${how}; istedi\u011Finiz paket oldu\u011Fundan emin olun.`;
      }
      case "new-package":
        return `\u0130lk kez ${ago(s.ageDays ?? 0)} yay\u0131nland\u0131; hen\xFCz bir ge\xE7mi\u015Fi yok.`;
      case "new-version":
        return `${version} s\xFCr\xFCm\xFC ${ago(s.ageDays ?? 0)} yay\u0131nland\u0131.`;
      case "install-script":
        return "Kurulurken betik \xE7al\u0131\u015Ft\u0131r\u0131yor (preinstall/install/postinstall).";
      case "deprecated":
        return "Bak\u0131mc\u0131lar\u0131 kullan\u0131mdan kald\u0131rm\u0131\u015F.";
      case "single-maintainer":
        return "Tek bak\u0131mc\u0131: \xE7al\u0131nan tek bir hesapla zararl\u0131 s\xFCr\xFCm yay\u0131nlanabilir.";
    }
  },
  notice(n) {
    const sample = (items, count) => `${list(items)}${count > items.length ? ", \u2026" : ""}`;
    switch (n.code) {
      case "no-lockfile":
        return "package-lock.json yok: yaln\u0131zca do\u011Frudan ba\u011F\u0131ml\u0131l\u0131klar listelendi, kesin s\xFCr\xFCmleri bilinmiyor.";
      case "other-lockfile":
        return `${n.file} bulundu, ancak \u015Fimdilik yaln\u0131zca npm kilit dosyalar\u0131 destekleniyor.`;
      case "unresolved-dependencies":
        return `${n.file} i\xE7inde ${n.count} zorunlu ba\u011F\u0131ml\u0131l\u0131k bulunamad\u0131 (${sample(n.sample, n.count)}). Kilit dosyas\u0131 g\xFCncel mi?`;
      case "osv-not-registry":
        return `git, yerel dosya ya da adresten gelen ${n.count} paket OSV'de kontrol edilmedi.`;
      case "osv-records-failed":
        return `${n.count} zafiyet kayd\u0131 OSV'den al\u0131namad\u0131 (${sample(n.sample, n.count)}); \xF6nem derecesi bilinmiyor olarak g\xF6sterildi.`;
      case "osv-failed":
        return `Zafiyet kontrol\xFC yap\u0131lamad\u0131: ${n.detail}`;
      case "osv-skipped-no-lockfile":
        return "Kilit dosyas\u0131 olmad\u0131\u011F\u0131 i\xE7in kesin s\xFCr\xFCmler bilinmiyor; zafiyetler kontrol edilmedi.";
      case "npm-other-registry":
        return `${n.count} paket ba\u015Fka bir kay\u0131t servisinden geliyor; npm'de aranmad\u0131.`;
      case "npm-lookups-failed":
        return `${n.count} paket npm'de aranamad\u0131 (${sample(n.sample, n.count)}).`;
      case "npm-failed":
        return `npm kontrol\xFC yap\u0131lamad\u0131: registry.npmjs.org adresine ula\u015F\u0131lamad\u0131 (${n.detail})`;
      case "ignore-expired":
        return `${n.rule} i\xE7in yok sayma kural\u0131n\u0131n s\xFCresi ${n.until} tarihinde doldu; bulgular\u0131 yeniden say\u0131l\u0131yor.`;
      case "ignore-unused":
        return `${n.rule} i\xE7in yok sayma kural\u0131 hi\xE7bir bulguya uymad\u0131; silinebilir.`;
    }
  },
  malwareTitle: (n) => `ZARARLI PAKET (${n})`,
  malwareAdvice: "hemen kald\u0131r\u0131n",
  vulnerabilitiesNone: (checked) => `Zafiyetler: bulunmad\u0131 (${checked} paket OSV'de kontrol edildi)`,
  vulnerabilitiesFound: (total, packages, bySeverity, checked) => `Zafiyetler: ${packages} pakette ${total} kay\u0131t \xB7 ${bySeverity} (${checked} paket OSV'de kontrol edildi)`,
  notChecked: (reason) => `Zafiyetler: kontrol edilmedi \xB7 ${reason}`,
  shippedTitle: (n) => `Zafiyetli paketler (${n})`,
  devOnlyTitle: (n) => `Yaln\u0131zca geli\u015Ftirmede kullan\u0131lan zafiyetli paketler, \xFCr\xFCne girmez (${n})`,
  vulnHeaders: ["\xD6NEM", "PAKET", "KAYIT", "D\xDCZELTME", "NEREDEN"],
  advisoryHeaders: ["\xD6NEM", "PAKET", "KAYIT", "D\xDCZELD\u0130\u011E\u0130 S\xDCR\xDCM", "NEREDEN", "\xD6ZET"],
  noFix: "hen\xFCz d\xFCzeltme yok",
  unfixed: (n) => `${n} kayd\u0131n d\xFCzeltmesi yok`,
  direct: "do\u011Frudan",
  via: (names2) => `${names2} \xFCzerinden`,
  more: (n) => `+${n} tane daha`,
  detailsHint: "Her kayd\u0131 g\xF6rmek i\xE7in --details ile \xE7al\u0131\u015Ft\u0131r\u0131n.",
  allAdvisories: (n) => `T\xFCm kay\u0131tlar (${n})`,
  malwareHeaders: ["PAKET", "KAYIT", "NEREDEN"],
  signalsFound: (found, checked) => `\u015E\xFCpheli paketler: ${found} (${checked} ad npm'de arand\u0131)`,
  signalsNone: (checked) => `\u015E\xFCpheli paketler: yok (${checked} ad npm'de arand\u0131)`,
  signalsNpmDown: "\u015E\xFCpheli paketler: npm'e ula\u015F\u0131lamad\u0131 \xB7 yaln\u0131zca benzer adlar ve kurulum betikleri kontrol edildi",
  signalHeaders: ["D\xDCZEY", "PAKET", "S\u0130NYAL", "NEREDEN", "A\xC7IKLAMA"],
  siblings: (n) => `${n} platform paketi`,
  installScripts: (n, items) => `Kurulum beti\u011Fi olanlar (${n}): ${items}`,
  deprecated: (pkg, note) => `Kullan\u0131mdan kalkm\u0131\u015F: ${pkg} \xB7 ${note}`,
  singleMaintainer: (n) => `Tek bak\u0131mc\u0131l\u0131: ${n} paket; liste --json \xE7\u0131kt\u0131s\u0131nda`,
  deductionsTitle: "Puandan d\xFC\u015F\xFClenler (b\xFCy\xFCkten k\xFC\xE7\xFC\u011Fe)",
  deductionCause(d) {
    switch (d.cause.kind) {
      case "malware":
        return "zararl\u0131 paket";
      case "vulnerability":
        return `${tr.severity[d.cause.severity]} zafiyet`;
      case "signal":
        return `${tr.level[d.cause.level]} sinyal: ${tr.signalKind[d.cause.signal]}`;
    }
  },
  devOnlyNote: "yaln\u0131zca geli\u015Ftirme",
  deductionHeaders: ["PUAN", "PAKET", "NEDEN"],
  warningsTitle: "Uyar\u0131lar",
  listHint: (n) => `${n} paketin tamam\u0131n\u0131 g\xF6rmek i\xE7in --list ile \xE7al\u0131\u015Ft\u0131r\u0131n.`,
  directTitle: (n) => `Do\u011Frudan ba\u011F\u0131ml\u0131l\u0131klar (${n})`,
  transitiveTitle: (n) => `Dolayl\u0131 ba\u011F\u0131ml\u0131l\u0131klar (${n})`,
  directHeaders: ["AD", "S\xDCR\xDCM", "KAPSAM", "KAYNAK"],
  transitiveHeaders: ["AD", "S\xDCR\xDCM", "KAPSAM", "NEREDEN"],
  issueTitle: (project, score, level) => `Tedarik Radar\u0131: ${project} \xB7 ${score}/100 \xB7 ${level}`,
  newFindings: (n) => `Yeni bulgular (${n})`,
  levelDropped: (from, to) => `Sa\u011Fl\u0131k seviyesi ${from} seviyesinden ${to} seviyesine d\xFC\u015Ft\xFC.`,
  allClear: "Zafiyet ya da \u015F\xFCpheli paket kalmad\u0131. Issue kapat\u0131l\u0131yor; bulgular geri gelirse yeniden a\xE7\u0131l\u0131r.",
  incompleteRun: "Bu \xE7al\u0131\u015Fmada baz\u0131 kontroller yap\u0131lamad\u0131; \xF6nceki bulgular tam bir \xE7al\u0131\u015Fmaya kadar korunuyor.",
  seeRun: (url) => `\xC7al\u0131\u015Fma: ${url}`,
  findingMalware: (pkg, id) => `ZARARLI PAKET ${id}: ${pkg}`,
  findingVulnerability: (pkg, id, severity) => `${severity} zafiyet ${id}: ${pkg}`,
  findingSignal: (pkg, kind, level) => `${level} sinyal: ${kind} (${pkg})`,
  reportTruncated: "Rapor issue i\xE7in fazla uzundu ve k\u0131salt\u0131ld\u0131; tam rapor \xE7al\u0131\u015Fma \xF6zetinde."
};
function strings(lang) {
  return lang === "tr" ? tr : en;
}

// src/inventory.ts
import { readFile as readFile2, stat } from "node:fs/promises";
import { join as join2 } from "node:path";

// src/lockfile.ts
var LockfileError = class extends Error {
};
var NM = "node_modules/";
function installName(key) {
  const index = key.lastIndexOf(NM);
  if (index < 0 || index > 0 && key[index - 1] !== "/") return null;
  const name = key.slice(index + NM.length);
  return name === "" ? null : name;
}
function parentOf(key) {
  const index = key.lastIndexOf("/" + NM);
  return index < 0 ? "" : key.slice(0, index);
}
function scopeOf(entry) {
  if (entry.dev) return "dev";
  if (entry.optional) return "optional";
  if (entry.devOptional) return "devOptional";
  return "prod";
}
function sourceOf(resolved) {
  if (!resolved) return "registry";
  if (/^(git(\+[a-z]+)?|github|gitlab|bitbucket):/i.test(resolved)) return "git";
  if (/^https?:\/\//i.test(resolved)) return /\/-\/[^/]+\.tgz$/i.test(resolved) ? "registry" : "remote";
  return "file";
}
function names(record) {
  return isRecord(record) ? Object.keys(record) : [];
}
function optionalPeer(entry, name) {
  const meta = entry.peerDependenciesMeta?.[name];
  return isRecord(meta) && meta["optional"] === true;
}
function parseLockfile(text, fileName = "package-lock.json") {
  let data;
  try {
    data = JSON.parse(text);
  } catch (error) {
    throw new LockfileError(`${fileName} is not valid JSON (${error instanceof Error ? error.message : String(error)})`);
  }
  if (!isRecord(data)) throw new LockfileError(`${fileName} is not a JSON object`);
  const lockfileVersion = typeof data["lockfileVersion"] === "number" ? data["lockfileVersion"] : 0;
  const rawPackages = data["packages"];
  if (!isRecord(rawPackages)) {
    if (lockfileVersion === 1) {
      throw new LockfileError(
        `${fileName} uses lockfileVersion 1, which is not supported. Run \`npm install\` with npm 7 or later to upgrade it.`
      );
    }
    throw new LockfileError(`${fileName} has no "packages" section`);
  }
  const entries = /* @__PURE__ */ new Map();
  for (const [key, value] of Object.entries(rawPackages)) {
    if (isRecord(value)) entries.set(key, value);
  }
  const resolve2 = (from, name) => {
    let folder = from;
    for (; ; ) {
      const candidate = (folder === "" ? "" : folder + "/") + NM + name;
      const entry = entries.get(candidate);
      if (entry) return entry.link && typeof entry.resolved === "string" ? entry.resolved : candidate;
      if (folder === "") return null;
      folder = parentOf(folder);
    }
  };
  const isPackage = (key) => installName(key) !== null && entries.get(key)?.link !== true;
  const warnings = [];
  const unresolved = [];
  const dependsOn = /* @__PURE__ */ new Map();
  for (const [key, entry] of entries) {
    if (!isPackage(key)) continue;
    const targets = /* @__PURE__ */ new Set();
    const required = names(entry.dependencies);
    const optional = [...names(entry.optionalDependencies), ...names(entry.peerDependencies)];
    for (const name of [...required, ...optional]) {
      const target = resolve2(key, name);
      if (target !== null && isPackage(target)) targets.add(target);
      else if (target === null && required.includes(name) && !optionalPeer(entry, name)) {
        unresolved.push(`${installName(key)} \u2192 ${name}`);
      }
    }
    dependsOn.set(key, [...targets]);
  }
  const direct = /* @__PURE__ */ new Set();
  for (const [key, entry] of entries) {
    if (installName(key) !== null) continue;
    const declared = [
      ...names(entry.dependencies),
      ...names(entry.devDependencies),
      ...names(entry.optionalDependencies),
      ...names(entry.peerDependencies)
    ];
    for (const name of declared) {
      const target = resolve2(key, name);
      if (target !== null && isPackage(target)) direct.add(target);
    }
  }
  const via = /* @__PURE__ */ new Map();
  for (const start of direct) {
    const label = installName(start);
    const stack = [...dependsOn.get(start) ?? []];
    const visited = /* @__PURE__ */ new Set([start]);
    while (stack.length) {
      const key = stack.pop();
      if (visited.has(key)) continue;
      visited.add(key);
      if (!direct.has(key)) {
        let set = via.get(key);
        if (!set) via.set(key, set = /* @__PURE__ */ new Set());
        set.add(label);
      }
      stack.push(...dependsOn.get(key) ?? []);
    }
  }
  const packages = [];
  for (const [key, entry] of entries) {
    if (!isPackage(key)) continue;
    const installedAs = installName(key);
    const name = typeof entry.name === "string" && entry.name !== "" ? entry.name : installedAs;
    packages.push({
      name,
      ...typeof entry.version === "string" ? { version: entry.version } : {},
      path: key,
      ...name !== installedAs ? { installedAs } : {},
      direct: direct.has(key),
      scope: scopeOf(entry),
      peer: entry.peer === true,
      optional: entry.optional === true,
      platformSpecific: entry.os !== void 0 || entry.cpu !== void 0,
      via: [...via.get(key) ?? []].sort(),
      source: sourceOf(entry.resolved),
      ...typeof entry.resolved === "string" ? { resolved: entry.resolved } : {},
      ...typeof entry.integrity === "string" ? { integrity: entry.integrity } : {},
      ...typeof entry.license === "string" ? { license: entry.license } : {},
      hasInstallScript: entry.hasInstallScript === true,
      bundled: entry.inBundle === true,
      dependsOn: dependsOn.get(key) ?? []
    });
  }
  if (unresolved.length) {
    warnings.push({ code: "unresolved-dependencies", file: fileName, count: unresolved.length, sample: unresolved.slice(0, 3) });
  }
  const root = entries.get("") ?? {};
  return {
    project: {
      ...typeof root.name === "string" ? { name: root.name } : {},
      ...typeof root.version === "string" ? { version: root.version } : {}
    },
    lockfileVersion,
    packages,
    warnings
  };
}

// src/inventory.ts
var InventoryError = class extends Error {
};
async function readIfExists(path) {
  try {
    return await readFile2(path, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}
var OTHER_LOCKFILES = ["yarn.lock", "pnpm-lock.yaml", "bun.lock", "bun.lockb"];
async function loadInventory(dir) {
  let info;
  try {
    info = await stat(dir);
  } catch {
    throw new InventoryError(`${dir} does not exist`);
  }
  if (!info.isDirectory()) throw new InventoryError(`${dir} is not a folder`);
  const manifestText = await readIfExists(join2(dir, "package.json"));
  const manifest = manifestText === null ? null : parsePackageJson(manifestText);
  for (const fileName of ["npm-shrinkwrap.json", "package-lock.json"]) {
    const text = await readIfExists(join2(dir, fileName));
    if (text === null) continue;
    const lock = parseLockfile(text, fileName);
    const name = manifest?.name ?? lock.project.name;
    const version = manifest?.version ?? lock.project.version;
    return {
      project: { ...name ? { name } : {}, ...version ? { version } : {} },
      source: fileName,
      lockfileVersion: lock.lockfileVersion,
      packages: lock.packages,
      warnings: lock.warnings
    };
  }
  if (!manifest) throw new InventoryError(`No package.json or package-lock.json in ${dir}`);
  const warnings = [{ code: "no-lockfile" }];
  for (const other of OTHER_LOCKFILES) {
    if (await readIfExists(join2(dir, other)) !== null) {
      warnings.push({ code: "other-lockfile", file: other });
    }
  }
  const packages = manifest.dependencies.map((dep) => ({
    name: dep.name,
    spec: dep.spec,
    path: "package.json",
    ...dep.installedAs ? { installedAs: dep.installedAs } : {},
    direct: true,
    scope: dep.scope,
    peer: dep.peer,
    optional: dep.scope === "optional",
    platformSpecific: false,
    via: [],
    source: dep.source,
    hasInstallScript: false,
    bundled: false,
    dependsOn: []
  }));
  return {
    project: {
      ...manifest.name ? { name: manifest.name } : {},
      ...manifest.version ? { version: manifest.version } : {}
    },
    source: "package.json",
    packages,
    warnings
  };
}

// src/semver.ts
var SEMVER = /^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?$/;
function parseSemver(text) {
  const match = SEMVER.exec(text.trim());
  if (!match) return null;
  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
    prerelease: match[4] ? match[4].split(".") : []
  };
}
function compareIdentifiers(a, b) {
  const aNum = /^\d+$/.test(a);
  const bNum = /^\d+$/.test(b);
  if (aNum && bNum) return Math.sign(Number(a) - Number(b));
  if (aNum) return -1;
  if (bNum) return 1;
  return a < b ? -1 : a > b ? 1 : 0;
}
function compareSemver(a, b) {
  const core = a.major - b.major || a.minor - b.minor || a.patch - b.patch;
  if (core !== 0) return Math.sign(core);
  if (!a.prerelease.length || !b.prerelease.length) return Math.sign(b.prerelease.length - a.prerelease.length);
  for (let i = 0; i < Math.max(a.prerelease.length, b.prerelease.length); i++) {
    const x = a.prerelease[i];
    const y = b.prerelease[i];
    if (x === void 0) return -1;
    if (y === void 0) return 1;
    const order = compareIdentifiers(x, y);
    if (order !== 0) return order;
  }
  return 0;
}

// src/group.ts
function groupByVersion(packages) {
  const groups = /* @__PURE__ */ new Map();
  for (const p of packages) {
    const key = `${p.name}@${p.version ?? p.spec ?? ""}`;
    const group = groups.get(key);
    if (group) group.copies.push(p);
    else {
      groups.set(key, {
        name: p.name,
        ...p.version ? { version: p.version } : {},
        ...p.spec ? { spec: p.spec } : {},
        copies: [p]
      });
    }
  }
  return [...groups.values()];
}
function placement(group) {
  return {
    paths: group.copies.map((p) => p.path),
    direct: group.copies.some((p) => p.direct),
    devOnly: group.copies.every((p) => p.scope === "dev"),
    platformSpecific: group.copies.some((p) => p.platformSpecific),
    via: [...new Set(group.copies.flatMap((p) => p.via))].sort()
  };
}

// src/data/popular.ts
var POPULAR_TARGETS = ["semver", "minimatch", "debug", "ansi-styles", "brace-expansion", "strip-ansi", "ansi-regex", "ms", "supports-color", "chalk", "commander", "lru-cache", "string-width", "wrap-ansi", "tslib", "picomatch", "emoji-regex", "glob", "type-fest", "color-name", "eslint-visitor-keys", "color-convert", "ajv", "minipass", "source-map", "balanced-match", "readable-stream", "which", "glob-parent", "escape-string-regexp", "has-flag", "find-up", "locate-path", "json-schema-traverse", "p-limit", "yallist", "safe-buffer", "uuid", "p-locate", "undici-types", "ignore", "iconv-lite", "signal-exit", "esbuild", "is-fullwidth-code-point", "js-yaml", "entities", "globals", "postcss", "isexe", "isarray", "path-key", "string_decoder", "argparse", "ws", "mime-db", "resolve", "agent-base", "@esbuild/linux-x64", "yargs-parser", "mime-types", "acorn", "estraverse", "cross-spawn", "react-is", "picocolors", "fs-extra", "hasown", "nanoid", "yargs", "resolve-from", "shebang-command", "pretty-format", "json5", "https-proxy-agent", "path-to-regexp", "path-exists", "punycode", "js-tokens", "cliui", "shebang-regex", "@babel/types", "chokidar", "strip-json-comments", "inherits", "webidl-conversions", "get-stream", "eslint-scope", "cookie", "@babel/parser", "qs", "is-number", "whatwg-url", "@types/estree", "tr46", "convert-source-map", "is-glob", "braces", "fast-deep-equal", "form-data", "lodash", "@babel/helper-validator-identifier", "electron-to-chromium", "fill-range", "function-bind", "readdirp", "escalade", "graceful-fs", "negotiator", "is-stream", "camelcase", "@babel/runtime", "yocto-queue", "to-regex-range", "node-fetch", "micromatch", "node-releases", "get-intrinsic", "universalify", "path-scurry", "jsesc", "browserslist", "es-errors", "statuses", "@radix-ui/react-primitive", "magic-string", "rimraf", "is-extglob", "@jridgewell/trace-mapping", "@jridgewell/resolve-uri", "http-errors", "onetime", "has-symbols", "es-define-property", "gopd", "util-deprecate", "object-assign", "jiti", "yaml", "dotenv", "@babel/generator", "@babel/template", "imurmurhash", "postcss-selector-parser", "fast-glob", "update-browserslist-db", "@types/node", "@babel/compat-data", "eventemitter3", "callsites", "http-proxy-agent", "detect-libc", "espree", "execa", "@babel/core", "@babel/helpers", "concat-map", "source-map-js", "tinyglobby", "call-bind-apply-helpers", "flat-cache", "fdir", "pify", "@jest/types", "normalize-path", "is-core-module", "eslint", "minimist", "estree-walker", "file-entry-cache", "object-inspect", "buffer", "uri-js", "import-fresh", "@babel/helper-module-transforms", "optionator", "flatted", "math-intrinsics", "safer-buffer", "y18n", "@babel/helper-module-imports", "mkdirp", "dunder-proto", "path-parse", "fastq", "levn", "@babel/helper-compilation-targets", "@babel/helper-string-parser", "keyv", "get-proto", "csstype", "npm-run-path", "fast-json-stable-stringify", "reusify", "@babel/helper-plugin-utils", "kind-of", "mime", "caniuse-lite", "lines-and-columns", "fast-levenshtein", "supports-preserve-symlinks-flag", "make-dir", "slash", "prelude-ls", "typescript", "strip-bom", "parent-module", "esutils", "ci-info", "@smithy/util-utf8", "type-check", "mimic-fn", "@babel/helper-validator-option", "@types/json-schema", "@rolldown/pluginutils", "side-channel-list", "json-buffer", "raw-body", "has-tostringtag", "wrappy", "diff", "jackspeak", "baseline-browser-mapping", "deep-is", "foreground-child", "@eslint/js", "anymatch", "natural-compare", "esquery", "@eslint-community/regexpp", "es-set-tostringtag", "acorn-jsx", "parse5", "finalhandler", "parse-json", "depd", "axios", "run-parallel", "source-map-support", "esrecurse", "call-bound", "content-disposition", "human-signals", "ts-api-utils", "ansi-escapes", "jest-util", "send", "@opentelemetry/core", "type-is", "encodeurl", "once", "cosmiconfig", "lodash.merge", "json-stable-stringify-without-jsonify", "open", "prettier", "@eslint/eslintrc", "is-arrayish", "@jridgewell/sourcemap-codec", "gensync", "word-wrap", "express", "arg", "jsonfile", "schema-utils", "@smithy/is-array-buffer", "@typescript-eslint/types", "chownr", "delayed-stream", "@smithy/util-buffer-from", "asynckit", "tapable", "enhanced-resolve", "aria-query", "indent-string", "bytes", "binary-extensions", "ini", "@radix-ui/react-context", "doctrine", "queue-microtask", "accepts", "merge2", "get-caller-file", "@humanwhocodes/retry", "@jridgewell/gen-mapping", "@typescript-eslint/typescript-estree", "jest-worker", "proxy-from-env", "clsx", "side-channel-map", "@typescript-eslint/visitor-keys", "fresh", "restore-cursor", "on-finished", "is-plain-obj", "ipaddr.js", "pathe", "@jest/schemas", "base64-js", "@smithy/types", "require-directory", "tough-cookie", "is-binary-path", "body-parser", "postcss-value-parser", "media-typer", "setprototypeof", "side-channel-weakmap", "@typescript-eslint/tsconfig-utils", "@isaacs/cliui", "@rollup/rollup-linux-x64-gnu", "is-wsl", "retry", "@aws-sdk/types", "@types/react-dom", "combined-stream", "es-object-atoms", "@eslint/core", "whatwg-mimetype", "domutils", "@rollup/rollup-linux-x64-musl", "core-util-is", "@typescript-eslint/scope-manager", "esprima", "loose-envify", "cookie-signature", "follow-redirects", "cli-cursor", "strip-final-newline", "@typescript-eslint/project-service", "eastasianwidth", "json-parse-even-better-errors", "sprintf-js", "path-type", "content-type", "es-module-lexer", "@nodelib/fs.scandir", "write-file-atomic", "@eslint/plugin-kit", "ieee754", "prop-types", "require-from-string", "dom-serializer", "call-bind", "@eslint/config-array", "has-property-descriptors", "@nodelib/fs.stat", "merge-descriptors", "slice-ansi", "rxjs", "p-map", "toidentifier", "globby", "domhandler", "async", "@babel/helper-globals", "pirates", "@opentelemetry/semantic-conventions", "@typescript-eslint/utils", "date-fns", "is-docker", "tar", "which-typed-array", "ajv-formats", "@opentelemetry/api-logs", "@opentelemetry/resources", "side-channel", "cjs-module-lexer", "range-parser", "@humanfs/node", "define-data-property", "node-addon-api", "pako", "lilconfig", "fast-uri", "ip-address", "fs.realpath", "@img/sharp-libvips-linuxmusl-x64", "cssesc", "@opentelemetry/instrumentation", "domelementtype", "hosted-git-info", "@eslint/object-schema", "etag", "@eslint/config-helpers", "package-json-from-dist", "@humanfs/core", "htmlparser2", "jest-message-util", "for-each", "pkg-dir", "unpipe", "buffer-from", "es-abstract", "is-unicode-supported", "@types/yargs", "is-callable", "fast-xml-parser", "istanbul-lib-instrument", "escape-html", "is-regex", "dom-accessibility-api", "css-tree", "error-ex", "ee-first", "@types/unist", "log-symbols", "path-is-absolute", "end-of-stream", "@vitest/utils", "object.assign", "object-keys", "tinyexec", "scheduler", "p-try", "process-nextick-args", "vary", "@babel/traverse", "@pkgjs/parseargs", "@types/babel__generator", "kleur", "zod", "merge-stream", "available-typed-arrays", "mute-stream", "is-typed-array", "safe-regex-test", "tsconfig-paths", "minizlib", "tar-stream", "@floating-ui/core", "jose", "deepmerge", "get-tsconfig", "set-function-length", "@vitest/spy", "css-select", "@types/babel__core", "forwarded", "react", "@typescript-eslint/parser", "ajv-keywords", "define-properties", "is-generator-function", "regexp.prototype.flags", "acorn-walk", "pump", "data-uri-to-buffer", "object-hash", "jsdom", "nopt", "@babel/plugin-syntax-jsx", "@floating-ui/dom", "tiny-invariant", "strip-indent", "d3-array", "chai", "@babel/code-frame", "@typescript-eslint/eslint-plugin", "proxy-addr", "parseurl", "@floating-ui/utils", "ora", "html-encoding-sniffer", "pnpm", "whatwg-encoding", "events", "@typescript-eslint/type-utils", "env-paths", "internal-slot", "string.prototype.trimend", "extend", "resolve-pkg-maps", "istanbul-lib-coverage", "react-dom", "is-number-object", "@radix-ui/primitive", "is-plain-object", "string.prototype.trimstart", "@babel/plugin-syntax-typescript", "jest-diff", "define-lazy-prop", "globalthis", "which-boxed-primitive", "@vitest/expect", "sax", "@floating-ui/react-dom", "@vitest/pretty-format", "internmap", "@radix-ui/react-compose-refs", "is-symbol", "@eslint-community/eslint-utils", "bl", "serve-static", "get-symbol-description", "is-shared-array-buffer", "functions-have-names", "array-buffer-byte-length", "socks-proxy-agent", "extend-shallow", "@radix-ui/react-use-layout-effect", "function.prototype.name", "is-bigint", "is-string", "protobufjs", "tmp", "is-date-object", "lightningcss-linux-x64-musl", "proc-log", "long", "@opentelemetry/sdk-trace-base", "nth-check", "d3-path", "@types/babel__template", "jest-regex-util", "@radix-ui/react-use-controllable-state", "jest-mock", "socks", "lightningcss", "assertion-error", "es-to-primitive", "tinyrainbow", "possible-typed-array-names", "figures", "xml-name-validator", "any-promise", "d3-shape", "terser", "std-env", "is-array-buffer", "safe-array-concat", "@aws-sdk/token-providers", "data-urls", "d3-interpolate", "@radix-ui/react-dismissable-layer", "set-function-name", "css-what", "typed-array-length", "typed-array-byte-offset", "thenify", "mz", "react-remove-scroll", "@radix-ui/react-id", "is-weakset", "is-boolean-object", "@alloc/quick-lru", "html-escaper", "has-bigints", "@aws-sdk/credential-provider-node", "lightningcss-linux-x64-gnu", "@radix-ui/react-presence", "w3c-xmlserializer", "istanbul-reports", "@babel/helper-annotate-as-pure", "typed-array-buffer", "@nodelib/fs.walk", "sharp", "arraybuffer.prototype.slice", "d3-format", "has-proto", "d3-timer", "lodash.isplainobject", "@aws-sdk/util-endpoints", "@radix-ui/react-use-callback-ref", "d3-time-format", "is-weakref", "autoprefixer", "istanbul-lib-report", "postcss-load-config", "strnum", "core-js", "@vitest/snapshot", "@aws-sdk/credential-provider-env", "define-property", "@sinonjs/fake-timers", "@aws-sdk/credential-provider-web-identity", "clone", "normalize-package-data", "d3-color", "d3-time", "colorette", "is-negative-zero", "unbox-primitive", "data-view-byte-length", "data-view-buffer", "regenerator-runtime", "is-set", "saxes", "decimal.js", "@aws-sdk/core", "@radix-ui/react-portal", "d3-scale", "dequal", "which-collection", "cli-width", "@radix-ui/react-use-escape-keydown", "@swc/helpers", "data-view-byte-offset", "@aws-sdk/util-user-agent-node", "is-map", "is-path-inside", "xtend", "is-finalizationregistry", "import-in-the-middle", "xmlbuilder", "@sinclair/typebox", "is-async-function", "tsx", "d3-ease", "jwa", "@aws-sdk/middleware-user-agent", "@types/express-serve-static-core", "thenify-all", "@jridgewell/remapping", "@vitest/runner", "decamelize", "clean-stack", "abbrev", "@aws-sdk/middleware-logger", "type-detect", "@radix-ui/react-collection", "@radix-ui/react-focus-scope", "loader-utils", "mimic-response", "string.prototype.trim", "fraction.js", "ast-types", "which-builtin-type", "array-includes", "@bcoe/v8-coverage", "expect", "@types/d3-shape", "@smithy/protocol-http", "cli-spinners", "@types/d3-time", "@types/d3-color", "@radix-ui/react-focus-guards", "sucrase", "typed-array-byte-length", "@radix-ui/react-popper", "aria-hidden", "escodegen", "@types/d3-array", "bn.js", "split2", "http-cache-semantics", "utils-merge", "buffer-crc32", "boolbase", "@smithy/fetch-http-handler", "@types/d3-path", "@ungap/structured-clone", "@radix-ui/react-direction", "react-remove-scroll-bar", "@types/send", "mdn-data", "cors", "@types/express", "is-weakmap", "reflect.getprototypeof", "jest-haste-map", "eslint-config-prettier", "postcss-import", "neo-async", "array-union", "ssri", "@types/d3-interpolate", "@aws-sdk/middleware-host-header", "@radix-ui/react-visually-hidden", "@babel/helper-replace-supers", "@radix-ui/react-arrow", "stop-iteration-iterator", "@aws-sdk/credential-provider-process", "istanbul-lib-source-maps", "dedent", "is-data-view", "@smithy/signature-v4", "redent", "@aws-sdk/credential-provider-http", "is-promise", "object.values", "@istanbuljs/schema", "@sindresorhus/is", "own-keys", "@jest/fake-timers", "safe-push-apply", "cssstyle", "destroy", "@jest/transform", "react-transition-group", "@babel/helper-member-expression-to-functions", "ts-interface-checker", "dom-helpers", "@opentelemetry/api", "@img/sharp-linux-x64", "isobject", "array.prototype.flatmap", "@types/ws", "es-shim-unscopables", "vitest", "array.prototype.flat", "@babel/plugin-syntax-import-attributes", "gcp-metadata", "@emnapi/runtime", "@types/chai", "@types/prop-types", "@types/d3-ease", "@babel/helper-create-class-features-plugin", "@radix-ui/react-roving-focus", "@jest/environment", "jest-matcher-utils", "symbol-tree", "detect-node-es", "test-exclude", "dlv", "@vitest/mocker", "@smithy/property-provider", "xmlchars", "webpack-sources", "@smithy/util-middleware", "shell-quote", "smart-buffer", "set-proto", "graphemer", "@aws-sdk/region-config-resolver", "@aws-sdk/util-user-agent-browser", "gaxios", "is-extendable", "@radix-ui/react-dialog", "vite", "get-nonce", "is-potential-custom-element-name", "@types/d3-timer", "@smithy/querystring-builder", "inflight", "@radix-ui/react-use-size", "leven", "@tailwindcss/oxide-linux-x64-musl", "@aws-sdk/middleware-recursion-detection", "read-cache", "@types/ms", "@aws-sdk/xml-builder", "google-auth-library", "why-is-node-running", "aggregate-error", "setimmediate", "read-pkg", "@smithy/smithy-client", "react-hook-form", "methods", "@sinonjs/commons", "object.entries", "babel-jest", "@types/serve-static", "is-interactive", "event-target-shim", "jest-get-type", "postcss-js", "@rollup/pluginutils", "tldts-core", "class-variance-authority", "@napi-rs/wasm-runtime", "@openai/codex", "@jest/console", "@radix-ui/react-use-previous", "pure-rand", "object.fromentries", "babel-plugin-istanbul", "dir-glob", "siginfo", "jest-validate", "@smithy/middleware-endpoint", "babel-plugin-polyfill-corejs3", "@types/istanbul-lib-coverage", "babel-plugin-jest-hoist", "async-function", "array-flatten", "didyoumean", "tinybench", "get-east-asian-width", "@smithy/shared-ini-file-loader", "dayjs", "recharts", "@jest/test-result", "@radix-ui/rect", "@octokit/types", "@babel/plugin-transform-react-jsx-source", "@tootallnate/once", "@protobufjs/utf8", "@protobufjs/codegen", "rollup", "@radix-ui/number", "@smithy/core", "@types/qs", "jest-environment-node", "@protobufjs/inquire", "@babel/plugin-transform-modules-commonjs", "ansi-colors", "jest-resolve", "@smithy/util-base64", "cssom", "@smithy/credential-provider-imds", "ecdsa-sig-formatter", "eslint-import-resolver-node", "camelcase-css", "immer", "victory-vendor", "@smithy/middleware-serde", "@tailwindcss/node", "@types/yargs-parser", "@radix-ui/react-label", "@babel/helper-optimise-call-expression", "process", "@aws-sdk/nested-clients", "@smithy/url-parser", "fast-equals", "@noble/hashes", "jest-snapshot", "@tailwindcss/oxide", "@smithy/middleware-stack", "cli-truncate", "eslint-plugin-import", "@testing-library/dom", "webpack", "@csstools/css-tokenizer", "@smithy/util-retry", "serialize-javascript", "@smithy/service-error-classification", "@types/react", "@radix-ui/react-dropdown-menu", "jest-docblock", "sisteransi", "@aws-sdk/credential-provider-ini", "postcss-nested", "@smithy/querystring-parser", "lie", "@smithy/util-stream", "@colors/colors", "requires-port", "string-length", "web-streams-polyfill", "@radix-ui/react-tooltip", "@smithy/node-config-provider", "@octokit/openapi-types", "diff-sequences", "unist-util-visit", "@smithy/util-uri-escape", "@types/istanbul-reports", "tar-fs", "expect-type", "is-buffer", "@testing-library/jest-dom", "@types/deep-eql", "terser-webpack-plugin", "unist-util-visit-parents", "@tanstack/query-core", "file-type", "watchpack", "@radix-ui/react-separator", "synckit", "babel-preset-jest", "@smithy/middleware-retry", "@smithy/util-hex-encoding", "@radix-ui/react-menu", "eslint-plugin-react", "prompts", "@types/body-parser", "find-cache-dir", "unist-util-is", "make-fetch-happen", "chardet", "jest-watcher", "core-js-compat", "jws", "stack-utils", "is-obj", "@types/range-parser", "@radix-ui/react-select", "jest-runtime", "@smithy/util-endpoints", "inquirer", "rfdc", "unist-util-stringify-position", "import-local", "@radix-ui/react-collapsible", "through2", "@smithy/util-defaults-mode-node", "@radix-ui/react-popover", "regjsparser", "node-gyp", "string.prototype.matchall", "unplugin", "micromark-util-symbol", "color", "decimal.js-light", "nwsapi", "abort-controller", "spdx-expression-parse", "@radix-ui/react-tabs", "@protobufjs/eventemitter", "jest", "@tanstack/react-query", "jsonwebtoken", "@jest/reporters", "@protobufjs/fetch", "tailwindcss", "unique-filename", "make-error", "color-string", "@hookform/resolvers", "glob-to-regexp", "bluebird", "@adobe/css-tools", "@tailwindcss/oxide-linux-x64-gnu", "ts-node", "@smithy/hash-node", "is-descriptor", "@inquirer/type", "psl", "typescript-eslint", "wordwrap", "jest-cli", "@csstools/css-calc", "resolve-cwd", "@types/json5", "@csstools/css-parser-algorithms", "@jest/globals", "@protobufjs/aspromise", "@img/sharp-linuxmusl-x64", "@radix-ui/react-progress", "@jest/expect-utils", "fflate", "get-package-type", "@types/hast", "jest-leak-detector", "@types/istanbul-lib-report", "@babel/plugin-transform-classes", "@types/mdast", "pathval", "safe-stable-stringify", "node-int64", "@radix-ui/react-toggle", "@babel/helper-define-polyfill-provider", "loupe", "char-regex", "@babel/plugin-transform-block-scoping", "jest-runner", "eslint-module-utils", "decompress-response", "uglify-js", "@smithy/util-defaults-mode-browser", "@radix-ui/react-avatar", "jest-circus", "micromark-util-character", "google-logging-utils", "regexpu-core", "lz-string", "min-indent", "@babel/plugin-syntax-numeric-separator", "@babel/plugin-syntax-optional-catch-binding", "fb-watchman", "bser", "@babel/plugin-transform-spread", "deep-eql", "@babel/plugin-syntax-top-level-await", "@babel/plugin-syntax-nullish-coalescing-operator", "zod-to-json-schema", "progress", "@smithy/util-body-length-browser", "@babel/plugin-transform-parameters", "@jest/source-map", "immediate", "@aws-sdk/client-sso", "@babel/plugin-syntax-object-rest-spread", "normalize-url", "@smithy/config-resolver", "@babel/plugin-syntax-logical-assignment-operators", "@protobufjs/pool", "jest-changed-files", "@babel/plugin-syntax-json-strings", "@csstools/color-helpers", "@types/lodash", "webpack-virtual-modules", "jest-resolve-dependencies", "through", "util", "micromark-util-types", "cacache", "@types/stack-utils", "@emnapi/wasi-threads", "axobject-query", "@pkgr/core", "@radix-ui/react-scroll-area", "arrify", "@babel/plugin-transform-computed-properties", "array.prototype.findlastindex", "@opentelemetry/sdk-metrics", "@babel/plugin-transform-for-of", "@emnapi/core"];
var KNOWN_PACKAGES = ["-", "0x0lobersyko", "2-thenable", "666-tea", "7zip-bin", "@0no-co/graphql.web", "@0no-co/graphqlsp", "@11ty/eleventy", "@75lb/deep-merge", "@a2a-js/sdk", "@aashutoshrathi/word-wrap", "@ably/chat", "@ably/msgpack-js", "@acemir/cssom", "@achrinza/node-ipc", "@actions/artifact", "@actions/core", "@actions/exec", "@actions/github", "@actions/glob", "@actions/http-client", "@actions/io", "@actions/tool-cache", "@activepieces/pieces-framework", "@activepieces/shared", "@acuminous/bitsyntax", "@adiwajshing/keyed-db", "@adobe/css-tools", "@adora-so/adora-js", "@adraffy/ens-normalize", "@aduh95/viz.js", "@adyen/adyen-web", "@ag-grid-community/client-side-row-model", "@ag-grid-community/core", "@ag-grid-community/csv-export", "@ag-grid-community/react", "@ag-grid-community/styles", "@ag-grid-enterprise/clipboard", "@ag-grid-enterprise/column-tool-panel", "@ag-grid-enterprise/core", "@ag-grid-enterprise/excel-export", "@ag-grid-enterprise/menu", "@ag-grid-enterprise/rich-select", "@ag-grid-enterprise/row-grouping", "@ag-grid-enterprise/server-side-row-model", "@ag-grid-enterprise/set-filter", "@ag-grid-enterprise/side-bar", "@ag-ui/client", "@ag-ui/core", "@ag-ui/encoder", "@ag-ui/proto", "@agentclientprotocol/claude-agent-acp", "@agentclientprotocol/sdk", "@ai-sdk/amazon-bedrock", "@ai-sdk/anthropic", "@ai-sdk/azure", "@ai-sdk/cerebras", "@ai-sdk/cohere", "@ai-sdk/deepseek", "@ai-sdk/fireworks", "@ai-sdk/gateway", "@ai-sdk/google", "@ai-sdk/google-vertex", "@ai-sdk/groq", "@ai-sdk/mcp", "@ai-sdk/mistral", "@ai-sdk/openai", "@ai-sdk/openai-compatible", "@ai-sdk/perplexity", "@ai-sdk/provider", "@ai-sdk/provider-utils", "@ai-sdk/react", "@ai-sdk/solid", "@ai-sdk/svelte", "@ai-sdk/togetherai", "@ai-sdk/ui-utils", "@ai-sdk/vue", "@ai-sdk/xai", "@ajhgwdjnpm/aut-at-nulla-perferendis", "@ajhgwdjnpm/quas-mollitia-aspernatur-reprehenderit", "@ajhgwdjnpm/quia-harum-molestias-eos", "@aklinker1/rollup-plugin-visualizer", "@alcalzone/ansi-tokenize", "@alcalzone/release-script", "@alcalzone/release-script-plugin-iobroker", "@alcalzone/release-script-plugin-license", "@algolia/abtesting", "@algolia/autocomplete-core", "@algolia/autocomplete-plugin-algolia-insights", "@algolia/autocomplete-preset-algolia", "@algolia/autocomplete-shared", "@algolia/cache-browser-local-storage", "@algolia/cache-common", "@algolia/cache-in-memory", "@algolia/client-abtesting", "@algolia/client-account", "@algolia/client-analytics", "@algolia/client-common", "@algolia/client-insights", "@algolia/client-personalization", "@algolia/client-query-suggestions", "@algolia/client-search", "@algolia/events", "@algolia/ingestion", "@algolia/logger-common", "@algolia/logger-console", "@algolia/monitoring", "@algolia/recommend", "@algolia/requester-browser-xhr", "@algolia/requester-common", "@algolia/requester-fetch", "@algolia/requester-node-http", "@algolia/transporter", "@alib/build-scripts", "@alicloud/openapi-client", "@alicloud/tea-typescript", "@alicloud/tea-util", "@alifd/babel-preset-next", "@alifd/build-plugin-lowcode", "@alifd/next", "@alifd/theme-2", "@alloc/quick-lru", "@amcharts/amcharts5", "@amplitude/analytics-browser", "@amplitude/analytics-client-common", "@amplitude/analytics-connector", "@amplitude/analytics-core", "@amplitude/analytics-node", "@amplitude/analytics-remote-config", "@amplitude/analytics-types", "@amplitude/engagement-browser", "@amplitude/experiment-core", "@amplitude/experiment-js-client", "@amplitude/plugin-autocapture-browser", "@amplitude/plugin-custom-enrichment-browser", "@amplitude/plugin-network-capture-browser", "@amplitude/plugin-page-url-enrichment-browser", "@amplitude/plugin-page-view-tracking-browser", "@amplitude/plugin-session-replay-browser", "@amplitude/plugin-web-vitals-browser", "@amplitude/rrdom", "@amplitude/rrweb", "@amplitude/rrweb-packer", "@amplitude/rrweb-plugin-console-record", "@amplitude/rrweb-snapshot", "@amplitude/rrweb-types", "@amplitude/rrweb-utils", "@amplitude/session-replay-browser", "@amplitude/targeting", "@amplitude/types", "@amplitude/ua-parser-js", "@amplitude/utils", "@ampproject/remapping", "@analogjs/vite-plugin-angular", "@analytics/cookie-utils", "@analytics/core", "@analytics/global-storage-utils", "@analytics/localstorage-utils", "@analytics/session-storage-utils", "@analytics/storage-utils", "@analytics/type-utils", "@anatine/zod-openapi", "@andersbakken/blessed", "@andrewbranch/untar.js", "@angular-builders/common", "@angular-builders/custom-webpack", "@angular-devkit/architect", "@angular-devkit/build-angular", "@angular-devkit/build-ng-packagr", "@angular-devkit/build-optimizer", "@angular-devkit/build-webpack", "@angular-devkit/core", "@angular-devkit/schematics", "@angular-devkit/schematics-cli", "@angular-eslint/builder", "@angular-eslint/bundled-angular-compiler", "@angular-eslint/eslint-plugin", "@angular-eslint/eslint-plugin-template", "@angular-eslint/schematics", "@angular-eslint/template-parser", "@angular-eslint/utils", "@angular/animations", "@angular/build", "@angular/cdk", "@angular/cli", "@angular/common", "@angular/compiler", "@angular/compiler-cli", "@angular/core", "@angular/elements", "@angular/flex-layout", "@angular/forms", "@angular/http", "@angular/language-service", "@angular/localize", "@angular/material", "@angular/material-moment-adapter", "@angular/platform-browser", "@angular/platform-browser-dynamic", "@angular/platform-server", "@angular/router", "@angular/service-worker", "@angular/ssr", "@angular/upgrade", "@angularclass/hmr", "@ant-design/colors", "@ant-design/cssinjs", "@ant-design/cssinjs-utils", "@ant-design/fast-color", "@ant-design/icons", "@ant-design/icons-svg", "@ant-design/icons-vue", "@ant-design/pro-layout", "@ant-design/pro-provider", "@ant-design/pro-utils", "@ant-design/react-slick", "@ant-design/web3-common", "@ant-design/web3-icons", "@antfu/eslint-config", "@antfu/install-pkg", "@antfu/ni", "@antfu/utils", "@anthropic-ai/bedrock-sdk", "@anthropic-ai/claude-agent-sdk", "@anthropic-ai/claude-agent-sdk-darwin-arm64", "@anthropic-ai/claude-agent-sdk-linux-x64", "@anthropic-ai/claude-agent-sdk-linux-x64-musl", "@anthropic-ai/claude-code", "@anthropic-ai/claude-code-darwin-arm64", "@anthropic-ai/claude-code-linux-arm64", "@anthropic-ai/claude-code-linux-x64", "@anthropic-ai/claude-code-win32-x64", "@anthropic-ai/sdk", "@anthropic-ai/vertex-sdk", "@antv/component", "@antv/coord", "@antv/data-set", "@antv/event-emitter", "@antv/g", "@antv/g-canvas", "@antv/g-math", "@antv/g2", "@antv/g6", "@antv/hierarchy", "@antv/layout", "@antv/matrix-util", "@antv/path-util", "@antv/scale", "@antv/util", "@apideck/better-ajv-errors", "@apidevtools/json-schema-ref-parser", "@apidevtools/openapi-schemas", "@apidevtools/swagger-cli", "@apidevtools/swagger-methods", "@apidevtools/swagger-parser", "@apify/consts", "@apify/log", "@apify/utilities", "@apm-js-collab/code-transformer", "@apm-js-collab/tracing-hooks", "@apollo/cache-control-types", "@apollo/client", "@apollo/composition", "@apollo/federation", "@apollo/federation-internals", "@apollo/gateway", "@apollo/protobufjs", "@apollo/query-graphs", "@apollo/query-planner", "@apollo/rover", "@apollo/server", "@apollo/server-gateway-interface", "@apollo/server-plugin-landing-page-graphql-playground", "@apollo/subgraph", "@apollo/usage-reporting-protobuf", "@apollo/utils.createhash", "@apollo/utils.dropunuseddefinitions", "@apollo/utils.fetcher", "@apollo/utils.isnodelike", "@apollo/utils.keyvaluecache", "@apollo/utils.logger", "@apollo/utils.printwithreducedwhitespace", "@apollo/utils.removealiases", "@apollo/utils.sortast", "@apollo/utils.stripsensitiveliterals", "@apollo/utils.usagereporting", "@apollo/utils.withrequired", "@apollographql/apollo-tools", "@apollographql/graphql-language-service-interface", "@apollographql/graphql-language-service-parser", "@apollographql/graphql-language-service-types", "@apollographql/graphql-language-service-utils", "@apollographql/graphql-playground-html", "@apphosting/build", "@apphosting/common", "@appium/base-driver", "@appium/base-plugin", "@appium/docutils", "@appium/logger", "@appium/schema", "@appium/strongbox", "@appium/support", "@appium/tsconfig", "@appium/types", "@applitools/css-tree", "@applitools/dom-snapshot", "@applitools/driver", "@applitools/eg-frpc", "@applitools/image", "@applitools/logger", "@applitools/screenshoter", "@applitools/snippets", "@applitools/socket", "@applitools/spec-driver-puppeteer", "@applitools/spec-driver-webdriver", "@applitools/utils", "@aptos-labs/ts-sdk", "@arcanis/slice-ansi", "@architect/asap", "@architect/inventory", "@ardatan/aggregate-error", "@ardatan/relay-compiler", "@ardatan/sync-fetch", "@arethetypeswrong/cli", "@arethetypeswrong/core", "@ariakit/core", "@ariakit/react", "@ariakit/react-core", "@ark-ui/react", "@ark/schema", "@ark/util", "@arkweid/lefthook", "@arr/every", "@as-integrations/express5", "@asamuzakjp/css-color", "@asamuzakjp/dom-selector", "@asamuzakjp/nwsapi", "@asdfgertyjhnpm/a-unde-explicabo-eaque", "@asdfgertyjhnpm/accusantium-nostrum-fugiat-veniam", "@asdfgertyjhnpm/nesciunt-molestias-reprehenderit-occaecati", "@assemblyscript/loader", "@assistant-ui/core", "@assistant-ui/react", "@assistant-ui/react-markdown", "@assistant-ui/store", "@assistant-ui/tap", "@ast-grep/cli", "@ast-grep/cli-linux-x64-gnu", "@ast-grep/napi", "@ast-grep/napi-linux-x64-gnu", "@ast-grep/napi-linux-x64-musl", "@asteasolutions/zod-to-openapi", "@astrojs/check", "@astrojs/cloudflare", "@astrojs/compiler", "@astrojs/internal-helpers", "@astrojs/language-server", "@astrojs/markdown-remark", "@astrojs/mdx", "@astrojs/node", "@astrojs/prism", "@astrojs/react", "@astrojs/rss", "@astrojs/sitemap", "@astrojs/tailwind", "@astrojs/telemetry", "@astrojs/underscore-redirects", "@astrojs/yaml2ts", "@asyncapi/avro-schema-parser", "@asyncapi/openapi-schema-parser", "@asyncapi/parser", "@asyncapi/protobuf-schema-parser", "@asyncapi/specs", "@atlaskit/analytics-next", "@atlaskit/atlassian-context", "@atlaskit/ds-lib", "@atlaskit/feature-gate-js-client", "@atlaskit/icon", "@atlaskit/platform-feature-flags", "@atlaskit/pragmatic-drag-and-drop", "@atlaskit/pragmatic-drag-and-drop-hitbox", "@atlaskit/primitives", "@atlaskit/theme", "@atlaskit/tokens", "@auth/core", "@auth/prisma-adapter", "@auth0/auth0-auth-js", "@auth0/auth0-react", "@auth0/auth0-spa-js", "@auth0/nextjs-auth0", "@ava/babel", "@ava/typescript", "@aw-web-design/x-default-browser", "@aws-amplify/analytics", "@aws-amplify/api", "@aws-amplify/api-graphql", "@aws-amplify/api-rest", "@aws-amplify/appsync-modelgen-plugin", "@aws-amplify/auth", "@aws-amplify/cache", "@aws-amplify/cli", "@aws-amplify/core", "@aws-amplify/data-schema", "@aws-amplify/data-schema-types", "@aws-amplify/datastore", "@aws-amplify/graphql-directives", "@aws-amplify/interactions", "@aws-amplify/notifications", "@aws-amplify/predictions", "@aws-amplify/pubsub", "@aws-amplify/storage", "@aws-amplify/ui", "@aws-cdk/assert", "@aws-cdk/asset-awscli-v1", "@aws-cdk/asset-kubectl-v20", "@aws-cdk/asset-node-proxy-agent-v6", "@aws-cdk/aws-iam", "@aws-cdk/aws-lambda", "@aws-cdk/aws-service-spec", "@aws-cdk/cloud-assembly-api", "@aws-cdk/cloud-assembly-schema", "@aws-cdk/cloudformation-diff", "@aws-cdk/core", "@aws-cdk/cx-api", "@aws-cdk/region-info", "@aws-cdk/service-spec-types", "@aws-crypto/cache-material", "@aws-crypto/caching-materials-manager-node", "@aws-crypto/client-node", "@aws-crypto/crc32", "@aws-crypto/crc32c", "@aws-crypto/decrypt-node", "@aws-crypto/encrypt-node", "@aws-crypto/hkdf-node", "@aws-crypto/ie11-detection", "@aws-crypto/kms-keyring-node", "@aws-crypto/material-management", "@aws-crypto/material-management-node", "@aws-crypto/raw-aes-keyring-node", "@aws-crypto/raw-keyring", "@aws-crypto/raw-rsa-keyring-node", "@aws-crypto/serialize", "@aws-crypto/sha1-browser", "@aws-crypto/sha256-browser", "@aws-crypto/sha256-js", "@aws-crypto/supports-web-crypto", "@aws-crypto/util", "@aws-lambda-powertools/commons", "@aws-lambda-powertools/logger", "@aws-lambda-powertools/metrics", "@aws-lite/ssm", "@aws-sdk/abort-controller", "@aws-sdk/chunked-blob-reader", "@aws-sdk/chunked-blob-reader-native", "@aws-sdk/client-acm", "@aws-sdk/client-api-gateway", "@aws-sdk/client-apigatewayv2", "@aws-sdk/client-appsync", "@aws-sdk/client-athena", "@aws-sdk/client-auto-scaling", "@aws-sdk/client-bedrock", "@aws-sdk/client-bedrock-agent", "@aws-sdk/client-bedrock-agent-runtime", "@aws-sdk/client-bedrock-runtime", "@aws-sdk/client-cloudformation", "@aws-sdk/client-cloudfront", "@aws-sdk/client-cloudwatch", "@aws-sdk/client-cloudwatch-logs", "@aws-sdk/client-codebuild", "@aws-sdk/client-codecommit", "@aws-sdk/client-codepipeline", "@aws-sdk/client-cognito-identity", "@aws-sdk/client-cognito-identity-provider", "@aws-sdk/client-comprehend", "@aws-sdk/client-cost-explorer", "@aws-sdk/client-documentation-generator", "@aws-sdk/client-dynamodb", "@aws-sdk/client-ec2", "@aws-sdk/client-ecr", "@aws-sdk/client-ecs", "@aws-sdk/client-eks", "@aws-sdk/client-eventbridge", "@aws-sdk/client-firehose", "@aws-sdk/client-glue", "@aws-sdk/client-iam", "@aws-sdk/client-iot", "@aws-sdk/client-iot-data-plane", "@aws-sdk/client-kendra", "@aws-sdk/client-kinesis", "@aws-sdk/client-kms", "@aws-sdk/client-lambda", "@aws-sdk/client-lex-runtime-service", "@aws-sdk/client-lex-runtime-v2", "@aws-sdk/client-location", "@aws-sdk/client-organizations", "@aws-sdk/client-personalize-events", "@aws-sdk/client-pinpoint", "@aws-sdk/client-polly", "@aws-sdk/client-rds", "@aws-sdk/client-rds-data", "@aws-sdk/client-redshift-data", "@aws-sdk/client-rekognition", "@aws-sdk/client-route-53", "@aws-sdk/client-s3", "@aws-sdk/client-sagemaker", "@aws-sdk/client-sagemaker-runtime", "@aws-sdk/client-scheduler", "@aws-sdk/client-secrets-manager", "@aws-sdk/client-service-quotas", "@aws-sdk/client-ses", "@aws-sdk/client-sesv2", "@aws-sdk/client-sfn", "@aws-sdk/client-sns", "@aws-sdk/client-sqs", "@aws-sdk/client-ssm", "@aws-sdk/client-sso", "@aws-sdk/client-sso-oidc", "@aws-sdk/client-sts", "@aws-sdk/client-textract", "@aws-sdk/client-translate", "@aws-sdk/client-wafv2", "@aws-sdk/cloudfront-signer", "@aws-sdk/config-resolver", "@aws-sdk/core", "@aws-sdk/credential-provider-cognito-identity", "@aws-sdk/credential-provider-env", "@aws-sdk/credential-provider-http", "@aws-sdk/credential-provider-imds", "@aws-sdk/credential-provider-ini", "@aws-sdk/credential-provider-login", "@aws-sdk/credential-provider-node", "@aws-sdk/credential-provider-process", "@aws-sdk/credential-provider-sso", "@aws-sdk/credential-provider-web-identity", "@aws-sdk/credential-providers", "@aws-sdk/crt-loader", "@aws-sdk/dynamodb-codec", "@aws-sdk/ec2-metadata-service", "@aws-sdk/endpoint-cache", "@aws-sdk/eventstream-codec", "@aws-sdk/eventstream-handler-node", "@aws-sdk/eventstream-marshaller", "@aws-sdk/eventstream-serde-browser", "@aws-sdk/eventstream-serde-config-resolver", "@aws-sdk/eventstream-serde-node", "@aws-sdk/eventstream-serde-universal", "@aws-sdk/fetch-http-handler", "@aws-sdk/hash-blob-browser", "@aws-sdk/hash-node", "@aws-sdk/hash-stream-node", "@aws-sdk/invalid-dependency", "@aws-sdk/is-array-buffer", "@aws-sdk/lib-dynamodb", "@aws-sdk/lib-storage", "@aws-sdk/md5-js", "@aws-sdk/middleware-bucket-endpoint", "@aws-sdk/middleware-content-length", "@aws-sdk/middleware-endpoint", "@aws-sdk/middleware-endpoint-discovery", "@aws-sdk/middleware-eventstream", "@aws-sdk/middleware-expect-continue", "@aws-sdk/middleware-flexible-checksums", "@aws-sdk/middleware-host-header", "@aws-sdk/middleware-location-constraint", "@aws-sdk/middleware-logger", "@aws-sdk/middleware-recursion-detection", "@aws-sdk/middleware-retry", "@aws-sdk/middleware-sdk-api-gateway", "@aws-sdk/middleware-sdk-ec2", "@aws-sdk/middleware-sdk-rds", "@aws-sdk/middleware-sdk-route53", "@aws-sdk/middleware-sdk-s3", "@aws-sdk/middleware-sdk-s3-control", "@aws-sdk/middleware-sdk-sqs", "@aws-sdk/middleware-sdk-sts", "@aws-sdk/middleware-serde", "@aws-sdk/middleware-signing", "@aws-sdk/middleware-ssec", "@aws-sdk/middleware-stack", "@aws-sdk/middleware-user-agent", "@aws-sdk/middleware-websocket", "@aws-sdk/nested-clients", "@aws-sdk/node-config-provider", "@aws-sdk/node-http-handler", "@aws-sdk/property-provider", "@aws-sdk/protocol-http", "@aws-sdk/querystring-builder", "@aws-sdk/querystring-parser", "@aws-sdk/rds-signer", "@aws-sdk/region-config-resolver", "@aws-sdk/s3-presigned-post", "@aws-sdk/s3-request-presigner", "@aws-sdk/service-error-classification", "@aws-sdk/shared-ini-file-loader", "@aws-sdk/signature-v4", "@aws-sdk/signature-v4-crt", "@aws-sdk/signature-v4-multi-region", "@aws-sdk/smithy-client", "@aws-sdk/token-providers", "@aws-sdk/types", "@aws-sdk/url-parser", "@aws-sdk/url-parser-native", "@aws-sdk/util-arn-parser", "@aws-sdk/util-base64", "@aws-sdk/util-base64-browser", "@aws-sdk/util-base64-node", "@aws-sdk/util-body-length-browser", "@aws-sdk/util-body-length-node", "@aws-sdk/util-buffer-from", "@aws-sdk/util-config-provider", "@aws-sdk/util-create-request", "@aws-sdk/util-defaults-mode-browser", "@aws-sdk/util-defaults-mode-node", "@aws-sdk/util-dynamodb", "@aws-sdk/util-endpoints", "@aws-sdk/util-format-url", "@aws-sdk/util-hex-encoding", "@aws-sdk/util-locate-window", "@aws-sdk/util-middleware", "@aws-sdk/util-retry", "@aws-sdk/util-stream-browser", "@aws-sdk/util-stream-node", "@aws-sdk/util-uri-escape", "@aws-sdk/util-user-agent-browser", "@aws-sdk/util-user-agent-node", "@aws-sdk/util-utf8", "@aws-sdk/util-utf8-browser", "@aws-sdk/util-utf8-node", "@aws-sdk/util-waiter", "@aws-sdk/xml-builder", "@aws/lambda-invoke-store", "@axe-core/playwright", "@azu/format-text", "@azu/style-format", "@azure-rest/core-client", "@azure/abort-controller", "@azure/arm-appservice", "@azure/arm-containerinstance", "@azure/arm-resources", "@azure/arm-storage", "@azure/communication-common", "@azure/core-asynciterator-polyfill", "@azure/core-auth", "@azure/core-client", "@azure/core-http", "@azure/core-http-compat", "@azure/core-lro", "@azure/core-paging", "@azure/core-rest-pipeline", "@azure/core-sse", "@azure/core-tracing", "@azure/core-util", "@azure/core-xml", "@azure/cosmos", "@azure/functions", "@azure/functions-extensions-base", "@azure/identity", "@azure/keyvault-common", "@azure/keyvault-keys", "@azure/keyvault-secrets", "@azure/logger", "@azure/monitor-opentelemetry", "@azure/monitor-opentelemetry-exporter", "@azure/ms-rest-js", "@azure/msal-angular", "@azure/msal-browser", "@azure/msal-common", "@azure/msal-node", "@azure/msal-react", "@azure/openai", "@azure/opentelemetry-instrumentation-azure-sdk", "@azure/search-documents", "@azure/service-bus", "@azure/storage-blob", "@azure/storage-common", "@babel/cli", "@babel/code-frame", "@babel/compat-data", "@babel/core", "@babel/eslint-parser", "@babel/eslint-plugin", "@babel/generator", "@babel/helper-annotate-as-pure", "@babel/helper-builder-binary-assignment-operator-visitor", "@babel/helper-builder-react-jsx", "@babel/helper-builder-react-jsx-experimental", "@babel/helper-call-delegate", "@babel/helper-compilation-targets", "@babel/helper-create-class-features-plugin", "@babel/helper-create-regexp-features-plugin", "@babel/helper-define-map", "@babel/helper-define-polyfill-provider", "@babel/helper-environment-visitor", "@babel/helper-explode-assignable-expression", "@babel/helper-function-name", "@babel/helper-get-function-arity", "@babel/helper-globals", "@babel/helper-hoist-variables", "@babel/helper-member-expression-to-functions", "@babel/helper-module-imports", "@babel/helper-module-transforms", "@babel/helper-optimise-call-expression", "@babel/helper-plugin-utils", "@babel/helper-regex", "@babel/helper-remap-async-to-generator", "@babel/helper-replace-supers", "@babel/helper-simple-access", "@babel/helper-skip-transparent-expression-wrappers", "@babel/helper-split-export-declaration", "@babel/helper-string-parser", "@babel/helper-validator-identifier", "@babel/helper-validator-option", "@babel/helper-wrap-function", "@babel/helpers", "@babel/highlight", "@babel/node", "@babel/parser", "@babel/plugin-bugfix-firefox-class-in-computed-class-key", "@babel/plugin-bugfix-safari-class-field-initializer-scope", "@babel/plugin-bugfix-safari-id-destructuring-collision-in-function-expression", "@babel/plugin-bugfix-safari-rest-destructuring-rhs-array", "@babel/plugin-bugfix-v8-spread-parameters-in-optional-chaining", "@babel/plugin-bugfix-v8-static-class-fields-redefine-readonly", "@babel/plugin-external-helpers", "@babel/plugin-proposal-async-generator-functions", "@babel/plugin-proposal-class-properties", "@babel/plugin-proposal-class-static-block", "@babel/plugin-proposal-decorators", "@babel/plugin-proposal-do-expressions", "@babel/plugin-proposal-dynamic-import", "@babel/plugin-proposal-export-default-from", "@babel/plugin-proposal-export-namespace-from", "@babel/plugin-proposal-function-bind", "@babel/plugin-proposal-function-sent", "@babel/plugin-proposal-json-strings", "@babel/plugin-proposal-logical-assignment-operators", "@babel/plugin-proposal-nullish-coalescing-operator", "@babel/plugin-proposal-numeric-separator", "@babel/plugin-proposal-object-rest-spread", "@babel/plugin-proposal-optional-catch-binding", "@babel/plugin-proposal-optional-chaining", "@babel/plugin-proposal-pipeline-operator", "@babel/plugin-proposal-private-methods", "@babel/plugin-proposal-private-property-in-object", "@babel/plugin-proposal-throw-expressions", "@babel/plugin-proposal-unicode-property-regex", "@babel/plugin-syntax-async-generators", "@babel/plugin-syntax-bigint", "@babel/plugin-syntax-class-properties", "@babel/plugin-syntax-class-static-block", "@babel/plugin-syntax-decorators", "@babel/plugin-syntax-dynamic-import", "@babel/plugin-syntax-export-default-from", "@babel/plugin-syntax-export-namespace-from", "@babel/plugin-syntax-flow", "@babel/plugin-syntax-import-assertions", "@babel/plugin-syntax-import-attributes", "@babel/plugin-syntax-import-meta", "@babel/plugin-syntax-json-strings", "@babel/plugin-syntax-jsx", "@babel/plugin-syntax-logical-assignment-operators", "@babel/plugin-syntax-nullish-coalescing-operator", "@babel/plugin-syntax-numeric-separator", "@babel/plugin-syntax-object-rest-spread", "@babel/plugin-syntax-optional-catch-binding", "@babel/plugin-syntax-optional-chaining", "@babel/plugin-syntax-private-property-in-object", "@babel/plugin-syntax-top-level-await", "@babel/plugin-syntax-typescript", "@babel/plugin-syntax-unicode-sets-regex", "@babel/plugin-transform-arrow-functions", "@babel/plugin-transform-async-generator-functions", "@babel/plugin-transform-async-to-generator", "@babel/plugin-transform-block-scoped-functions", "@babel/plugin-transform-block-scoping", "@babel/plugin-transform-class-properties", "@babel/plugin-transform-class-static-block", "@babel/plugin-transform-classes", "@babel/plugin-transform-computed-properties", "@babel/plugin-transform-destructuring", "@babel/plugin-transform-dotall-regex", "@babel/plugin-transform-duplicate-keys", "@babel/plugin-transform-duplicate-named-capturing-groups-regex", "@babel/plugin-transform-dynamic-import", "@babel/plugin-transform-explicit-resource-management", "@babel/plugin-transform-exponentiation-operator", "@babel/plugin-transform-export-namespace-from", "@babel/plugin-transform-flow-strip-types", "@babel/plugin-transform-for-of", "@babel/plugin-transform-function-name", "@babel/plugin-transform-json-strings", "@babel/plugin-transform-literals", "@babel/plugin-transform-logical-assignment-operators", "@babel/plugin-transform-member-expression-literals", "@babel/plugin-transform-modules-amd", "@babel/plugin-transform-modules-commonjs", "@babel/plugin-transform-modules-systemjs", "@babel/plugin-transform-modules-umd", "@babel/plugin-transform-named-capturing-groups-regex", "@babel/plugin-transform-new-target", "@babel/plugin-transform-nullish-coalescing-operator", "@babel/plugin-transform-numeric-separator", "@babel/plugin-transform-object-assign", "@babel/plugin-transform-object-rest-spread", "@babel/plugin-transform-object-super", "@babel/plugin-transform-optional-catch-binding", "@babel/plugin-transform-optional-chaining", "@babel/plugin-transform-parameters", "@babel/plugin-transform-private-methods", "@babel/plugin-transform-private-property-in-object", "@babel/plugin-transform-property-literals", "@babel/plugin-transform-react-constant-elements", "@babel/plugin-transform-react-display-name", "@babel/plugin-transform-react-inline-elements", "@babel/plugin-transform-react-jsx", "@babel/plugin-transform-react-jsx-development", "@babel/plugin-transform-react-jsx-self", "@babel/plugin-transform-react-jsx-source", "@babel/plugin-transform-react-pure-annotations", "@babel/plugin-transform-regenerator", "@babel/plugin-transform-regexp-modifiers", "@babel/plugin-transform-reserved-words", "@babel/plugin-transform-runtime", "@babel/plugin-transform-shorthand-properties", "@babel/plugin-transform-spread", "@babel/plugin-transform-sticky-regex", "@babel/plugin-transform-strict-mode", "@babel/plugin-transform-template-literals", "@babel/plugin-transform-typeof-symbol", "@babel/plugin-transform-typescript", "@babel/plugin-transform-unicode-escapes", "@babel/plugin-transform-unicode-property-regex", "@babel/plugin-transform-unicode-regex", "@babel/plugin-transform-unicode-sets-regex", "@babel/polyfill", "@babel/preset-env", "@babel/preset-es2015", "@babel/preset-flow", "@babel/preset-modules", "@babel/preset-react", "@babel/preset-stage-0", "@babel/preset-stage-2", "@babel/preset-typescript", "@babel/register", "@babel/regjsgen", "@babel/runtime", "@babel/runtime-corejs2", "@babel/runtime-corejs3", "@babel/standalone", "@babel/template", "@babel/traverse", "@babel/types", "@backstage/backend-plugin-api", "@backstage/catalog-client", "@backstage/catalog-model", "@backstage/cli", "@backstage/cli-common", "@backstage/cli-node", "@backstage/config", "@backstage/config-loader", "@backstage/errors", "@backstage/integration", "@backstage/plugin-auth-node", "@backstage/plugin-permission-common", "@backstage/plugin-permission-node", "@backstage/types", "@badeball/cypress-cucumber-preprocessor", "@bahmutov/cypress-esbuild-preprocessor", "@balena/dockerignore", "@base-org/account", "@base-ui-components/react", "@base-ui-components/utils", "@base-ui/react", "@base-ui/utils", "@base2/pretty-print-object", "@base44/sdk", "@base44/vite-plugin", "@bazel/ibazel", "@bazel/runfiles", "@bcherny/json-schema-ref-parser", "@bcoe/v8-coverage", "@beisen/babel", "@beisen/build", "@beisen/italent-thunder", "@beisen/storybook", "@beisen/storybook-react", "@beisen/ts", "@beisen/webpack", "@better-auth/core", "@better-auth/drizzle-adapter", "@better-auth/expo", "@better-auth/kysely-adapter", "@better-auth/memory-adapter", "@better-auth/mongo-adapter", "@better-auth/passkey", "@better-auth/prisma-adapter", "@better-auth/sso", "@better-auth/telemetry", "@better-auth/utils", "@better-fetch/fetch", "@biomejs/biome", "@biomejs/cli-darwin-arm64", "@biomejs/cli-darwin-x64", "@biomejs/cli-linux-arm64", "@biomejs/cli-linux-arm64-musl", "@biomejs/cli-linux-x64", "@biomejs/cli-linux-x64-musl", "@biomejs/cli-win32-arm64", "@biomejs/cli-win32-x64", "@biomejs/js-api", "@biomejs/wasm-nodejs", "@blakeembrey/template", "@blazediff/core", "@blueprintjs/core", "@blueprintjs/icons", "@bomb.sh/tab", "@borewit/text-codec", "@braidai/lang", "@braintree/asset-loader", "@braintree/browser-detection", "@braintree/event-emitter", "@braintree/extended-promise", "@braintree/iframer", "@braintree/sanitize-url", "@braintree/uuid", "@braintree/wrap-promise", "@braze/web-sdk", "@breejs/later", "@browserbasehq/sdk", "@browserbasehq/stagehand", "@budibase/handlebars-helpers", "@bufbuild/buf", "@bufbuild/buf-linux-x64", "@bufbuild/protobuf", "@bufbuild/protoc-gen-es", "@bufbuild/protoplugin", "@bugsnag/browser", "@bugsnag/core", "@bugsnag/cuid", "@bugsnag/js", "@bugsnag/node", "@bugsnag/plugin-react", "@bugsnag/safe-json-stringify", "@bugsnag/source-maps", "@builder.io/partytown", "@bull-board/api", "@bull-board/express", "@bull-board/ui", "@bundled-es-modules/cookie", "@bundled-es-modules/deepmerge", "@bundled-es-modules/glob", "@bundled-es-modules/memfs", "@bundled-es-modules/statuses", "@bundled-es-modules/tough-cookie", "@bytecodealliance/preview2-shim", "@bytecodealliance/weval", "@bytecodealliance/wizer", "@bytecodealliance/wizer-linux-x64", "@cacheable/memoize", "@cacheable/memory", "@cacheable/node-cache", "@cacheable/utils", "@calcom/embed-core", "@calcom/embed-react", "@calcom/embed-snippet", "@callstack/react-theme-provider", "@callstack/reassure-measure", "@canvas/image-data", "@capacitor/android", "@capacitor/app", "@capacitor/assets", "@capacitor/camera", "@capacitor/cli", "@capacitor/core", "@capacitor/device", "@capacitor/docgen", "@capacitor/ios", "@capacitor/keyboard", "@capacitor/preferences", "@capacitor/push-notifications", "@capacitor/status-bar", "@capsizecss/core", "@capsizecss/unpack", "@carbon/icons-react", "@casl/ability", "@casl/react", "@castleio/castle-js", "@cdklabs/tskb", "@cdktf/hcl2json", "@cfcs/core", "@cfworker/json-schema", "@chakra-ui/accordion", "@chakra-ui/alert", "@chakra-ui/anatomy", "@chakra-ui/avatar", "@chakra-ui/breadcrumb", "@chakra-ui/breakpoint-utils", "@chakra-ui/button", "@chakra-ui/card", "@chakra-ui/checkbox", "@chakra-ui/clickable", "@chakra-ui/close-button", "@chakra-ui/color-mode", "@chakra-ui/control-box", "@chakra-ui/counter", "@chakra-ui/css-reset", "@chakra-ui/descendant", "@chakra-ui/dom-utils", "@chakra-ui/editable", "@chakra-ui/event-utils", "@chakra-ui/focus-lock", "@chakra-ui/form-control", "@chakra-ui/hooks", "@chakra-ui/icon", "@chakra-ui/icons", "@chakra-ui/image", "@chakra-ui/input", "@chakra-ui/layout", "@chakra-ui/lazy-utils", "@chakra-ui/live-region", "@chakra-ui/media-query", "@chakra-ui/menu", "@chakra-ui/modal", "@chakra-ui/number-input", "@chakra-ui/number-utils", "@chakra-ui/object-utils", "@chakra-ui/pin-input", "@chakra-ui/popover", "@chakra-ui/popper", "@chakra-ui/portal", "@chakra-ui/progress", "@chakra-ui/provider", "@chakra-ui/radio", "@chakra-ui/react", "@chakra-ui/react-children-utils", "@chakra-ui/react-context", "@chakra-ui/react-env", "@chakra-ui/react-types", "@chakra-ui/react-use-animation-state", "@chakra-ui/react-use-callback-ref", "@chakra-ui/react-use-controllable-state", "@chakra-ui/react-use-disclosure", "@chakra-ui/react-use-event-listener", "@chakra-ui/react-use-focus-effect", "@chakra-ui/react-use-focus-on-pointer-down", "@chakra-ui/react-use-interval", "@chakra-ui/react-use-latest-ref", "@chakra-ui/react-use-merge-refs", "@chakra-ui/react-use-outside-click", "@chakra-ui/react-use-pan-event", "@chakra-ui/react-use-previous", "@chakra-ui/react-use-safe-layout-effect", "@chakra-ui/react-use-size", "@chakra-ui/react-use-timeout", "@chakra-ui/react-use-update-effect", "@chakra-ui/react-utils", "@chakra-ui/select", "@chakra-ui/shared-utils", "@chakra-ui/skeleton", "@chakra-ui/skip-nav", "@chakra-ui/slider", "@chakra-ui/spinner", "@chakra-ui/stat", "@chakra-ui/stepper", "@chakra-ui/styled-system", "@chakra-ui/switch", "@chakra-ui/system", "@chakra-ui/table", "@chakra-ui/tabs", "@chakra-ui/tag", "@chakra-ui/textarea", "@chakra-ui/theme", "@chakra-ui/theme-tools", "@chakra-ui/theme-utils", "@chakra-ui/toast", "@chakra-ui/tooltip", "@chakra-ui/transition", "@chakra-ui/utils", "@chakra-ui/visually-hidden", "@changesets/apply-release-plan", "@changesets/assemble-release-plan", "@changesets/changelog-git", "@changesets/changelog-github", "@changesets/cli", "@changesets/config", "@changesets/errors", "@changesets/get-dependents-graph", "@changesets/get-github-info", "@changesets/get-release-plan", "@changesets/get-version-range-type", "@changesets/git", "@changesets/logger", "@changesets/parse", "@changesets/pre", "@changesets/read", "@changesets/should-skip-package", "@changesets/types", "@changesets/write", "@chenglou/pretext", "@chevrotain/cst-dts-gen", "@chevrotain/gast", "@chevrotain/regexp-to-ast", "@chevrotain/types", "@chevrotain/utils", "@choojs/findup", "@chromatic-com/storybook", "@ckeditor/ckeditor5-adapter-ckfinder", "@ckeditor/ckeditor5-alignment", "@ckeditor/ckeditor5-autoformat", "@ckeditor/ckeditor5-autosave", "@ckeditor/ckeditor5-basic-styles", "@ckeditor/ckeditor5-block-quote", "@ckeditor/ckeditor5-bookmark", "@ckeditor/ckeditor5-ckbox", "@ckeditor/ckeditor5-ckfinder", "@ckeditor/ckeditor5-clipboard", "@ckeditor/ckeditor5-cloud-services", "@ckeditor/ckeditor5-code-block", "@ckeditor/ckeditor5-core", "@ckeditor/ckeditor5-dev-utils", "@ckeditor/ckeditor5-dev-webpack-plugin", "@ckeditor/ckeditor5-easy-image", "@ckeditor/ckeditor5-editor-balloon", "@ckeditor/ckeditor5-editor-classic", "@ckeditor/ckeditor5-editor-decoupled", "@ckeditor/ckeditor5-editor-inline", "@ckeditor/ckeditor5-editor-multi-root", "@ckeditor/ckeditor5-emoji", "@ckeditor/ckeditor5-engine", "@ckeditor/ckeditor5-enter", "@ckeditor/ckeditor5-essentials", "@ckeditor/ckeditor5-find-and-replace", "@ckeditor/ckeditor5-font", "@ckeditor/ckeditor5-fullscreen", "@ckeditor/ckeditor5-heading", "@ckeditor/ckeditor5-highlight", "@ckeditor/ckeditor5-horizontal-line", "@ckeditor/ckeditor5-html-embed", "@ckeditor/ckeditor5-html-support", "@ckeditor/ckeditor5-icons", "@ckeditor/ckeditor5-image", "@ckeditor/ckeditor5-indent", "@ckeditor/ckeditor5-integrations-common", "@ckeditor/ckeditor5-language", "@ckeditor/ckeditor5-link", "@ckeditor/ckeditor5-list", "@ckeditor/ckeditor5-markdown-gfm", "@ckeditor/ckeditor5-media-embed", "@ckeditor/ckeditor5-mention", "@ckeditor/ckeditor5-minimap", "@ckeditor/ckeditor5-page-break", "@ckeditor/ckeditor5-paragraph", "@ckeditor/ckeditor5-paste-from-office", "@ckeditor/ckeditor5-react", "@ckeditor/ckeditor5-remove-format", "@ckeditor/ckeditor5-restricted-editing", "@ckeditor/ckeditor5-select-all", "@ckeditor/ckeditor5-source-editing", "@ckeditor/ckeditor5-special-characters", "@ckeditor/ckeditor5-style", "@ckeditor/ckeditor5-table", "@ckeditor/ckeditor5-theme-lark", "@ckeditor/ckeditor5-typing", "@ckeditor/ckeditor5-ui", "@ckeditor/ckeditor5-undo", "@ckeditor/ckeditor5-upload", "@ckeditor/ckeditor5-utils", "@ckeditor/ckeditor5-watchdog", "@ckeditor/ckeditor5-widget", "@ckeditor/ckeditor5-word-count", "@clack/core", "@clack/prompts", "@clawdbot/lobster", "@clerk/backend", "@clerk/clerk-react", "@clerk/express", "@clerk/react", "@clerk/shared", "@clerk/testing", "@clerk/themes", "@clerk/types", "@clickhouse/client", "@clickhouse/client-common", "@cloudflare/containers", "@cloudflare/kv-asset-handler", "@cloudflare/unenv-preset", "@cloudflare/vite-plugin", "@cloudflare/vitest-pool-workers", "@cloudflare/workerd-darwin-64", "@cloudflare/workerd-darwin-arm64", "@cloudflare/workerd-linux-64", "@cloudflare/workerd-linux-arm64", "@cloudflare/workerd-windows-64", "@cloudflare/workers-oauth-provider", "@cloudflare/workers-shared", "@cloudflare/workers-types", "@cloudinary/url-gen", "@cnakazawa/watch", "@codeceptjs/configure", "@codegenie/serverless-express", "@codemirror/autocomplete", "@codemirror/commands", "@codemirror/lang-angular", "@codemirror/lang-cpp", "@codemirror/lang-css", "@codemirror/lang-go", "@codemirror/lang-html", "@codemirror/lang-java", "@codemirror/lang-javascript", "@codemirror/lang-jinja", "@codemirror/lang-json", "@codemirror/lang-less", "@codemirror/lang-liquid", "@codemirror/lang-markdown", "@codemirror/lang-php", "@codemirror/lang-python", "@codemirror/lang-rust", "@codemirror/lang-sass", "@codemirror/lang-sql", "@codemirror/lang-vue", "@codemirror/lang-wast", "@codemirror/lang-xml", "@codemirror/lang-yaml", "@codemirror/language", "@codemirror/language-data", "@codemirror/legacy-modes", "@codemirror/lint", "@codemirror/merge", "@codemirror/search", "@codemirror/state", "@codemirror/theme-one-dark", "@codemirror/view", "@codesandbox/nodebox", "@codesandbox/sandpack-client", "@codesandbox/sandpack-react", "@codexteam/icons", "@coinbase/cdp-sdk", "@coinbase/wallet-sdk", "@colordx/core", "@colors/colors", "@commander-js/extra-typings", "@commitlint/cli", "@commitlint/config-angular", "@commitlint/config-conventional", "@commitlint/config-validator", "@commitlint/ensure", "@commitlint/execute-rule", "@commitlint/format", "@commitlint/is-ignored", "@commitlint/lint", "@commitlint/load", "@commitlint/message", "@commitlint/parse", "@commitlint/prompt", "@commitlint/prompt-cli", "@commitlint/read", "@commitlint/resolve-extends", "@commitlint/rules", "@commitlint/to-lines", "@commitlint/top-level", "@commitlint/travis-cli", "@commitlint/types", "@compiled/react", "@compodoc/compodoc", "@compodoc/live-server", "@compodoc/ngd-core", "@compodoc/ngd-transformer", "@composio/json-schema-to-zod", "@connectrpc/connect", "@connectrpc/connect-node", "@connectrpc/connect-web", "@contentful/content-source-maps", "@contentful/rich-text-html-renderer", "@contentful/rich-text-plain-text-renderer", "@contentful/rich-text-react-renderer", "@contentful/rich-text-types", "@contenthook/browser", "@contenthook/cli", "@contenthook/node", "@contrast/fn-inspect", "@conventional-changelog/git-client", "@copilotkit/aimock", "@coral-xyz/anchor", "@coral-xyz/borsh", "@corex/deepmerge", "@cosmjs/amino", "@cosmjs/crypto", "@cosmjs/encoding", "@cosmjs/json-rpc", "@cosmjs/math", "@cosmjs/proto-signing", "@cosmjs/socket", "@cosmjs/stargate", "@cosmjs/stream", "@cosmjs/tendermint-rpc", "@cosmjs/utils", "@craco/craco", "@cspell/cspell-bundled-dicts", "@cspell/cspell-json-reporter", "@cspell/cspell-performance-monitor", "@cspell/cspell-pipe", "@cspell/cspell-resolver", "@cspell/cspell-service-bus", "@cspell/cspell-types", "@cspell/cspell-worker", "@cspell/dict-ada", "@cspell/dict-al", "@cspell/dict-aws", "@cspell/dict-bash", "@cspell/dict-companies", "@cspell/dict-cpp", "@cspell/dict-cryptocurrencies", "@cspell/dict-csharp", "@cspell/dict-css", "@cspell/dict-dart", "@cspell/dict-data-science", "@cspell/dict-django", "@cspell/dict-docker", "@cspell/dict-dotnet", "@cspell/dict-elixir", "@cspell/dict-en-common-misspellings", "@cspell/dict-en-gb", "@cspell/dict-en-gb-mit", "@cspell/dict-en_us", "@cspell/dict-filetypes", "@cspell/dict-flutter", "@cspell/dict-fonts", "@cspell/dict-fsharp", "@cspell/dict-fullstack", "@cspell/dict-gaming-terms", "@cspell/dict-git", "@cspell/dict-golang", "@cspell/dict-google", "@cspell/dict-haskell", "@cspell/dict-html", "@cspell/dict-html-symbol-entities", "@cspell/dict-java", "@cspell/dict-julia", "@cspell/dict-k8s", "@cspell/dict-kotlin", "@cspell/dict-latex", "@cspell/dict-lorem-ipsum", "@cspell/dict-lua", "@cspell/dict-makefile", "@cspell/dict-markdown", "@cspell/dict-monkeyc", "@cspell/dict-node", "@cspell/dict-npm", "@cspell/dict-php", "@cspell/dict-powershell", "@cspell/dict-public-licenses", "@cspell/dict-python", "@cspell/dict-r", "@cspell/dict-ruby", "@cspell/dict-rust", "@cspell/dict-scala", "@cspell/dict-shell", "@cspell/dict-software-terms", "@cspell/dict-sql", "@cspell/dict-svelte", "@cspell/dict-swift", "@cspell/dict-terraform", "@cspell/dict-typescript", "@cspell/dict-vue", "@cspell/dict-zig", "@cspell/dynamic-import", "@cspell/filetypes", "@cspell/rpc", "@cspell/strong-weak-map", "@cspell/url", "@cspotcode/source-map-consumer", "@cspotcode/source-map-support", "@css-inline/css-inline-linux-x64-gnu", "@csstools/cascade-layer-name-parser", "@csstools/color-helpers", "@csstools/convert-colors", "@csstools/css-calc", "@csstools/css-color-parser", "@csstools/css-parser-algorithms", "@csstools/css-syntax-patches-for-csstree", "@csstools/css-tokenizer", "@csstools/media-query-list-parser", "@csstools/normalize.css", "@csstools/postcss-alpha-function", "@csstools/postcss-cascade-layers", "@csstools/postcss-color-function", "@csstools/postcss-color-function-display-p3-linear", "@csstools/postcss-color-mix-function", "@csstools/postcss-color-mix-variadic-function-arguments", "@csstools/postcss-content-alt-text", "@csstools/postcss-contrast-color-function", "@csstools/postcss-exponential-functions", "@csstools/postcss-font-format-keywords", "@csstools/postcss-font-width-property", "@csstools/postcss-gamut-mapping", "@csstools/postcss-global-data", "@csstools/postcss-gradients-interpolation-method", "@csstools/postcss-hwb-function", "@csstools/postcss-ic-unit", "@csstools/postcss-initial", "@csstools/postcss-is-pseudo-class", "@csstools/postcss-light-dark-function", "@csstools/postcss-logical-float-and-clear", "@csstools/postcss-logical-overflow", "@csstools/postcss-logical-overscroll-behavior", "@csstools/postcss-logical-resize", "@csstools/postcss-logical-viewport-units", "@csstools/postcss-media-minmax", "@csstools/postcss-media-queries-aspect-ratio-number-values", "@csstools/postcss-mixins", "@csstools/postcss-nested-calc", "@csstools/postcss-normalize-display-values", "@csstools/postcss-oklab-function", "@csstools/postcss-position-area-property", "@csstools/postcss-progressive-custom-properties", "@csstools/postcss-property-rule-prelude-list", "@csstools/postcss-random-function", "@csstools/postcss-relative-color-syntax", "@csstools/postcss-scope-pseudo-class", "@csstools/postcss-sign-functions", "@csstools/postcss-stepped-value-functions", "@csstools/postcss-syntax-descriptor-syntax-production", "@csstools/postcss-system-ui-font-family", "@csstools/postcss-text-decoration-shorthand", "@csstools/postcss-trigonometric-functions", "@csstools/postcss-unset-value", "@csstools/selector-resolve-nested", "@csstools/selector-specificity", "@csstools/utilities", "@ctrl/tinycolor", "@cubejs-client/core", "@cucumber/ci-environment", "@cucumber/cucumber", "@cucumber/cucumber-expressions", "@cucumber/gherkin", "@cucumber/gherkin-streams", "@cucumber/gherkin-utils", "@cucumber/html-formatter", "@cucumber/junit-xml-formatter", "@cucumber/message-streams", "@cucumber/messages", "@cucumber/pretty-formatter", "@cucumber/query", "@cucumber/tag-expressions", "@currents/commit-info", "@custom-elements-manifest/analyzer", "@cyclonedx/cyclonedx-library", "@cypress/browserify-preprocessor", "@cypress/code-coverage", "@cypress/grep", "@cypress/request", "@cypress/webpack-dev-server", "@cypress/webpack-preprocessor", "@cypress/xvfb", "@d-fischer/connection", "@d-fischer/rate-limiter", "@d-fischer/shared-utils", "@d-fischer/typed-event-emitter", "@dabh/diagnostics", "@dagrejs/dagre", "@dagrejs/graphlib", "@datadog/browser-core", "@datadog/browser-logs", "@datadog/browser-rum", "@datadog/browser-rum-core", "@datadog/browser-rum-react", "@datadog/datadog-api-client", "@datadog/datadog-ci", "@datadog/datadog-ci-base", "@datadog/datadog-ci-plugin-coverage", "@datadog/datadog-ci-plugin-deployment", "@datadog/datadog-ci-plugin-dora", "@datadog/datadog-ci-plugin-gate", "@datadog/datadog-ci-plugin-junit", "@datadog/datadog-ci-plugin-sarif", "@datadog/datadog-ci-plugin-sbom", "@datadog/datadog-ci-plugin-synthetics", "@datadog/flagging-core", "@datadog/libdatadog", "@datadog/native-appsec", "@datadog/native-iast-rewriter", "@datadog/native-iast-taint-tracking", "@datadog/native-metrics", "@datadog/openfeature-node-server", "@datadog/pprof", "@datadog/sketches-js", "@datadog/wasm-js-rewriter", "@dataform/core", "@datastructures-js/heap", "@date-fns/tz", "@date-fns/utc", "@date-io/core", "@date-io/date-fns", "@date-io/dayjs", "@date-io/luxon", "@date-io/moment", "@daytonaio/api-client", "@daytonaio/sdk", "@daytonaio/toolbox-api-client", "@dbml/core", "@deca-ui/react", "@deck.gl/aggregation-layers", "@deck.gl/core", "@deck.gl/extensions", "@deck.gl/geo-layers", "@deck.gl/google-maps", "@deck.gl/json", "@deck.gl/layers", "@deck.gl/mapbox", "@deck.gl/mesh-layers", "@deck.gl/react", "@deepgram/sdk", "@dependents/detective-less", "@derhuerst/http-basic", "@descope/core-js-sdk", "@devcontainers/cli", "@develar/schema-utils", "@devexpress/error-stack-parser", "@devexpress/utils", "@devicefarmer/adbkit", "@devicefarmer/adbkit-monkey", "@dimforge/rapier3d-compat", "@discordjs/builders", "@discordjs/collection", "@discordjs/formatters", "@discordjs/rest", "@discordjs/util", "@discordjs/voice", "@discordjs/ws", "@discoveryjs/json-ext", "@dnd-kit/accessibility", "@dnd-kit/collision", "@dnd-kit/core", "@dnd-kit/modifiers", "@dnd-kit/react", "@dnd-kit/sortable", "@dnd-kit/utilities", "@docsearch/core", "@docsearch/css", "@docsearch/js", "@docsearch/react", "@docusaurus/babel", "@docusaurus/bundler", "@docusaurus/core", "@docusaurus/cssnano-preset", "@docusaurus/logger", "@docusaurus/mdx-loader", "@docusaurus/module-type-aliases", "@docusaurus/plugin-content-blog", "@docusaurus/plugin-content-docs", "@docusaurus/plugin-content-pages", "@docusaurus/plugin-css-cascade-layers", "@docusaurus/plugin-debug", "@docusaurus/plugin-google-analytics", "@docusaurus/plugin-google-gtag", "@docusaurus/plugin-google-tag-manager", "@docusaurus/plugin-sitemap", "@docusaurus/plugin-svgr", "@docusaurus/preset-classic", "@docusaurus/react-loadable", "@docusaurus/theme-classic", "@docusaurus/theme-common", "@docusaurus/theme-mermaid", "@docusaurus/theme-search-algolia", "@docusaurus/theme-translations", "@docusaurus/tsconfig", "@docusaurus/types", "@docusaurus/utils", "@docusaurus/utils-common", "@docusaurus/utils-validation", "@dotenvx/dotenvx", "@drizzle-team/brocli", "@dual-bundle/import-meta-resolve", "@duckdb/duckdb-wasm", "@duckdb/node-api", "@duckdb/node-bindings", "@dxup/nuxt", "@dxup/unimport", "@dynamic-labs-wallet/core", "@dynamic-labs/sdk-api-core", "@e2b/code-interpreter", "@earendil-works/pi-agent-core", "@earendil-works/pi-ai", "@earendil-works/pi-coding-agent", "@earendil-works/pi-tui", "@ebay/nice-modal-react", "@ecies/ciphers", "@edge-runtime/cookies", "@edge-runtime/format", "@edge-runtime/node-utils", "@edge-runtime/ponyfill", "@edge-runtime/primitives", "@edge-runtime/vm", "@editorjs/editorjs", "@edsdk/flmngr-ckeditor5", "@edsdk/n1ed-react", "@effect/cluster", "@effect/experimental", "@effect/language-service", "@effect/opentelemetry", "@effect/platform", "@effect/platform-node", "@effect/platform-node-shared", "@effect/rpc", "@effect/schema", "@effect/sql", "@effect/vitest", "@egjs/agent", "@egjs/component", "@egjs/hammerjs", "@elastic/apm-rum-core", "@elastic/ecs-helpers", "@elastic/ecs-pino-format", "@elastic/elasticsearch", "@elastic/transport", "@electric-sql/client", "@electric-sql/pglite", "@electric-sql/pglite-socket", "@electric-sql/pglite-tools", "@electron-forge/cli", "@electron-forge/core", "@electron-forge/core-utils", "@electron-forge/maker-base", "@electron-forge/maker-deb", "@electron-forge/maker-squirrel", "@electron-forge/maker-zip", "@electron-forge/plugin-auto-unpack-natives", "@electron-forge/plugin-base", "@electron-forge/plugin-fuses", "@electron-forge/publisher-base", "@electron-forge/shared-types", "@electron-forge/template-base", "@electron-forge/template-webpack", "@electron-forge/template-webpack-typescript", "@electron-forge/tracer", "@electron/asar", "@electron/fuses", "@electron/get", "@electron/notarize", "@electron/osx-sign", "@electron/packager", "@electron/rebuild", "@electron/universal", "@electron/windows-sign", "@element-plus/icons-vue", "@elevenlabs/client", "@elevenlabs/elevenlabs-js", "@elevenlabs/react", "@elevenlabs/types", "@elysiajs/cors", "@ember-data/rfc395-data", "@ember/optional-features", "@ember/test-helpers", "@embroider/macros", "@embroider/shared-internals", "@embroider/test-setup", "@emmetio/abbreviation", "@emmetio/css-abbreviation", "@emmetio/css-parser", "@emmetio/html-matcher", "@emmetio/scanner", "@emmetio/stream-reader", "@emmetio/stream-reader-utils", "@emnapi/core", "@emnapi/runtime", "@emnapi/wasi-threads", "@emoji-mart/data", "@emoji-mart/react", "@emotion/babel-plugin", "@emotion/babel-plugin-jsx-pragmatic", "@emotion/babel-preset-css-prop", "@emotion/babel-utils", "@emotion/cache", "@emotion/core", "@emotion/css", "@emotion/css-prettifier", "@emotion/eslint-plugin", "@emotion/hash", "@emotion/is-prop-valid", "@emotion/jest", "@emotion/memoize", "@emotion/react", "@emotion/serialize", "@emotion/server", "@emotion/sheet", "@emotion/styled", "@emotion/styled-base", "@emotion/stylis", "@emotion/unitless", "@emotion/use-insertion-effect-with-fallbacks", "@emotion/utils", "@emotion/weak-memoize", "@emurgo/cardano-serialization-lib-browser", "@emurgo/cardano-serialization-lib-nodejs", "@endemolshinegroup/cosmiconfig-typescript-loader", "@envelop/core", "@envelop/instrumentation", "@envelop/types", "@epic-web/invariant", "@es-joy/jsdoccomment", "@es-joy/resolve.exports", "@esbuild-kit/cjs-loader", "@esbuild-kit/core-utils", "@esbuild-kit/esm-loader", "@esbuild-plugins/node-globals-polyfill", "@esbuild-plugins/node-modules-polyfill", "@esbuild-plugins/node-resolve", "@esbuild/aix-ppc64", "@esbuild/android-arm", "@esbuild/android-arm64", "@esbuild/android-x64", "@esbuild/darwin-arm64", "@esbuild/darwin-x64", "@esbuild/freebsd-arm64", "@esbuild/freebsd-x64", "@esbuild/linux-arm", "@esbuild/linux-arm64", "@esbuild/linux-ia32", "@esbuild/linux-loong64", "@esbuild/linux-mips64el", "@esbuild/linux-ppc64", "@esbuild/linux-riscv64", "@esbuild/linux-s390x", "@esbuild/linux-x64", "@esbuild/netbsd-arm64", "@esbuild/netbsd-x64", "@esbuild/openbsd-arm64", "@esbuild/openbsd-x64", "@esbuild/openharmony-arm64", "@esbuild/sunos-x64", "@esbuild/win32-arm64", "@esbuild/win32-ia32", "@esbuild/win32-x64", "@escape.tech/graphql-armor-max-depth", "@eslint-community/eslint-plugin-eslint-comments", "@eslint-community/eslint-utils", "@eslint-community/regexpp", "@eslint-react/ast", "@eslint-react/core", "@eslint-react/eff", "@eslint-react/eslint-plugin", "@eslint-react/jsx", "@eslint-react/kit", "@eslint-react/shared", "@eslint-react/tools", "@eslint-react/var", "@eslint/compat", "@eslint/config-array", "@eslint/config-helpers", "@eslint/config-inspector", "@eslint/core", "@eslint/css-tree", "@eslint/eslintrc", "@eslint/js", "@eslint/json", "@eslint/markdown", "@eslint/object-schema", "@eslint/plugin-kit", "@esm-bundle/chai", "@eth-optimism/core-utils", "@ethereumjs/common", "@ethereumjs/rlp", "@ethereumjs/tx", "@ethereumjs/util", "@ethersproject/abi", "@ethersproject/abstract-provider", "@ethersproject/abstract-signer", "@ethersproject/address", "@ethersproject/base64", "@ethersproject/basex", "@ethersproject/bignumber", "@ethersproject/bytes", "@ethersproject/constants", "@ethersproject/contracts", "@ethersproject/hash", "@ethersproject/hdnode", "@ethersproject/json-wallets", "@ethersproject/keccak256", "@ethersproject/logger", "@ethersproject/networks", "@ethersproject/pbkdf2", "@ethersproject/properties", "@ethersproject/providers", "@ethersproject/random", "@ethersproject/rlp", "@ethersproject/sha2", "@ethersproject/signing-key", "@ethersproject/solidity", "@ethersproject/strings", "@ethersproject/transactions", "@ethersproject/units", "@ethersproject/wallet", "@ethersproject/web", "@ethersproject/wordlists", "@evilmartians/lefthook", "@evocateur/npm-registry-fetch", "@ewoudenberg/difflib", "@excalidraw/excalidraw", "@exodus/bytes", "@exodus/schemasafe", "@expo-google-fonts/inter", "@expo/apple-utils", "@expo/bunyan", "@expo/cli", "@expo/code-signing-certificates", "@expo/config", "@expo/config-plugins", "@expo/config-types", "@expo/devcert", "@expo/devtools", "@expo/dom-webview", "@expo/eas-build-job", "@expo/eas-json", "@expo/env", "@expo/fingerprint", "@expo/image-utils", "@expo/json-file", "@expo/local-build-cache-provider", "@expo/log-box", "@expo/logger", "@expo/mcp-tunnel", "@expo/metro", "@expo/metro-config", "@expo/metro-runtime", "@expo/multipart-body-parser", "@expo/osascript", "@expo/package-manager", "@expo/pkcs12", "@expo/plist", "@expo/plugin-help", "@expo/plugin-warn-if-update-available", "@expo/prebuild-config", "@expo/react-native-action-sheet", "@expo/require-utils", "@expo/results", "@expo/router-server", "@expo/rudder-sdk-node", "@expo/schema-utils", "@expo/sdk-runtime-versions", "@expo/server", "@expo/spawn-async", "@expo/steps", "@expo/sudo-prompt", "@expo/timeago.js", "@expo/vector-icons", "@expo/ws-tunnel", "@expo/xcpretty", "@expressive-code/plugin-shiki", "@faker-js/faker", "@fal-works/esbuild-plugin-global-externals", "@fast-check/jest", "@fast-csv/format", "@fast-csv/parse", "@fastify/accept-negotiator", "@fastify/ajv-compiler", "@fastify/autoload", "@fastify/busboy", "@fastify/compress", "@fastify/cookie", "@fastify/cors", "@fastify/deepmerge", "@fastify/error", "@fastify/fast-json-stringify-compiler", "@fastify/formbody", "@fastify/forwarded", "@fastify/helmet", "@fastify/http-proxy", "@fastify/jwt", "@fastify/merge-json-schemas", "@fastify/middie", "@fastify/multipart", "@fastify/otel", "@fastify/proxy-addr", "@fastify/rate-limit", "@fastify/reply-from", "@fastify/send", "@fastify/sensible", "@fastify/static", "@fastify/swagger", "@fastify/swagger-ui", "@fastify/view", "@fastify/websocket", "@fastly/cli", "@fastly/cli-linux-x64", "@fastly/js-compute", "@ffmpeg-installer/ffmpeg", "@ffmpeg-installer/linux-x64", "@ffmpeg/ffmpeg", "@ffmpeg/types", "@ffmpeg/util", "@fig/complete-commander", "@figma/plugin-typings", "@figspec/components", "@figspec/react", "@fingerprintjs/fingerprintjs", "@fingerprintjs/fingerprintjs-pro", "@firebase/ai", "@firebase/analytics", "@firebase/analytics-compat", "@firebase/analytics-types", "@firebase/app", "@firebase/app-check", "@firebase/app-check-compat", "@firebase/app-check-interop-types", "@firebase/app-check-types", "@firebase/app-compat", "@firebase/app-types", "@firebase/auth", "@firebase/auth-compat", "@firebase/auth-interop-types", "@firebase/auth-types", "@firebase/component", "@firebase/data-connect", "@firebase/database", "@firebase/database-compat", "@firebase/database-types", "@firebase/firestore", "@firebase/firestore-compat", "@firebase/firestore-types", "@firebase/functions", "@firebase/functions-compat", "@firebase/functions-types", "@firebase/installations", "@firebase/installations-compat", "@firebase/installations-types", "@firebase/logger", "@firebase/messaging", "@firebase/messaging-compat", "@firebase/messaging-interop-types", "@firebase/messaging-types", "@firebase/performance", "@firebase/performance-compat", "@firebase/performance-types", "@firebase/polyfill", "@firebase/remote-config", "@firebase/remote-config-compat", "@firebase/remote-config-types", "@firebase/storage", "@firebase/storage-compat", "@firebase/storage-types", "@firebase/util", "@firebase/vertexai", "@firebase/vertexai-preview", "@firebase/webchannel-wrapper", "@flatten-js/interval-tree", "@flmngr/flmngr-angular", "@flmngr/flmngr-react", "@flmngr/flmngr-server-node", "@flmngr/flmngr-server-node-express", "@flmngr/flmngr-vue", "@floating-ui/core", "@floating-ui/devtools", "@floating-ui/dom", "@floating-ui/react", "@floating-ui/react-dom", "@floating-ui/react-dom-interactions", "@floating-ui/react-native", "@floating-ui/utils", "@floating-ui/vue", "@fluent/syntax", "@fluentui/date-time-utilities", "@fluentui/dom-utilities", "@fluentui/keyboard-key", "@fluentui/merge-styles", "@fluentui/react-alert", "@fluentui/react-aria", "@fluentui/react-avatar", "@fluentui/react-badge", "@fluentui/react-breadcrumb", "@fluentui/react-button", "@fluentui/react-card", "@fluentui/react-carousel", "@fluentui/react-checkbox", "@fluentui/react-color-picker", "@fluentui/react-combobox", "@fluentui/react-components", "@fluentui/react-context-selector", "@fluentui/react-dialog", "@fluentui/react-drawer", "@fluentui/react-focus", "@fluentui/react-icons", "@fluentui/react-infobutton", "@fluentui/react-infolabel", "@fluentui/react-jsx-runtime", "@fluentui/react-link", "@fluentui/react-list", "@fluentui/react-menu", "@fluentui/react-message-bar", "@fluentui/react-motion", "@fluentui/react-motion-components-preview", "@fluentui/react-nav", "@fluentui/react-persona", "@fluentui/react-popover", "@fluentui/react-radio", "@fluentui/react-rating", "@fluentui/react-search", "@fluentui/react-shared-contexts", "@fluentui/react-skeleton", "@fluentui/react-slider", "@fluentui/react-swatch-picker", "@fluentui/react-table", "@fluentui/react-tabs", "@fluentui/react-tabster", "@fluentui/react-tag-picker", "@fluentui/react-teaching-popover", "@fluentui/react-textarea", "@fluentui/react-toast", "@fluentui/react-toolbar", "@fluentui/react-tooltip", "@fluentui/react-tree", "@fluentui/react-virtualizer", "@fluentui/react-window-provider", "@fluentui/set-version", "@fluentui/style-utilities", "@fluentui/theme", "@fluentui/tokens", "@foliojs-fork/fontkit", "@foliojs-fork/linebreak", "@foliojs-fork/pdfkit", "@foliojs-fork/restructure", "@fontsource/ibm-plex-mono", "@fontsource/inter", "@fontsource/open-sans", "@fontsource/roboto", "@formatjs/bigdecimal", "@formatjs/cli", "@formatjs/ecma402-abstract", "@formatjs/fast-memoize", "@formatjs/icu-messageformat-parser", "@formatjs/icu-skeleton-parser", "@formatjs/intl", "@formatjs/intl-datetimeformat", "@formatjs/intl-displaynames", "@formatjs/intl-durationformat", "@formatjs/intl-enumerator", "@formatjs/intl-getcanonicallocales", "@formatjs/intl-listformat", "@formatjs/intl-locale", "@formatjs/intl-localematcher", "@formatjs/intl-numberformat", "@formatjs/intl-pluralrules", "@formatjs/intl-relativetimeformat", "@formatjs/intl-utils", "@formatjs/ts-transformer", "@formkit/auto-animate", "@formulajs/formulajs", "@fortawesome/angular-fontawesome", "@fortawesome/fontawesome-common-types", "@fortawesome/fontawesome-free", "@fortawesome/fontawesome-svg-core", "@fortawesome/free-brands-svg-icons", "@fortawesome/free-regular-svg-icons", "@fortawesome/free-solid-svg-icons", "@fortawesome/react-fontawesome", "@fortawesome/vue-fontawesome", "@fullcalendar/core", "@fullcalendar/daygrid", "@fullcalendar/interaction", "@fullcalendar/list", "@fullcalendar/premium-common", "@fullcalendar/react", "@fullcalendar/resource-timeline", "@fullcalendar/scrollgrid", "@fullcalendar/timegrid", "@fullcalendar/timeline", "@fullhuman/postcss-purgecss", "@fullstory/browser", "@fullstory/snippet", "@fumadocs/tailwind", "@gar/promise-retry", "@gar/promisify", "@gatsbyjs/reach-router", "@gbulls-org/gbulls-sdk", "@genkit-ai/ai", "@genkit-ai/core", "@gerrit0/mini-shiki", "@gilbarbara/deep-equal", "@giphy/js-types", "@girs/gio-2.0", "@girs/glib-2.0", "@girs/gobject-2.0", "@gitbeaker/core", "@gitbeaker/requester-utils", "@gitbeaker/rest", "@github/copilot", "@github/copilot-linux-x64", "@glideapps/ts-necessities", "@glimmer/component", "@glimmer/global-context", "@glimmer/interfaces", "@glimmer/reference", "@glimmer/syntax", "@glimmer/tracking", "@glimmer/util", "@glimmer/validator", "@globalart/ddd", "@globalart/nestcord", "@globalart/nestjs-grpc", "@globalart/nestjs-logger", "@globalart/nestjs-swagger", "@globalart/oxide", "@globalart/zod-to-proto", "@godaddy/terminus", "@golevelup/nestjs-discovery", "@golevelup/ts-jest", "@google-analytics/data", "@google-cloud/aiplatform", "@google-cloud/bigquery", "@google-cloud/cloud-sql-connector", "@google-cloud/common", "@google-cloud/compute", "@google-cloud/container", "@google-cloud/documentai", "@google-cloud/firestore", "@google-cloud/functions-framework", "@google-cloud/kms", "@google-cloud/local-auth", "@google-cloud/logging", "@google-cloud/logging-winston", "@google-cloud/opentelemetry-cloud-monitoring-exporter", "@google-cloud/opentelemetry-cloud-trace-exporter", "@google-cloud/opentelemetry-resource-util", "@google-cloud/paginator", "@google-cloud/precise-date", "@google-cloud/projectify", "@google-cloud/promisify", "@google-cloud/pubsub", "@google-cloud/recaptcha-enterprise", "@google-cloud/resource-manager", "@google-cloud/run", "@google-cloud/secret-manager", "@google-cloud/spanner", "@google-cloud/speech", "@google-cloud/storage", "@google-cloud/tasks", "@google-cloud/text-to-speech", "@google-cloud/translate", "@google-cloud/vertexai", "@google/gemini-cli", "@google/gemini-cli-core", "@google/genai", "@google/generative-ai", "@googleapis/admin", "@googleapis/calendar", "@googleapis/drive", "@googleapis/sheets", "@googleapis/sqladmin", "@googlemaps/google-maps-services-js", "@googlemaps/js-api-loader", "@googlemaps/markerclusterer", "@googlemaps/url-signature", "@gorhom/bottom-sheet", "@gorhom/portal", "@gql.tada/cli-utils", "@gql.tada/internal", "@grafana/faro-core", "@grafana/faro-web-sdk", "@grammyjs/transformer-throttler", "@graphiql/plugin-doc-explorer", "@graphiql/plugin-history", "@graphiql/react", "@graphiql/toolkit", "@graphql-codegen/add", "@graphql-codegen/cli", "@graphql-codegen/client-preset", "@graphql-codegen/core", "@graphql-codegen/fragment-matcher", "@graphql-codegen/gql-tag-operations", "@graphql-codegen/import-types-preset", "@graphql-codegen/introspection", "@graphql-codegen/near-operation-file-preset", "@graphql-codegen/plugin-helpers", "@graphql-codegen/schema-ast", "@graphql-codegen/typed-document-node", "@graphql-codegen/typescript", "@graphql-codegen/typescript-document-nodes", "@graphql-codegen/typescript-graphql-request", "@graphql-codegen/typescript-operations", "@graphql-codegen/typescript-react-apollo", "@graphql-codegen/typescript-react-query", "@graphql-codegen/typescript-resolvers", "@graphql-codegen/visitor-plugin-common", "@graphql-eslint/eslint-plugin", "@graphql-hive/signal", "@graphql-inspector/ci", "@graphql-inspector/code-loader", "@graphql-inspector/commands", "@graphql-inspector/core", "@graphql-inspector/coverage-command", "@graphql-inspector/diff-command", "@graphql-inspector/json-loader", "@graphql-inspector/loaders", "@graphql-inspector/logger", "@graphql-inspector/serve-command", "@graphql-inspector/similar-command", "@graphql-inspector/validate-command", "@graphql-tools/apollo-engine-loader", "@graphql-tools/batch-execute", "@graphql-tools/code-file-loader", "@graphql-tools/delegate", "@graphql-tools/documents", "@graphql-tools/executor", "@graphql-tools/executor-common", "@graphql-tools/executor-graphql-ws", "@graphql-tools/executor-http", "@graphql-tools/executor-legacy-ws", "@graphql-tools/git-loader", "@graphql-tools/github-loader", "@graphql-tools/graphql-file-loader", "@graphql-tools/graphql-tag-pluck", "@graphql-tools/import", "@graphql-tools/json-file-loader", "@graphql-tools/load", "@graphql-tools/load-files", "@graphql-tools/merge", "@graphql-tools/mock", "@graphql-tools/optimize", "@graphql-tools/prisma-loader", "@graphql-tools/relay-operation-optimizer", "@graphql-tools/schema", "@graphql-tools/url-loader", "@graphql-tools/utils", "@graphql-tools/wrap", "@graphql-typed-document-node/core", "@graphql-yoga/logger", "@graphql-yoga/subscription", "@graphql-yoga/typed-event-target", "@griffel/core", "@griffel/react", "@griffel/style-types", "@growthbook/growthbook", "@growthbook/growthbook-react", "@grpc/grpc-js", "@grpc/proto-loader", "@gsap/react", "@gulp-sourcemaps/identity-map", "@gulp-sourcemaps/map-sources", "@gulpjs/messages", "@gulpjs/to-absolute-glob", "@gwhitney/detect-indent", "@handlebars/parser", "@hapi/accept", "@hapi/address", "@hapi/ammo", "@hapi/b64", "@hapi/boom", "@hapi/bounce", "@hapi/bourne", "@hapi/call", "@hapi/catbox", "@hapi/catbox-memory", "@hapi/code", "@hapi/content", "@hapi/cryptiles", "@hapi/file", "@hapi/formula", "@hapi/h2o2", "@hapi/hapi", "@hapi/heavy", "@hapi/hoek", "@hapi/iron", "@hapi/joi", "@hapi/lab", "@hapi/mimos", "@hapi/nigel", "@hapi/pez", "@hapi/pinpoint", "@hapi/podium", "@hapi/shot", "@hapi/somever", "@hapi/statehood", "@hapi/subtext", "@hapi/teamwork", "@hapi/tlds", "@hapi/topo", "@hapi/validate", "@hapi/vise", "@hapi/wreck", "@hcaptcha/loader", "@hcaptcha/react-hcaptcha", "@headlessui/react", "@headlessui/tailwindcss", "@headlessui/vue", "@hello-pangea/dnd", "@heroicons/react", "@heroicons/vue", "@heroui/card", "@heroui/navbar", "@heroui/progress", "@heroui/react-rsc-utils", "@heroui/react-utils", "@heroui/ripple", "@heroui/select", "@heroui/shared-utils", "@heroui/system", "@heroui/system-rsc", "@heroui/theme", "@heroui/use-aria-button", "@heroui/use-callback-ref", "@heroui/use-data-scroll-overflow", "@heroui/use-disclosure", "@hexagon/base64", "@hey-api/client-fetch", "@hey-api/codegen-core", "@hey-api/json-schema-ref-parser", "@hey-api/openapi-ts", "@hey-api/shared", "@hey-api/types", "@hocuspocus/common", "@hocuspocus/provider", "@hocuspocus/server", "@homebridge/ciao", "@hono/node-server", "@hono/standard-validator", "@hono/swagger-ui", "@hono/zod-openapi", "@hono/zod-validator", "@hookform/devtools", "@hookform/error-message", "@hookform/resolvers", "@hot-loader/react-dom", "@hotwired/stimulus", "@hotwired/stimulus-webpack-helpers", "@hotwired/turbo", "@hotwired/turbo-rails", "@hpke/core", "@html-eslint/parser", "@html-validate/stylish", "@httptoolkit/httpolyglot", "@httptoolkit/subscriptions-transport-ws", "@httptoolkit/websocket-stream", "@hubspot/api-client", "@huggingface/hub", "@huggingface/inference", "@huggingface/jinja", "@huggingface/tasks", "@huggingface/transformers", "@humanfs/core", "@humanfs/node", "@humanfs/types", "@humanwhocodes/config-array", "@humanwhocodes/gitignore-to-minimatch", "@humanwhocodes/module-importer", "@humanwhocodes/momoa", "@humanwhocodes/object-schema", "@humanwhocodes/retry", "@hutson/parse-repository-url", "@hyperjump/json-pointer", "@hyperjump/json-schema", "@hypnosphi/create-react-context", "@ianvs/prettier-plugin-sort-imports", "@iarna/toml", "@ibm-cloud/openapi-ruleset", "@ibm-cloud/openapi-ruleset-utilities", "@ibm-cloud/watsonx-ai", "@ibm/telemetry-js", "@ice/screenshot", "@ice/spec", "@iceworks/spec", "@iconify-json/lucide", "@iconify-json/simple-icons", "@iconify/collections", "@iconify/json", "@iconify/react", "@iconify/types", "@iconify/utils", "@iconify/vue", "@icons-pack/react-simple-icons", "@icons/material", "@ide/backoff", "@img/colour", "@img/sharp-darwin-arm64", "@img/sharp-darwin-x64", "@img/sharp-libvips-darwin-arm64", "@img/sharp-libvips-darwin-x64", "@img/sharp-libvips-linux-arm", "@img/sharp-libvips-linux-arm64", "@img/sharp-libvips-linux-ppc64", "@img/sharp-libvips-linux-riscv64", "@img/sharp-libvips-linux-s390x", "@img/sharp-libvips-linux-x64", "@img/sharp-libvips-linuxmusl-arm64", "@img/sharp-libvips-linuxmusl-x64", "@img/sharp-linux-arm", "@img/sharp-linux-arm64", "@img/sharp-linux-ppc64", "@img/sharp-linux-riscv64", "@img/sharp-linux-s390x", "@img/sharp-linux-x64", "@img/sharp-linuxmusl-arm64", "@img/sharp-linuxmusl-x64", "@img/sharp-wasm32", "@img/sharp-win32-arm64", "@img/sharp-win32-ia32", "@img/sharp-win32-x64", "@import-maps/resolve", "@improbable-eng/grpc-web", "@inertiajs/core", "@inertiajs/react", "@inertiajs/vue3", "@inngest/ai", "@inquirer/ansi", "@inquirer/checkbox", "@inquirer/confirm", "@inquirer/core", "@inquirer/editor", "@inquirer/expand", "@inquirer/external-editor", "@inquirer/figures", "@inquirer/input", "@inquirer/number", "@inquirer/password", "@inquirer/prompts", "@inquirer/rawlist", "@inquirer/search", "@inquirer/select", "@inquirer/type", "@interactjs/types", "@intercom/messenger-js-sdk", "@internationalized/date", "@internationalized/message", "@internationalized/number", "@internationalized/string", "@intlify/bundle-utils", "@intlify/core", "@intlify/core-base", "@intlify/devtools-types", "@intlify/h3", "@intlify/message-compiler", "@intlify/shared", "@intlify/unplugin-vue-i18n", "@intlify/utils", "@intlify/vue-i18n-extensions", "@inversifyjs/common", "@inversifyjs/container", "@inversifyjs/core", "@inversifyjs/plugin", "@inversifyjs/prototype-utils", "@inversifyjs/reflect-metadata-utils", "@iobroker/adapter-core", "@iobroker/testing", "@ionic-native/core", "@ionic/cli-framework-output", "@ionic/core", "@ionic/eslint-config", "@ionic/prettier-config", "@ionic/swiftlint-config", "@ionic/utils-array", "@ionic/utils-fs", "@ionic/utils-object", "@ionic/utils-process", "@ionic/utils-stream", "@ionic/utils-subprocess", "@ionic/utils-terminal", "@ioredis/as-callback", "@ioredis/commands", "@isaacs/balanced-match", "@isaacs/brace-expansion", "@isaacs/cliui", "@isaacs/fs-minipass", "@isaacs/string-locale-compare", "@isaacs/ttlcache", "@istanbuljs/load-nyc-config", "@istanbuljs/nyc-config-typescript", "@istanbuljs/schema", "@javascript-obfuscator/escodegen", "@javascript-obfuscator/estraverse", "@jercle/yargonaut", "@jest/console", "@jest/core", "@jest/create-cache-key-function", "@jest/diff-sequences", "@jest/environment", "@jest/environment-jsdom-abstract", "@jest/expect", "@jest/expect-utils", "@jest/fake-timers", "@jest/get-type", "@jest/globals", "@jest/pattern", "@jest/reporters", "@jest/schemas", "@jest/snapshot-utils", "@jest/source-map", "@jest/test-result", "@jest/test-sequencer", "@jest/transform", "@jest/types", "@jimp/bmp", "@jimp/core", "@jimp/custom", "@jimp/diff", "@jimp/file-ops", "@jimp/gif", "@jimp/jpeg", "@jimp/js-bmp", "@jimp/js-gif", "@jimp/js-jpeg", "@jimp/js-png", "@jimp/js-tiff", "@jimp/plugin-blit", "@jimp/plugin-blur", "@jimp/plugin-circle", "@jimp/plugin-color", "@jimp/plugin-contain", "@jimp/plugin-cover", "@jimp/plugin-crop", "@jimp/plugin-displace", "@jimp/plugin-dither", "@jimp/plugin-fisheye", "@jimp/plugin-flip", "@jimp/plugin-gaussian", "@jimp/plugin-hash", "@jimp/plugin-invert", "@jimp/plugin-mask", "@jimp/plugin-normalize", "@jimp/plugin-print", "@jimp/plugin-quantize", "@jimp/plugin-resize", "@jimp/plugin-rotate", "@jimp/plugin-scale", "@jimp/plugin-shadow", "@jimp/plugin-threshold", "@jimp/plugins", "@jimp/png", "@jimp/tiff", "@jimp/types", "@jimp/utils", "@jitl/quickjs-wasmfile-debug-asyncify", "@jitl/quickjs-wasmfile-release-sync", "@josephg/resolvable", "@joshwooding/vite-plugin-react-docgen-typescript", "@jpwilliams/waitgroup", "@jrichman/ink", "@jridgewell/gen-mapping", "@jridgewell/remapping", "@jridgewell/resolve-uri", "@jridgewell/set-array", "@jridgewell/source-map", "@jridgewell/sourcemap-codec", "@jridgewell/trace-mapping", "@js-joda/core", "@js-joda/timezone", "@js-sdsl/ordered-map", "@js-temporal/polyfill", "@jsamr/counter-style", "@jsamr/react-native-li", "@jscpd/badge-reporter", "@jscpd/core", "@jscpd/finder", "@jscpd/html-reporter", "@jscpd/tokenizer", "@jsdevtools/coverage-istanbul-loader", "@jsdevtools/ono", "@jsdoc/salty", "@jsep-plugin/assignment", "@jsep-plugin/regex", "@jsep-plugin/ternary", "@jsforce/jsforce-node", "@jsii/check-node", "@jsii/spec", "@json-render/react", "@json-schema-tools/dereferencer", "@json2csv/formatters", "@json2csv/plainjs", "@jsonforms/core", "@jsonjoy.com/base64", "@jsonjoy.com/buffers", "@jsonjoy.com/codegen", "@jsonjoy.com/fs-core", "@jsonjoy.com/fs-fsa", "@jsonjoy.com/fs-node", "@jsonjoy.com/fs-node-builtins", "@jsonjoy.com/fs-node-to-fsa", "@jsonjoy.com/fs-node-utils", "@jsonjoy.com/fs-print", "@jsonjoy.com/fs-snapshot", "@jsonjoy.com/json-pack", "@jsonjoy.com/json-pointer", "@jsonjoy.com/util", "@jspm/core", "@jswork/gulp-pkg-header", "@jswork/next", "@juggle/resize-observer", "@jupyterlab/application", "@jupyterlab/apputils", "@jupyterlab/builder", "@jupyterlab/coreutils", "@kadira/storybook", "@kafkajs/confluent-schema-registry", "@kamilkisiela/fast-url-parser", "@keystonehq/bc-ur-registry", "@keystonehq/bc-ur-registry-eth", "@keyv/bigmap", "@keyv/redis", "@keyv/serialize", "@knocklabs/client", "@knocklabs/node", "@knocklabs/react", "@koa/cors", "@koa/multer", "@koa/router", "@kubernetes/client-node", "@kurkle/color", "@kwsites/file-exists", "@kwsites/promise-deferred", "@lancedb/lancedb", "@lancedb/lancedb-linux-x64-gnu", "@langchain/anthropic", "@langchain/aws", "@langchain/classic", "@langchain/community", "@langchain/core", "@langchain/google-common", "@langchain/google-gauth", "@langchain/google-genai", "@langchain/google-vertexai", "@langchain/langgraph", "@langchain/langgraph-checkpoint", "@langchain/langgraph-sdk", "@langchain/openai", "@langchain/textsplitters", "@langchain/weaviate", "@langfuse/core", "@langfuse/otel", "@laravel/vite-plugin-wayfinder", "@larksuiteoapi/node-sdk", "@launchdarkly/js-client-sdk-common", "@launchdarkly/js-sdk-common", "@launchdarkly/js-server-sdk-common", "@launchdarkly/node-server-sdk", "@leafygreen-ui/polymorphic", "@leafygreen-ui/typography", "@ledgerhq/devices", "@ledgerhq/errors", "@ledgerhq/hw-transport", "@ledgerhq/hw-transport-webhid", "@ledgerhq/logs", "@leichtgewicht/ip-codec", "@lerna/add", "@lerna/bootstrap", "@lerna/changed", "@lerna/check-working-tree", "@lerna/child-process", "@lerna/clean", "@lerna/cli", "@lerna/collect-uncommitted", "@lerna/collect-updates", "@lerna/command", "@lerna/conventional-commits", "@lerna/create", "@lerna/create-symlink", "@lerna/describe-ref", "@lerna/diff", "@lerna/exec", "@lerna/filter-options", "@lerna/filter-packages", "@lerna/get-npm-exec-opts", "@lerna/get-packed", "@lerna/github-client", "@lerna/gitlab-client", "@lerna/global-options", "@lerna/has-npm-version", "@lerna/import", "@lerna/info", "@lerna/init", "@lerna/link", "@lerna/list", "@lerna/listable", "@lerna/log-packed", "@lerna/npm-conf", "@lerna/npm-dist-tag", "@lerna/npm-install", "@lerna/npm-publish", "@lerna/npm-run-script", "@lerna/otplease", "@lerna/output", "@lerna/pack-directory", "@lerna/package", "@lerna/package-graph", "@lerna/prerelease-id-from-version", "@lerna/profiler", "@lerna/project", "@lerna/prompt", "@lerna/publish", "@lerna/pulse-till-done", "@lerna/query-graph", "@lerna/resolve-symlink", "@lerna/rimraf-dir", "@lerna/run", "@lerna/run-lifecycle", "@lerna/run-topologically", "@lerna/symlink-binary", "@lerna/symlink-dependencies", "@lerna/timer", "@lerna/validation-error", "@lerna/version", "@lerna/write-log-file", "@levischuck/tiny-cbor", "@lexical/clipboard", "@lexical/code", "@lexical/devtools-core", "@lexical/dragon", "@lexical/extension", "@lexical/hashtag", "@lexical/headless", "@lexical/history", "@lexical/html", "@lexical/link", "@lexical/list", "@lexical/mark", "@lexical/markdown", "@lexical/offset", "@lexical/overflow", "@lexical/plain-text", "@lexical/react", "@lexical/rich-text", "@lexical/selection", "@lexical/table", "@lexical/text", "@lexical/utils", "@lexical/yjs", "@lezer/common", "@lezer/cpp", "@lezer/css", "@lezer/generator", "@lezer/go", "@lezer/highlight", "@lezer/html", "@lezer/java", "@lezer/javascript", "@lezer/json", "@lezer/lr", "@lezer/markdown", "@lezer/php", "@lezer/python", "@lezer/rust", "@lezer/sass", "@lezer/xml", "@lezer/yaml", "@lhci/cli", "@lhci/utils", "@libsql/client", "@libsql/core", "@libsql/hrana-client", "@libsql/isomorphic-fetch", "@libsql/isomorphic-ws", "@libsql/linux-x64-gnu", "@libsql/linux-x64-musl", "@lifeomic/attempt", "@linaria/core", "@linaria/logger", "@linaria/tags", "@linaria/utils", "@line/bot-sdk", "@linear/sdk", "@lingui/babel-plugin-extract-messages", "@lingui/babel-plugin-lingui-macro", "@lingui/cli", "@lingui/conf", "@lingui/core", "@lingui/format-po", "@lingui/macro", "@lingui/message-utils", "@lingui/react", "@listr2/prompt-adapter-inquirer", "@lit-labs/react", "@lit-labs/signals", "@lit-labs/ssr-dom-shim", "@lit/context", "@lit/react", "@lit/reactive-element", "@livekit/components-core", "@livekit/mutex", "@livekit/protocol", "@ljharb/resumer", "@ljharb/through", "@lmdb/lmdb-darwin-arm64", "@lmdb/lmdb-darwin-x64", "@lmdb/lmdb-linux-arm", "@lmdb/lmdb-linux-arm64", "@lmdb/lmdb-linux-x64", "@lmdb/lmdb-win32-x64", "@loadable/component", "@loaders.gl/3d-tiles", "@loaders.gl/core", "@loaders.gl/gis", "@loaders.gl/images", "@loaders.gl/loader-utils", "@loaders.gl/math", "@loaders.gl/mvt", "@loaders.gl/schema", "@loaders.gl/terrain", "@loaders.gl/tiles", "@loaders.gl/worker-utils", "@logdna/tail-file", "@logtail/tools", "@lottiefiles/dotlottie-react", "@lottiefiles/dotlottie-web", "@lottiefiles/react-lottie-player", "@lovable.dev/cloud-auth-js", "@lovable.dev/vite-plugin-dev-server-bridge", "@lovable.dev/vite-plugin-hmr-gate", "@lovable.dev/vite-tanstack-config", "@loydjs/schema", "@lukeed/csprng", "@lukeed/ms", "@lukeed/uuid", "@luma.gl/constants", "@luma.gl/core", "@luma.gl/engine", "@luma.gl/gltf", "@luma.gl/shadertools", "@luma.gl/webgl", "@lumino/widgets", "@lvce-editor/verror", "@lwc/babel-plugin-component", "@lwc/eslint-plugin-lwc", "@lydell/node-pty", "@lydell/node-pty-linux-x64", "@malept/cross-spawn-promise", "@malept/flatpak-bundler", "@mantine/carousel", "@mantine/code-highlight", "@mantine/core", "@mantine/dates", "@mantine/dropzone", "@mantine/form", "@mantine/hooks", "@mantine/modals", "@mantine/notifications", "@mantine/store", "@mantine/utils", "@manypkg/cli", "@manypkg/find-root", "@manypkg/get-packages", "@manypkg/tools", "@mapbox/geojson-area", "@mapbox/geojson-coords", "@mapbox/geojson-normalize", "@mapbox/geojson-rewind", "@mapbox/geojson-types", "@mapbox/jsonlint-lines-primitives", "@mapbox/mapbox-gl-draw", "@mapbox/mapbox-gl-supported", "@mapbox/martini", "@mapbox/node-pre-gyp", "@mapbox/point-geometry", "@mapbox/polyline", "@mapbox/sphericalmercator", "@mapbox/tiny-sdf", "@mapbox/unitbezier", "@mapbox/vector-tile", "@mapbox/whoots-js", "@maplibre/geojson-vt", "@maplibre/maplibre-gl-style-spec", "@maplibre/mlt", "@maplibre/vt-pbf", "@marijn/find-cluster-break", "@mariozechner/clipboard-linux-x64-gnu", "@mariozechner/clipboard-linux-x64-musl", "@mariozechner/clipboard-win32-x64-msvc", "@mariozechner/jiti", "@mariozechner/pi-agent-core", "@mariozechner/pi-ai", "@mariozechner/pi-coding-agent", "@mariozechner/pi-tui", "@mark.probst/typescript-json-schema", "@markdoc/markdoc", "@marsidev/react-turnstile", "@maskito/core", "@maskito/kit", "@mastra/core", "@mastra/deployer", "@mastra/loggers", "@mastra/mcp", "@mastra/memory", "@mastra/observability", "@mastra/pg", "@mastra/schema-compat", "@mastra/server", "@material-ui/core", "@material-ui/icons", "@material-ui/lab", "@material-ui/pickers", "@material-ui/styles", "@material-ui/system", "@material-ui/types", "@material-ui/utils", "@material/animation", "@material/auto-init", "@material/banner", "@material/base", "@material/button", "@material/card", "@material/checkbox", "@material/chips", "@material/circular-progress", "@material/data-table", "@material/density", "@material/dialog", "@material/dom", "@material/drawer", "@material/elevation", "@material/fab", "@material/feature-targeting", "@material/floating-label", "@material/focus-ring", "@material/form-field", "@material/icon-button", "@material/image-list", "@material/layout-grid", "@material/line-ripple", "@material/linear-progress", "@material/list", "@material/menu", "@material/menu-surface", "@material/notched-outline", "@material/progress-indicator", "@material/radio", "@material/ripple", "@material/rtl", "@material/segmented-button", "@material/select", "@material/shape", "@material/slider", "@material/snackbar", "@material/switch", "@material/tab", "@material/tab-bar", "@material/tab-indicator", "@material/tab-scroller", "@material/textfield", "@material/theme", "@material/tokens", "@material/tooltip", "@material/top-app-bar", "@material/touch-target", "@material/typography", "@math.gl/culling", "@math.gl/geospatial", "@math.gl/polygon", "@math.gl/sun", "@math.gl/types", "@math.gl/web-mercator", "@maxmind/geoip2-node", "@mdi/font", "@mdi/js", "@mdit/plugin-alert", "@mdn/browser-compat-data", "@mdx-js/loader", "@mdx-js/mdx", "@mdx-js/react", "@mdx-js/rollup", "@mdx-js/util", "@mdxeditor/editor", "@mdxeditor/gurx", "@mediabunny/flac-encoder", "@mediabunny/mp3-encoder", "@mediapipe/tasks-vision", "@medv/finder", "@mendable/firecrawl-js", "@mermaid-js/layout-elk", "@mermaid-js/mermaid-cli", "@mermaid-js/mermaid-zenuml", "@mermaid-js/parser", "@messageformat/core", "@messageformat/date-skeleton", "@messageformat/number-skeleton", "@messageformat/parser", "@messageformat/runtime", "@metamask/abi-utils", "@metamask/auto-changelog", "@metamask/eslint-config", "@metamask/eslint-config-jest", "@metamask/eslint-config-nodejs", "@metamask/eslint-config-typescript", "@metamask/eth-json-rpc-provider", "@metamask/eth-sig-util", "@metamask/json-rpc-engine", "@metamask/json-rpc-middleware-stream", "@metamask/object-multiplex", "@metamask/onboarding", "@metamask/providers", "@metamask/rpc-errors", "@metamask/safe-event-emitter", "@metamask/sdk", "@metamask/sdk-communication-layer", "@metamask/sdk-install-modal-web", "@metamask/superstruct", "@metamask/utils", "@metaplex-foundation/beet-solana", "@microlink/react-json-view", "@microsoft/1ds-post-js", "@microsoft/api-documenter", "@microsoft/api-extractor", "@microsoft/api-extractor-model", "@microsoft/app-manifest", "@microsoft/applicationinsights-analytics-js", "@microsoft/applicationinsights-cfgsync-js", "@microsoft/applicationinsights-channel-js", "@microsoft/applicationinsights-common", "@microsoft/applicationinsights-core-js", "@microsoft/applicationinsights-dependencies-js", "@microsoft/applicationinsights-properties-js", "@microsoft/applicationinsights-react-js", "@microsoft/applicationinsights-shims", "@microsoft/applicationinsights-web", "@microsoft/applicationinsights-web-snippet", "@microsoft/dynamicproto-js", "@microsoft/eslint-formatter-sarif", "@microsoft/eslint-plugin-sdl", "@microsoft/fast-element", "@microsoft/fast-foundation", "@microsoft/fast-web-utilities", "@microsoft/fetch-event-source", "@microsoft/load-themed-styles", "@microsoft/microsoft-graph-client", "@microsoft/microsoft-graph-types", "@microsoft/rush", "@microsoft/rush-lib", "@microsoft/signalr", "@microsoft/teams-js", "@microsoft/teams.api", "@microsoft/teams.apps", "@microsoft/teams.cards", "@microsoft/teams.common", "@microsoft/teams.graph", "@microsoft/tsdoc", "@microsoft/tsdoc-config", "@middy/core", "@middy/util", "@mikro-orm/core", "@mikro-orm/knex", "@mikro-orm/postgresql", "@mintlify/common", "@miragejs/pretender-node-polyfill", "@mischnic/json-sourcemap", "@mistralai/mistralai", "@mixmark-io/domino", "@mixpanel/rrdom", "@mixpanel/rrweb-plugin-console-record", "@mixpanel/rrweb-snapshot", "@mixpanel/rrweb-types", "@mixpanel/rrweb-utils", "@miyaneee/rollup-plugin-json5", "@mjackson/headers", "@mjackson/node-fetch-server", "@modelcontextprotocol/ext-apps", "@modelcontextprotocol/sdk", "@modelcontextprotocol/server-filesystem", "@modern-js/node-bundle-require", "@module-federation/bridge-react-webpack-plugin", "@module-federation/cli", "@module-federation/data-prefetch", "@module-federation/dts-plugin", "@module-federation/enhanced", "@module-federation/error-codes", "@module-federation/inject-external-runtime-core-plugin", "@module-federation/managers", "@module-federation/manifest", "@module-federation/rspack", "@module-federation/runtime", "@module-federation/runtime-core", "@module-federation/runtime-tools", "@module-federation/sdk", "@module-federation/third-party-dts-extractor", "@module-federation/vite", "@module-federation/webpack-bundler-runtime", "@mole-inc/bin-wrapper", "@monaco-editor/loader", "@monaco-editor/react", "@mongodb-js/saslprep", "@mongodb-js/zstd", "@mongosh/shell-bson", "@monogrid/gainmap-js", "@motionone/animation", "@motionone/dom", "@motionone/easing", "@motionone/generators", "@motionone/types", "@motionone/utils", "@motionone/vue", "@mozilla/readability", "@mrleebo/prisma-ast", "@mrmlnc/readdir-enhanced", "@msgpack/msgpack", "@msgpackr-extract/msgpackr-extract-darwin-arm64", "@msgpackr-extract/msgpackr-extract-darwin-x64", "@msgpackr-extract/msgpackr-extract-linux-arm", "@msgpackr-extract/msgpackr-extract-linux-arm64", "@msgpackr-extract/msgpackr-extract-linux-x64", "@msgpackr-extract/msgpackr-extract-win32-x64", "@mswjs/cookies", "@mswjs/interceptors", "@mui/base", "@mui/core-downloads-tracker", "@mui/icons-material", "@mui/lab", "@mui/material", "@mui/material-nextjs", "@mui/private-theming", "@mui/styled-engine", "@mui/styled-engine-sc", "@mui/styles", "@mui/system", "@mui/types", "@mui/utils", "@mui/x-charts", "@mui/x-charts-vendor", "@mui/x-data-grid", "@mui/x-data-grid-premium", "@mui/x-data-grid-pro", "@mui/x-date-pickers", "@mui/x-date-pickers-pro", "@mui/x-internal-gestures", "@mui/x-internals", "@mui/x-license", "@mui/x-license-pro", "@mui/x-telemetry", "@mui/x-tree-view", "@mui/x-virtualizer", "@multiformats/multiaddr", "@mux/mux-data-google-ima", "@mux/mux-player", "@mux/mux-player-react", "@mux/mux-video", "@mux/playback-core", "@mysten/bcs", "@mysten/sui", "@n1ru4l/push-pull-async-iterable-iterator", "@napi-rs/canvas", "@napi-rs/canvas-android-arm64", "@napi-rs/canvas-darwin-arm64", "@napi-rs/canvas-linux-arm-gnueabihf", "@napi-rs/canvas-linux-arm64-gnu", "@napi-rs/canvas-linux-arm64-musl", "@napi-rs/canvas-linux-riscv64-gnu", "@napi-rs/canvas-linux-x64-gnu", "@napi-rs/canvas-linux-x64-musl", "@napi-rs/canvas-win32-x64-msvc", "@napi-rs/cli", "@napi-rs/keyring", "@napi-rs/nice", "@napi-rs/nice-android-arm-eabi", "@napi-rs/nice-android-arm64", "@napi-rs/nice-darwin-arm64", "@napi-rs/nice-darwin-x64", "@napi-rs/nice-freebsd-x64", "@napi-rs/nice-linux-arm-gnueabihf", "@napi-rs/nice-linux-arm64-gnu", "@napi-rs/nice-linux-arm64-musl", "@napi-rs/nice-linux-ppc64-gnu", "@napi-rs/nice-linux-riscv64-gnu", "@napi-rs/nice-linux-s390x-gnu", "@napi-rs/nice-linux-x64-gnu", "@napi-rs/nice-linux-x64-musl", "@napi-rs/nice-openharmony-arm64", "@napi-rs/nice-win32-arm64-msvc", "@napi-rs/nice-win32-ia32-msvc", "@napi-rs/nice-win32-x64-msvc", "@napi-rs/simple-git", "@napi-rs/snappy-linux-x64-gnu", "@napi-rs/snappy-linux-x64-musl", "@napi-rs/tar", "@napi-rs/triples", "@napi-rs/wasm-runtime", "@napi-rs/wasm-tools", "@napi-rs/wasm-tools-linux-x64-musl", "@native-html/css-processor", "@native-html/transient-render-engine", "@nats-io/nats-core", "@nats-io/nuid", "@nats-io/transport-node", "@ndelangen/get-tarball", "@near-js/crypto", "@near-js/keystores", "@near-js/transactions", "@near-js/types", "@near-js/utils", "@neoconfetti/react", "@neon-rs/load", "@neondatabase/serverless", "@nestjs-modules/mailer", "@nestjs/apollo", "@nestjs/axios", "@nestjs/bull", "@nestjs/bull-shared", "@nestjs/bullmq", "@nestjs/cache-manager", "@nestjs/cli", "@nestjs/common", "@nestjs/config", "@nestjs/core", "@nestjs/cqrs", "@nestjs/event-emitter", "@nestjs/graphql", "@nestjs/jwt", "@nestjs/mapped-types", "@nestjs/microservices", "@nestjs/mongoose", "@nestjs/passport", "@nestjs/platform-express", "@nestjs/platform-fastify", "@nestjs/platform-socket.io", "@nestjs/platform-ws", "@nestjs/schedule", "@nestjs/schematics", "@nestjs/serve-static", "@nestjs/swagger", "@nestjs/terminus", "@nestjs/testing", "@nestjs/throttler", "@nestjs/typeorm", "@nestjs/websockets", "@netlify/api", "@netlify/binary-info", "@netlify/blobs", "@netlify/build", "@netlify/build-info", "@netlify/cache-utils", "@netlify/config", "@netlify/dev-utils", "@netlify/edge-bundler", "@netlify/edge-functions", "@netlify/functions", "@netlify/functions-utils", "@netlify/git-utils", "@netlify/headers-parser", "@netlify/local-functions-proxy", "@netlify/node-cookies", "@netlify/open-api", "@netlify/plugins-list", "@netlify/redirect-parser", "@netlify/run-utils", "@netlify/runtime-utils", "@netlify/serverless-functions-api", "@netlify/zip-it-and-ship-it", "@nevware21/ts-async", "@nevware21/ts-utils", "@newrelic/aws-sdk", "@newrelic/fn-inspect", "@newrelic/koa", "@newrelic/native-metrics", "@newrelic/security-agent", "@newrelic/superagent", "@next/bundle-analyzer", "@next/env", "@next/eslint-plugin-next", "@next/mdx", "@next/swc-darwin-arm64", "@next/swc-darwin-x64", "@next/swc-linux-arm64-gnu", "@next/swc-linux-arm64-musl", "@next/swc-linux-x64-gnu", "@next/swc-linux-x64-musl", "@next/swc-win32-arm64-msvc", "@next/swc-win32-ia32-msvc", "@next/swc-win32-x64-msvc", "@next/third-parties", "@ng-bootstrap/ng-bootstrap", "@ng-idle/core", "@ng-select/ng-select", "@ngneat/falso", "@ngrx/component-store", "@ngrx/effects", "@ngrx/entity", "@ngrx/operators", "@ngrx/router-store", "@ngrx/schematics", "@ngrx/signals", "@ngrx/store", "@ngrx/store-devtools", "@ngtools/webpack", "@ngx-translate/core", "@ngx-translate/http-loader", "@nicolo-ribaudo/chokidar-2", "@nicolo-ribaudo/eslint-scope-5-internals", "@nicolo-ribaudo/semver-v6", "@nivo/annotations", "@nivo/arcs", "@nivo/axes", "@nivo/bar", "@nivo/calendar", "@nivo/canvas", "@nivo/colors", "@nivo/core", "@nivo/funnel", "@nivo/heatmap", "@nivo/legends", "@nivo/line", "@nivo/pie", "@nivo/scales", "@nivo/tooltip", "@nivo/treemap", "@nivo/voronoi", "@noble/ciphers", "@noble/curves", "@noble/ed25519", "@noble/hashes", "@noble/secp256k1", "@node-ipc/js-queue", "@node-llama-cpp/linux-armv7l", "@node-llama-cpp/linux-x64", "@node-llama-cpp/linux-x64-vulkan", "@node-minify/core", "@node-minify/terser", "@node-rs/argon2", "@node-rs/argon2-linux-x64-gnu", "@node-rs/crc32", "@node-rs/jieba", "@node-rs/xxhash", "@node-rs/xxhash-linux-x64-musl", "@node-saml/node-saml", "@node-saml/passport-saml", "@nodelib/fs.scandir", "@nodelib/fs.stat", "@nodelib/fs.walk", "@nolyfill/is-core-module", "@nomicfoundation/edr", "@nomicfoundation/edr-darwin-arm64", "@nomicfoundation/edr-darwin-x64", "@nomicfoundation/edr-linux-arm64-gnu", "@nomicfoundation/edr-linux-arm64-musl", "@nomicfoundation/edr-linux-x64-gnu", "@nomicfoundation/edr-linux-x64-musl", "@nomicfoundation/edr-win32-x64-msvc", "@nomicfoundation/hardhat-chai-matchers", "@nomicfoundation/hardhat-network-helpers", "@nomicfoundation/hardhat-toolbox", "@nomicfoundation/solidity-analyzer", "@nomicfoundation/solidity-analyzer-darwin-arm64", "@nomicfoundation/solidity-analyzer-darwin-x64", "@nomicfoundation/solidity-analyzer-linux-arm64-gnu", "@nomicfoundation/solidity-analyzer-linux-arm64-musl", "@nomicfoundation/solidity-analyzer-linux-x64-gnu", "@nomicfoundation/solidity-analyzer-linux-x64-musl", "@nomicfoundation/solidity-analyzer-win32-x64-msvc", "@nomiclabs/hardhat-ethers", "@nomiclabs/hardhat-etherscan", "@nomiclabs/hardhat-waffle", "@notionhq/client", "@npmcli/agent", "@npmcli/arborist", "@npmcli/ci-detect", "@npmcli/config", "@npmcli/fs", "@npmcli/git", "@npmcli/installed-package-contents", "@npmcli/map-workspaces", "@npmcli/metavuln-calculator", "@npmcli/move-file", "@npmcli/name-from-folder", "@npmcli/node-gyp", "@npmcli/package-json", "@npmcli/promise-spawn", "@npmcli/query", "@npmcli/redact", "@npmcli/run-script", "@nrwl/angular", "@nrwl/cli", "@nrwl/cypress", "@nrwl/devkit", "@nrwl/eslint-plugin-nx", "@nrwl/jest", "@nrwl/js", "@nrwl/linter", "@nrwl/node", "@nrwl/nx-linux-x64-gnu", "@nrwl/react", "@nrwl/tao", "@nrwl/web", "@nrwl/webpack", "@nrwl/workspace", "@number-flow/react", "@nuxt/cli", "@nuxt/devalue", "@nuxt/devtools", "@nuxt/devtools-kit", "@nuxt/devtools-wizard", "@nuxt/eslint", "@nuxt/eslint-config", "@nuxt/eslint-plugin", "@nuxt/fonts", "@nuxt/friendly-errors-webpack-plugin", "@nuxt/icon", "@nuxt/image", "@nuxt/kit", "@nuxt/module-builder", "@nuxt/nitro-server", "@nuxt/opencollective", "@nuxt/schema", "@nuxt/telemetry", "@nuxt/test-utils", "@nuxt/types", "@nuxt/ui", "@nuxt/vite-builder", "@nuxtjs/color-mode", "@nuxtjs/eslint-config", "@nuxtjs/eslint-config-typescript", "@nuxtjs/i18n", "@nuxtjs/opencollective", "@nuxtjs/tailwindcss", "@nx/angular", "@nx/cypress", "@nx/devkit", "@nx/docker", "@nx/esbuild", "@nx/eslint", "@nx/eslint-plugin", "@nx/jest", "@nx/js", "@nx/key", "@nx/linter", "@nx/module-federation", "@nx/nest", "@nx/next", "@nx/node", "@nx/nx-darwin-arm64", "@nx/nx-darwin-x64", "@nx/nx-freebsd-x64", "@nx/nx-linux-arm-gnueabihf", "@nx/nx-linux-arm64-gnu", "@nx/nx-linux-arm64-musl", "@nx/nx-linux-x64-gnu", "@nx/nx-linux-x64-musl", "@nx/nx-win32-arm64-msvc", "@nx/nx-win32-x64-msvc", "@nx/playwright", "@nx/plugin", "@nx/react", "@nx/rollup", "@nx/rspack", "@nx/storybook", "@nx/vite", "@nx/vitest", "@nx/web", "@nx/webpack", "@nx/workspace", "@oclif/color", "@oclif/command", "@oclif/config", "@oclif/core", "@oclif/dev-cli", "@oclif/errors", "@oclif/help", "@oclif/linewrap", "@oclif/multi-stage-output", "@oclif/parser", "@oclif/plugin-autocomplete", "@oclif/plugin-commands", "@oclif/plugin-help", "@oclif/plugin-not-found", "@oclif/plugin-plugins", "@oclif/plugin-search", "@oclif/plugin-update", "@oclif/plugin-version", "@oclif/plugin-warn-if-update-available", "@oclif/plugin-which", "@oclif/screen", "@oclif/table", "@oclif/test", "@oclif/tslint", "@octokit/app", "@octokit/auth-app", "@octokit/auth-oauth-app", "@octokit/auth-oauth-device", "@octokit/auth-oauth-user", "@octokit/auth-token", "@octokit/auth-unauthenticated", "@octokit/core", "@octokit/endpoint", "@octokit/graphql", "@octokit/graphql-schema", "@octokit/oauth-app", "@octokit/oauth-authorization-url", "@octokit/oauth-methods", "@octokit/openapi-types", "@octokit/openapi-webhooks-types", "@octokit/plugin-enterprise-rest", "@octokit/plugin-paginate-graphql", "@octokit/plugin-paginate-rest", "@octokit/plugin-request-log", "@octokit/plugin-rest-endpoint-methods", "@octokit/plugin-retry", "@octokit/plugin-throttling", "@octokit/request", "@octokit/request-error", "@octokit/rest", "@octokit/tsconfig", "@octokit/types", "@octokit/webhooks", "@octokit/webhooks-methods", "@octokit/webhooks-types", "@okta/jwt-verifier", "@okta/okta-auth-js", "@okta/okta-react", "@one-ini/wasm", "@oozcitak/dom", "@oozcitak/infra", "@oozcitak/url", "@oozcitak/util", "@open-draft/deferred-promise", "@open-draft/logger", "@open-draft/until", "@open-rpc/schema-utils-js", "@open-wc/building-rollup", "@open-wc/dedupe-mixin", "@open-wc/eslint-config", "@open-wc/scoped-elements", "@open-wc/testing", "@open-wc/testing-karma", "@openai/agents", "@openai/agents-core", "@openai/agents-openai", "@openai/agents-realtime", "@openai/codex", "@openai/codex-sdk", "@openapi-contrib/openapi-schema-to-json-schema", "@openapitools/openapi-generator-cli", "@opencensus/core", "@opencensus/propagation-b3", "@opencode-ai/plugin", "@opencode-ai/sdk", "@openfeature/core", "@openfeature/server-sdk", "@openfeature/web-sdk", "@opennextjs/aws", "@opennextjs/cloudflare", "@openrouter/ai-sdk-provider", "@openrouter/sdk", "@opensearch-project/opensearch", "@opentelemetry/api", "@opentelemetry/api-logs", "@opentelemetry/api-metrics", "@opentelemetry/auto-instrumentations-node", "@opentelemetry/auto-instrumentations-web", "@opentelemetry/context-async-hooks", "@opentelemetry/context-zone", "@opentelemetry/context-zone-peer-dep", "@opentelemetry/core", "@opentelemetry/exporter-jaeger", "@opentelemetry/exporter-logs-otlp-grpc", "@opentelemetry/exporter-logs-otlp-http", "@opentelemetry/exporter-logs-otlp-proto", "@opentelemetry/exporter-metrics-otlp-grpc", "@opentelemetry/exporter-metrics-otlp-http", "@opentelemetry/exporter-metrics-otlp-proto", "@opentelemetry/exporter-prometheus", "@opentelemetry/exporter-trace-otlp-grpc", "@opentelemetry/exporter-trace-otlp-http", "@opentelemetry/exporter-trace-otlp-proto", "@opentelemetry/exporter-zipkin", "@opentelemetry/host-metrics", "@opentelemetry/id-generator-aws-xray", "@opentelemetry/instrumentation", "@opentelemetry/instrumentation-amqplib", "@opentelemetry/instrumentation-aws-lambda", "@opentelemetry/instrumentation-aws-sdk", "@opentelemetry/instrumentation-bunyan", "@opentelemetry/instrumentation-cassandra-driver", "@opentelemetry/instrumentation-connect", "@opentelemetry/instrumentation-cucumber", "@opentelemetry/instrumentation-dataloader", "@opentelemetry/instrumentation-dns", "@opentelemetry/instrumentation-document-load", "@opentelemetry/instrumentation-express", "@opentelemetry/instrumentation-fastify", "@opentelemetry/instrumentation-fetch", "@opentelemetry/instrumentation-fs", "@opentelemetry/instrumentation-generic-pool", "@opentelemetry/instrumentation-graphql", "@opentelemetry/instrumentation-grpc", "@opentelemetry/instrumentation-hapi", "@opentelemetry/instrumentation-http", "@opentelemetry/instrumentation-ioredis", "@opentelemetry/instrumentation-kafkajs", "@opentelemetry/instrumentation-knex", "@opentelemetry/instrumentation-koa", "@opentelemetry/instrumentation-lru-memoizer", "@opentelemetry/instrumentation-memcached", "@opentelemetry/instrumentation-mongodb", "@opentelemetry/instrumentation-mongoose", "@opentelemetry/instrumentation-mysql", "@opentelemetry/instrumentation-mysql2", "@opentelemetry/instrumentation-nestjs-core", "@opentelemetry/instrumentation-net", "@opentelemetry/instrumentation-openai", "@opentelemetry/instrumentation-oracledb", "@opentelemetry/instrumentation-pg", "@opentelemetry/instrumentation-pino", "@opentelemetry/instrumentation-redis", "@opentelemetry/instrumentation-redis-4", "@opentelemetry/instrumentation-restify", "@opentelemetry/instrumentation-router", "@opentelemetry/instrumentation-runtime-node", "@opentelemetry/instrumentation-socket.io", "@opentelemetry/instrumentation-tedious", "@opentelemetry/instrumentation-undici", "@opentelemetry/instrumentation-user-interaction", "@opentelemetry/instrumentation-winston", "@opentelemetry/instrumentation-xml-http-request", "@opentelemetry/otlp-exporter-base", "@opentelemetry/otlp-grpc-exporter-base", "@opentelemetry/otlp-proto-exporter-base", "@opentelemetry/otlp-transformer", "@opentelemetry/propagation-utils", "@opentelemetry/propagator-aws-xray", "@opentelemetry/propagator-b3", "@opentelemetry/propagator-jaeger", "@opentelemetry/redis-common", "@opentelemetry/resource-detector-alibaba-cloud", "@opentelemetry/resource-detector-aws", "@opentelemetry/resource-detector-azure", "@opentelemetry/resource-detector-container", "@opentelemetry/resource-detector-gcp", "@opentelemetry/resources", "@opentelemetry/sdk-logs", "@opentelemetry/sdk-metrics", "@opentelemetry/sdk-node", "@opentelemetry/sdk-trace-base", "@opentelemetry/sdk-trace-node", "@opentelemetry/sdk-trace-web", "@opentelemetry/semantic-conventions", "@opentelemetry/sql-common", "@opentelemetry/winston-transport", "@openzeppelin/contracts", "@openzeppelin/contracts-upgradeable", "@openzeppelin/hardhat-upgrades", "@openzeppelin/test-helpers", "@optimizely/optimizely-sdk", "@orama/orama", "@originjs/vite-plugin-commonjs", "@orpc/client", "@orpc/contract", "@orpc/interop", "@orpc/openapi", "@orpc/shared", "@orpc/standard-server", "@orpc/standard-server-aws-lambda", "@orpc/standard-server-fetch", "@orpc/standard-server-node", "@orpc/standard-server-peer", "@orval/angular", "@orval/axios", "@orval/core", "@orval/fetch", "@orval/hono", "@orval/mcp", "@orval/mock", "@orval/query", "@orval/swr", "@orval/zod", "@oslojs/binary", "@oslojs/crypto", "@oslojs/encoding", "@oslojs/jwt", "@otplib/core", "@otplib/plugin-crypto", "@otplib/plugin-thirty-two", "@otplib/preset-default", "@otplib/preset-v11", "@otplib/totp", "@oven/bun-darwin-aarch64", "@oven/bun-linux-aarch64-musl", "@oven/bun-linux-x64-musl", "@oven/bun-linux-x64-musl-baseline", "@oxc-minify/binding-linux-x64-gnu", "@oxc-minify/binding-linux-x64-musl", "@oxc-parser/binding-android-arm-eabi", "@oxc-parser/binding-android-arm64", "@oxc-parser/binding-darwin-arm64", "@oxc-parser/binding-darwin-x64", "@oxc-parser/binding-freebsd-x64", "@oxc-parser/binding-linux-arm-gnueabihf", "@oxc-parser/binding-linux-arm-musleabihf", "@oxc-parser/binding-linux-arm64-gnu", "@oxc-parser/binding-linux-arm64-musl", "@oxc-parser/binding-linux-ppc64-gnu", "@oxc-parser/binding-linux-riscv64-gnu", "@oxc-parser/binding-linux-riscv64-musl", "@oxc-parser/binding-linux-s390x-gnu", "@oxc-parser/binding-linux-x64-gnu", "@oxc-parser/binding-linux-x64-musl", "@oxc-parser/binding-openharmony-arm64", "@oxc-parser/binding-wasm32-wasi", "@oxc-parser/binding-win32-arm64-msvc", "@oxc-parser/binding-win32-ia32-msvc", "@oxc-parser/binding-win32-x64-msvc", "@oxc-project/runtime", "@oxc-project/types", "@oxc-resolver/binding-darwin-arm64", "@oxc-resolver/binding-darwin-x64", "@oxc-resolver/binding-freebsd-x64", "@oxc-resolver/binding-linux-arm-gnueabihf", "@oxc-resolver/binding-linux-arm-musleabihf", "@oxc-resolver/binding-linux-arm64-gnu", "@oxc-resolver/binding-linux-arm64-musl", "@oxc-resolver/binding-linux-riscv64-gnu", "@oxc-resolver/binding-linux-s390x-gnu", "@oxc-resolver/binding-linux-x64-gnu", "@oxc-resolver/binding-linux-x64-musl", "@oxc-resolver/binding-wasm32-wasi", "@oxc-resolver/binding-win32-arm64-msvc", "@oxc-resolver/binding-win32-x64-msvc", "@oxc-transform/binding-android-arm64", "@oxc-transform/binding-darwin-arm64", "@oxc-transform/binding-darwin-x64", "@oxc-transform/binding-freebsd-x64", "@oxc-transform/binding-linux-arm-gnueabihf", "@oxc-transform/binding-linux-arm64-gnu", "@oxc-transform/binding-linux-arm64-musl", "@oxc-transform/binding-linux-riscv64-gnu", "@oxc-transform/binding-linux-s390x-gnu", "@oxc-transform/binding-linux-x64-gnu", "@oxc-transform/binding-linux-x64-musl", "@oxc-transform/binding-wasm32-wasi", "@oxc-transform/binding-win32-arm64-msvc", "@oxc-transform/binding-win32-x64-msvc", "@oxfmt/binding-darwin-arm64", "@oxfmt/binding-darwin-x64", "@oxfmt/binding-linux-arm64-gnu", "@oxfmt/binding-linux-arm64-musl", "@oxfmt/binding-linux-x64-gnu", "@oxfmt/binding-linux-x64-musl", "@oxfmt/binding-win32-arm64-msvc", "@oxfmt/binding-win32-x64-msvc", "@oxlint-tsgolint/darwin-arm64", "@oxlint-tsgolint/linux-x64", "@oxlint/binding-android-arm-eabi", "@oxlint/binding-darwin-x64", "@oxlint/binding-freebsd-x64", "@oxlint/binding-linux-arm-gnueabihf", "@oxlint/binding-linux-arm64-gnu", "@oxlint/binding-linux-arm64-musl", "@oxlint/binding-linux-ppc64-gnu", "@oxlint/binding-linux-riscv64-gnu", "@oxlint/binding-linux-riscv64-musl", "@oxlint/binding-linux-s390x-gnu", "@oxlint/binding-linux-x64-gnu", "@oxlint/binding-linux-x64-musl", "@oxlint/binding-openharmony-arm64", "@oxlint/binding-win32-arm64-msvc", "@oxlint/binding-win32-ia32-msvc", "@oxlint/binding-win32-x64-msvc", "@oxlint/linux-x64-gnu", "@oxlint/linux-x64-musl", "@pact-foundation/pact", "@pact-foundation/pact-core", "@pagefind/default-ui", "@pagefind/linux-x64", "@pagerduty/pdjs", "@pancakeswap-libs/eslint-config-pancake", "@pancakeswap-libs/pancake-swap-core", "@pandacss/core", "@pandacss/extractor", "@pandacss/generator", "@pandacss/is-valid-prop", "@pandacss/node", "@pandacss/preset-base", "@pandacss/preset-panda", "@panva/asn1.js", "@panva/hkdf", "@paralleldrive/cuid2", "@parcel/bundler-default", "@parcel/cache", "@parcel/codeframe", "@parcel/compressor-raw", "@parcel/config-default", "@parcel/core", "@parcel/diagnostic", "@parcel/events", "@parcel/feature-flags", "@parcel/fs", "@parcel/fs-search", "@parcel/graph", "@parcel/hash", "@parcel/logger", "@parcel/markdown-ansi", "@parcel/namer-default", "@parcel/node-resolver-core", "@parcel/optimizer-css", "@parcel/optimizer-htmlnano", "@parcel/optimizer-image", "@parcel/optimizer-swc", "@parcel/optimizer-terser", "@parcel/package-manager", "@parcel/packager-css", "@parcel/packager-html", "@parcel/packager-js", "@parcel/packager-raw", "@parcel/packager-svg", "@parcel/packager-ts", "@parcel/packager-wasm", "@parcel/plugin", "@parcel/profiler", "@parcel/reporter-cli", "@parcel/reporter-dev-server", "@parcel/reporter-tracer", "@parcel/resolver-default", "@parcel/runtime-browser-hmr", "@parcel/runtime-js", "@parcel/runtime-react-refresh", "@parcel/runtime-service-worker", "@parcel/rust", "@parcel/rust-linux-x64-gnu", "@parcel/source-map", "@parcel/transformer-babel", "@parcel/transformer-css", "@parcel/transformer-html", "@parcel/transformer-image", "@parcel/transformer-js", "@parcel/transformer-json", "@parcel/transformer-postcss", "@parcel/transformer-posthtml", "@parcel/transformer-raw", "@parcel/transformer-react-refresh-wrap", "@parcel/transformer-sass", "@parcel/transformer-svg", "@parcel/transformer-typescript-types", "@parcel/transformer-worklet", "@parcel/types", "@parcel/types-internal", "@parcel/utils", "@parcel/watcher", "@parcel/watcher-android-arm64", "@parcel/watcher-darwin-arm64", "@parcel/watcher-darwin-x64", "@parcel/watcher-freebsd-x64", "@parcel/watcher-linux-arm-glibc", "@parcel/watcher-linux-arm-musl", "@parcel/watcher-linux-arm64-glibc", "@parcel/watcher-linux-arm64-musl", "@parcel/watcher-linux-x64-glibc", "@parcel/watcher-linux-x64-musl", "@parcel/watcher-wasm", "@parcel/watcher-win32-arm64", "@parcel/watcher-win32-ia32", "@parcel/watcher-win32-x64", "@parcel/workers", "@parse/node-apn", "@paulirish/trace_engine", "@payloadcms/drizzle", "@payloadcms/graphql", "@payloadcms/next", "@payloadcms/richtext-lexical", "@payloadcms/translations", "@payloadcms/ui", "@paypal/paypal-js", "@paypal/react-paypal-js", "@pdf-lib/standard-fonts", "@pdf-lib/upng", "@pdftron/webviewer", "@peculiar/asn1-cms", "@peculiar/asn1-csr", "@peculiar/asn1-ecc", "@peculiar/asn1-pfx", "@peculiar/asn1-pkcs8", "@peculiar/asn1-pkcs9", "@peculiar/asn1-rsa", "@peculiar/asn1-schema", "@peculiar/asn1-x509-attr", "@peculiar/json-schema", "@peculiar/utils", "@peculiar/webcrypto", "@peculiar/x509", "@percy/appium-app", "@percy/cli", "@percy/cli-app", "@percy/cli-build", "@percy/cli-command", "@percy/cli-config", "@percy/cli-exec", "@percy/cli-snapshot", "@percy/cli-upload", "@percy/client", "@percy/config", "@percy/core", "@percy/dom", "@percy/env", "@percy/logger", "@percy/monitoring", "@percy/sdk-utils", "@percy/selenium-webdriver", "@percy/webdriver-utils", "@petamoriken/float16", "@pgsql/types", "@phc/format", "@phenomnomnominal/tsquery", "@phosphor-icons/core", "@phosphor-icons/react", "@phosphor/widgets", "@pierre/diffs", "@pika/pack", "@pika/plugin-build-node", "@pika/plugin-build-web", "@pika/plugin-standard-pkg", "@pinecone-database/pinecone", "@pinia/nuxt", "@pinia/testing", "@pinojs/redact", "@pipedream/platform", "@pivanov/utils", "@pixi/colord", "@pixi/constants", "@pixi/core", "@pixi/display", "@pixi/math", "@pixi/runner", "@pixi/sprite", "@pixi/ticker", "@pixi/utils", "@pkgjs/parseargs", "@pkgr/core", "@pkgr/utils", "@plasmohq/consolidate", "@plasmohq/parcel-core", "@plasmohq/parcel-optimizer-encapsulate", "@plasmohq/parcel-resolver-post", "@plasmohq/parcel-transformer-manifest", "@playwright/browser-chromium", "@playwright/browser-webkit", "@playwright/cli", "@playwright/experimental-ct-core", "@playwright/mcp", "@playwright/test", "@plotly/d3", "@plotly/d3-sankey", "@plotly/d3-sankey-circular", "@plotly/mapbox-gl", "@plotly/point-cluster", "@plotly/regl", "@pm2/agent", "@pm2/blessed", "@pm2/io", "@pm2/js-api", "@pm2/pm2-version-check", "@pmmmwh/react-refresh-webpack-plugin", "@pnpm/catalogs.protocol-parser", "@pnpm/catalogs.resolver", "@pnpm/catalogs.types", "@pnpm/config.env-replace", "@pnpm/constants", "@pnpm/core-loggers", "@pnpm/crypto.base32-hash", "@pnpm/crypto.hash", "@pnpm/crypto.polyfill", "@pnpm/dependency-path", "@pnpm/error", "@pnpm/exe", "@pnpm/fetch", "@pnpm/fetching-types", "@pnpm/find-workspace-dir", "@pnpm/git-resolver", "@pnpm/git-utils", "@pnpm/graceful-fs", "@pnpm/hosted-git-info", "@pnpm/link-bins", "@pnpm/linux-arm64", "@pnpm/linux-x64", "@pnpm/linuxstatic-x64", "@pnpm/lockfile-file", "@pnpm/lockfile-types", "@pnpm/lockfile-utils", "@pnpm/lockfile.fs", "@pnpm/lockfile.merger", "@pnpm/lockfile.types", "@pnpm/lockfile.utils", "@pnpm/logger", "@pnpm/manifest-utils", "@pnpm/merge-lockfile-changes", "@pnpm/network.agent", "@pnpm/network.ca-file", "@pnpm/network.config", "@pnpm/network.proxy-agent", "@pnpm/node-fetch", "@pnpm/npm-conf", "@pnpm/object.key-sorting", "@pnpm/package-bins", "@pnpm/parse-overrides", "@pnpm/parse-wanted-dependency", "@pnpm/patching.types", "@pnpm/pick-fetcher", "@pnpm/ramda", "@pnpm/read-modules-dir", "@pnpm/read-package-json", "@pnpm/read-project-manifest", "@pnpm/resolver-base", "@pnpm/text.comments-parser", "@pnpm/types", "@pnpm/util.lex-comparator", "@pnpm/write-project-manifest", "@polka/send-type", "@polka/url", "@polkadot-api/substrate-bindings", "@polkadot-api/utils", "@polkadot/api", "@polkadot/util", "@polkadot/wasm-crypto", "@polkadot/x-bigint", "@polkadot/x-global", "@polkadot/x-textdecoder", "@polkadot/x-ws", "@polymer/iron-component-page", "@polymer/iron-demo-helpers", "@polymer/iron-icon", "@polymer/polymer", "@polymer/test-fixture", "@popperjs/core", "@poppinss/colors", "@poppinss/dumper", "@poppinss/exception", "@poppinss/utils", "@portabletext/block-tools", "@portabletext/editor", "@portabletext/html", "@portabletext/keyboard-shortcuts", "@portabletext/patches", "@portabletext/plugin-markdown-shortcuts", "@portabletext/plugin-one-line", "@portabletext/react", "@portabletext/sanity-bridge", "@portabletext/schema", "@portabletext/to-html", "@portabletext/toolkit", "@portabletext/types", "@posthog/ai", "@posthog/cli", "@posthog/core", "@posthog/react", "@posthog/types", "@postman/form-data", "@postman/tough-cookie", "@postman/tunnel-agent", "@pothos/core", "@preact/preset-vite", "@preact/signals", "@preact/signals-core", "@prefresh/babel-plugin", "@prefresh/core", "@prefresh/utils", "@prefresh/vite", "@prettier/plugin-oxc", "@prettier/plugin-xml", "@prettier/sync", "@primeuix/styled", "@primeuix/styles", "@primeuix/themes", "@primeuix/utils", "@primevue/icons", "@prisma/adapter-pg", "@prisma/client", "@prisma/client-runtime-utils", "@prisma/config", "@prisma/debug", "@prisma/dev", "@prisma/dmmf", "@prisma/driver-adapter-utils", "@prisma/engines", "@prisma/engines-version", "@prisma/extension-read-replicas", "@prisma/fetch-engine", "@prisma/generator", "@prisma/generator-helper", "@prisma/get-platform", "@prisma/instrumentation", "@prisma/internals", "@prisma/prisma-fmt-wasm", "@prisma/prisma-schema-wasm", "@prisma/query-plan-executor", "@prisma/schema-engine-wasm", "@prisma/schema-files-loader", "@prisma/streams-local", "@prisma/studio-core", "@privy-io/api-base", "@privy-io/js-sdk-core", "@privy-io/react-auth", "@probe.gl/env", "@probe.gl/log", "@probe.gl/stats", "@progress/kendo-angular-schematics", "@progress/kendo-drawing", "@progress/kendo-licensing", "@progress/kendo-popup-common", "@progress/kendo-svg-icons", "@project-serum/anchor", "@promptbook/utils", "@protobuf-ts/grpcweb-transport", "@protobuf-ts/plugin", "@protobuf-ts/plugin-framework", "@protobuf-ts/protoc", "@protobuf-ts/runtime", "@protobuf-ts/runtime-rpc", "@protobufjs/aspromise", "@protobufjs/base64", "@protobufjs/codegen", "@protobufjs/eventemitter", "@protobufjs/fetch", "@protobufjs/float", "@protobufjs/inquire", "@protobufjs/path", "@protobufjs/pool", "@protobufjs/utf8", "@publint/pack", "@pulumi/aws", "@pulumi/awsx", "@pulumi/cloudflare", "@pulumi/command", "@pulumi/docker", "@pulumi/docker-build", "@pulumi/gcp", "@pulumi/kubernetes", "@pulumi/pulumi", "@pulumi/query", "@pulumi/random", "@pulumi/tls", "@puppeteer/browsers", "@pyroscope/nodejs", "@qdrant/js-client-rest", "@quansync/fs", "@quasar/extras", "@radix-ui/colors", "@radix-ui/number", "@radix-ui/primitive", "@radix-ui/react-accessible-icon", "@radix-ui/react-accordion", "@radix-ui/react-alert-dialog", "@radix-ui/react-arrow", "@radix-ui/react-aspect-ratio", "@radix-ui/react-avatar", "@radix-ui/react-checkbox", "@radix-ui/react-collapsible", "@radix-ui/react-collection", "@radix-ui/react-compose-refs", "@radix-ui/react-context", "@radix-ui/react-context-menu", "@radix-ui/react-dialog", "@radix-ui/react-direction", "@radix-ui/react-dismissable-layer", "@radix-ui/react-dropdown-menu", "@radix-ui/react-focus-guards", "@radix-ui/react-focus-scope", "@radix-ui/react-form", "@radix-ui/react-hover-card", "@radix-ui/react-icons", "@radix-ui/react-id", "@radix-ui/react-label", "@radix-ui/react-menu", "@radix-ui/react-menubar", "@radix-ui/react-navigation-menu", "@radix-ui/react-one-time-password-field", "@radix-ui/react-password-toggle-field", "@radix-ui/react-popover", "@radix-ui/react-popper", "@radix-ui/react-portal", "@radix-ui/react-presence", "@radix-ui/react-primitive", "@radix-ui/react-progress", "@radix-ui/react-radio-group", "@radix-ui/react-roving-focus", "@radix-ui/react-scroll-area", "@radix-ui/react-select", "@radix-ui/react-separator", "@radix-ui/react-slider", "@radix-ui/react-slot", "@radix-ui/react-switch", "@radix-ui/react-tabs", "@radix-ui/react-toast", "@radix-ui/react-toggle", "@radix-ui/react-toggle-group", "@radix-ui/react-toolbar", "@radix-ui/react-tooltip", "@radix-ui/react-use-callback-ref", "@radix-ui/react-use-controllable-state", "@radix-ui/react-use-effect-event", "@radix-ui/react-use-escape-keydown", "@radix-ui/react-use-is-hydrated", "@radix-ui/react-use-layout-effect", "@radix-ui/react-use-previous", "@radix-ui/react-use-rect", "@radix-ui/react-use-size", "@radix-ui/react-visually-hidden", "@radix-ui/rect", "@radix-ui/themes", "@rails/actioncable", "@rails/actiontext", "@rails/activestorage", "@rails/ujs", "@rbxts/types", "@rc-component/async-validator", "@rc-component/cascader", "@rc-component/collapse", "@rc-component/color-picker", "@rc-component/context", "@rc-component/form", "@rc-component/image", "@rc-component/input", "@rc-component/input-number", "@rc-component/mentions", "@rc-component/menu", "@rc-component/mini-decimal", "@rc-component/motion", "@rc-component/mutate-observer", "@rc-component/notification", "@rc-component/picker", "@rc-component/portal", "@rc-component/progress", "@rc-component/qrcode", "@rc-component/rate", "@rc-component/resize-observer", "@rc-component/select", "@rc-component/slider", "@rc-component/steps", "@rc-component/switch", "@rc-component/table", "@rc-component/tabs", "@rc-component/textarea", "@rc-component/tooltip", "@rc-component/tour", "@rc-component/tree", "@rc-component/trigger", "@rc-component/util", "@rc-component/virtual-list", "@reach/auto-id", "@reach/combobox", "@reach/descendants", "@reach/dialog", "@reach/dropdown", "@reach/listbox", "@reach/machine", "@reach/menu-button", "@reach/observe-rect", "@reach/popover", "@reach/portal", "@reach/rect", "@reach/router", "@reach/tooltip", "@reach/utils", "@reach/visually-hidden", "@react-aria/autocomplete", "@react-aria/breadcrumbs", "@react-aria/button", "@react-aria/calendar", "@react-aria/checkbox", "@react-aria/collections", "@react-aria/color", "@react-aria/combobox", "@react-aria/datepicker", "@react-aria/dialog", "@react-aria/disclosure", "@react-aria/dnd", "@react-aria/focus", "@react-aria/form", "@react-aria/grid", "@react-aria/gridlist", "@react-aria/i18n", "@react-aria/interactions", "@react-aria/label", "@react-aria/landmark", "@react-aria/link", "@react-aria/listbox", "@react-aria/live-announcer", "@react-aria/menu", "@react-aria/meter", "@react-aria/numberfield", "@react-aria/overlays", "@react-aria/progress", "@react-aria/radio", "@react-aria/searchfield", "@react-aria/select", "@react-aria/selection", "@react-aria/separator", "@react-aria/slider", "@react-aria/spinbutton", "@react-aria/ssr", "@react-aria/switch", "@react-aria/table", "@react-aria/tabs", "@react-aria/tag", "@react-aria/textfield", "@react-aria/toast", "@react-aria/toggle", "@react-aria/toolbar", "@react-aria/tooltip", "@react-aria/tree", "@react-aria/utils", "@react-aria/virtualizer", "@react-aria/visually-hidden", "@react-dnd/asap", "@react-dnd/invariant", "@react-dnd/shallowequal", "@react-email/body", "@react-email/button", "@react-email/code-block", "@react-email/code-inline", "@react-email/column", "@react-email/components", "@react-email/container", "@react-email/font", "@react-email/head", "@react-email/heading", "@react-email/hr", "@react-email/html", "@react-email/img", "@react-email/link", "@react-email/markdown", "@react-email/preview", "@react-email/preview-server", "@react-email/render", "@react-email/row", "@react-email/section", "@react-email/tailwind", "@react-email/text", "@react-google-maps/api", "@react-google-maps/infobox", "@react-google-maps/marker-clusterer", "@react-grab/cli", "@react-hook/debounce", "@react-hook/event", "@react-hook/intersection-observer", "@react-hook/latest", "@react-hook/passive-layout-effect", "@react-hook/resize-observer", "@react-hook/throttle", "@react-hook/window-size", "@react-hookz/web", "@react-leaflet/core", "@react-microdata/item-factory", "@react-native-async-storage/async-storage", "@react-native-clipboard/clipboard", "@react-native-community/async-storage", "@react-native-community/blur", "@react-native-community/bob", "@react-native-community/cli", "@react-native-community/cli-clean", "@react-native-community/cli-config", "@react-native-community/cli-config-android", "@react-native-community/cli-config-apple", "@react-native-community/cli-debugger-ui", "@react-native-community/cli-doctor", "@react-native-community/cli-hermes", "@react-native-community/cli-platform-android", "@react-native-community/cli-platform-apple", "@react-native-community/cli-platform-ios", "@react-native-community/cli-plugin-metro", "@react-native-community/cli-server-api", "@react-native-community/cli-tools", "@react-native-community/cli-types", "@react-native-community/datetimepicker", "@react-native-community/eslint-config", "@react-native-community/eslint-plugin", "@react-native-community/geolocation", "@react-native-community/masked-view", "@react-native-community/netinfo", "@react-native-community/slider", "@react-native-firebase/analytics", "@react-native-firebase/app", "@react-native-firebase/crashlytics", "@react-native-firebase/messaging", "@react-native-google-signin/google-signin", "@react-native-masked-view/masked-view", "@react-native-picker/picker", "@react-native/assets-registry", "@react-native/babel-plugin-codegen", "@react-native/babel-preset", "@react-native/codegen", "@react-native/community-cli-plugin", "@react-native/debugger-frontend", "@react-native/debugger-shell", "@react-native/dev-middleware", "@react-native/eslint-config", "@react-native/eslint-plugin", "@react-native/gradle-plugin", "@react-native/js-polyfills", "@react-native/metro-babel-transformer", "@react-native/metro-config", "@react-native/normalize-color", "@react-native/normalize-colors", "@react-native/polyfills", "@react-native/typescript-config", "@react-native/virtualized-lists", "@react-navigation/bottom-tabs", "@react-navigation/core", "@react-navigation/devtools", "@react-navigation/drawer", "@react-navigation/elements", "@react-navigation/material-top-tabs", "@react-navigation/native", "@react-navigation/native-stack", "@react-navigation/routers", "@react-navigation/stack", "@react-oauth/google", "@react-pdf-viewer/core", "@react-pdf-viewer/get-file", "@react-pdf-viewer/page-navigation", "@react-pdf-viewer/print", "@react-pdf-viewer/properties", "@react-pdf-viewer/rotate", "@react-pdf-viewer/search", "@react-pdf-viewer/selection-mode", "@react-pdf-viewer/theme", "@react-pdf-viewer/thumbnail", "@react-pdf/fns", "@react-pdf/font", "@react-pdf/image", "@react-pdf/layout", "@react-pdf/pdfkit", "@react-pdf/png-js", "@react-pdf/primitives", "@react-pdf/reconciler", "@react-pdf/render", "@react-pdf/renderer", "@react-pdf/stylesheet", "@react-pdf/textkit", "@react-pdf/types", "@react-router/dev", "@react-router/express", "@react-router/fs-routes", "@react-router/node", "@react-router/serve", "@react-spring/animated", "@react-spring/core", "@react-spring/konva", "@react-spring/native", "@react-spring/rafz", "@react-spring/shared", "@react-spring/three", "@react-spring/types", "@react-spring/web", "@react-spring/zdog", "@react-stately/autocomplete", "@react-stately/calendar", "@react-stately/checkbox", "@react-stately/collections", "@react-stately/color", "@react-stately/combobox", "@react-stately/data", "@react-stately/datepicker", "@react-stately/disclosure", "@react-stately/dnd", "@react-stately/flags", "@react-stately/form", "@react-stately/grid", "@react-stately/layout", "@react-stately/list", "@react-stately/menu", "@react-stately/numberfield", "@react-stately/overlays", "@react-stately/radio", "@react-stately/searchfield", "@react-stately/select", "@react-stately/selection", "@react-stately/slider", "@react-stately/table", "@react-stately/tabs", "@react-stately/toast", "@react-stately/toggle", "@react-stately/tooltip", "@react-stately/tree", "@react-stately/utils", "@react-stately/virtualizer", "@react-three/drei", "@react-three/fiber", "@react-three/postprocessing", "@react-types/accordion", "@react-types/autocomplete", "@react-types/breadcrumbs", "@react-types/button", "@react-types/calendar", "@react-types/checkbox", "@react-types/color", "@react-types/combobox", "@react-types/datepicker", "@react-types/dialog", "@react-types/form", "@react-types/grid", "@react-types/link", "@react-types/listbox", "@react-types/menu", "@react-types/meter", "@react-types/numberfield", "@react-types/overlays", "@react-types/progress", "@react-types/radio", "@react-types/searchfield", "@react-types/select", "@react-types/shared", "@react-types/slider", "@react-types/switch", "@react-types/table", "@react-types/tabs", "@react-types/textfield", "@react-types/tooltip", "@reactflow/background", "@reactflow/controls", "@reactflow/core", "@reactflow/minimap", "@reactflow/node-resizer", "@reactflow/node-toolbar", "@readme/better-ajv-errors", "@readme/http-status-codes", "@readme/openapi-parser", "@readme/openapi-schemas", "@redis/bloom", "@redis/client", "@redis/graph", "@redis/json", "@redis/search", "@redis/time-series", "@redocly/ajv", "@redocly/cli", "@redocly/config", "@redocly/openapi-core", "@redocly/respect-core", "@redux-devtools/extension", "@redux-saga/core", "@redux-saga/deferred", "@redux-saga/delay-p", "@redux-saga/is", "@redux-saga/symbols", "@redux-saga/types", "@reduxjs/toolkit", "@release-it/conventional-changelog", "@remirror/core-constants", "@remix-run/dev", "@remix-run/express", "@remix-run/node", "@remix-run/node-fetch-server", "@remix-run/react", "@remix-run/router", "@remix-run/serve", "@remix-run/server-runtime", "@remix-run/web-blob", "@remix-run/web-fetch", "@remix-run/web-file", "@remix-run/web-form-data", "@remix-run/web-stream", "@remote-ui/async-subscription", "@remote-ui/core", "@remote-ui/react", "@remote-ui/rpc", "@remote-ui/types", "@remotion/cli", "@remotion/compositor-linux-x64-gnu", "@remotion/compositor-linux-x64-musl", "@remotion/licensing", "@remotion/media-parser", "@remotion/media-utils", "@remotion/player", "@remotion/renderer", "@remotion/streaming", "@remotion/studio", "@remotion/studio-server", "@remotion/studio-shared", "@remotion/web-renderer", "@remotion/zod-types", "@renovatebot/pep440", "@renovatebot/ruby-semver", "@reown/appkit", "@reown/appkit-common", "@reown/appkit-controllers", "@reown/appkit-pay", "@reown/appkit-polyfills", "@reown/appkit-scaffold-ui", "@reown/appkit-ui", "@reown/appkit-utils", "@reown/appkit-wallet", "@repeaterjs/repeater", "@replit/vite-plugin-cartographer", "@replit/vite-plugin-runtime-error-modal", "@reportportal/client-javascript", "@restart/context", "@restart/hooks", "@restart/ui", "@resvg/resvg-js", "@resvg/resvg-js-linux-x64-gnu", "@resvg/resvg-js-linux-x64-musl", "@resvg/resvg-wasm", "@revenuecat/purchases-js", "@revenuecat/purchases-js-hybrid-mappings", "@revenuecat/purchases-typescript-internal", "@rexxars/react-json-inspector", "@rexxars/react-split-pane", "@rive-app/canvas", "@rive-app/react-canvas", "@rive-app/webgl2", "@rjsf/core", "@rjsf/utils", "@rjsf/validator-ajv8", "@rn-primitives/slot", "@rnx-kit/chromium-edge-launcher", "@rolldown/binding-android-arm64", "@rolldown/binding-darwin-arm64", "@rolldown/binding-darwin-x64", "@rolldown/binding-freebsd-x64", "@rolldown/binding-linux-arm-gnueabihf", "@rolldown/binding-linux-arm64-gnu", "@rolldown/binding-linux-arm64-musl", "@rolldown/binding-linux-ppc64-gnu", "@rolldown/binding-linux-s390x-gnu", "@rolldown/binding-linux-x64-gnu", "@rolldown/binding-linux-x64-musl", "@rolldown/binding-openharmony-arm64", "@rolldown/binding-wasm32-wasi", "@rolldown/binding-win32-arm64-msvc", "@rolldown/binding-win32-x64-msvc", "@rolldown/plugin-babel", "@rolldown/pluginutils", "@rollup/plugin-alias", "@rollup/plugin-babel", "@rollup/plugin-buble", "@rollup/plugin-commonjs", "@rollup/plugin-eslint", "@rollup/plugin-esm-shim", "@rollup/plugin-image", "@rollup/plugin-inject", "@rollup/plugin-json", "@rollup/plugin-multi-entry", "@rollup/plugin-node-resolve", "@rollup/plugin-replace", "@rollup/plugin-strip", "@rollup/plugin-terser", "@rollup/plugin-typescript", "@rollup/plugin-url", "@rollup/plugin-virtual", "@rollup/plugin-yaml", "@rollup/pluginutils", "@rollup/rollup-android-arm-eabi", "@rollup/rollup-android-arm64", "@rollup/rollup-darwin-arm64", "@rollup/rollup-darwin-x64", "@rollup/rollup-freebsd-arm64", "@rollup/rollup-freebsd-x64", "@rollup/rollup-linux-arm-gnueabihf", "@rollup/rollup-linux-arm-musleabihf", "@rollup/rollup-linux-arm64-gnu", "@rollup/rollup-linux-arm64-musl", "@rollup/rollup-linux-loong64-gnu", "@rollup/rollup-linux-loong64-musl", "@rollup/rollup-linux-loongarch64-gnu", "@rollup/rollup-linux-powerpc64le-gnu", "@rollup/rollup-linux-ppc64-gnu", "@rollup/rollup-linux-ppc64-musl", "@rollup/rollup-linux-riscv64-gnu", "@rollup/rollup-linux-riscv64-musl", "@rollup/rollup-linux-s390x-gnu", "@rollup/rollup-linux-x64-gnu", "@rollup/rollup-linux-x64-musl", "@rollup/rollup-openbsd-x64", "@rollup/rollup-openharmony-arm64", "@rollup/rollup-win32-arm64-msvc", "@rollup/rollup-win32-ia32-msvc", "@rollup/rollup-win32-x64-gnu", "@rollup/rollup-win32-x64-msvc", "@rollup/wasm-node", "@rrweb/types", "@rrweb/utils", "@rsbuild/core", "@rsbuild/plugin-check-syntax", "@rsbuild/plugin-react", "@rsbuild/plugin-type-check", "@rsdoctor/client", "@rsdoctor/core", "@rsdoctor/graph", "@rsdoctor/rspack-plugin", "@rsdoctor/sdk", "@rsdoctor/types", "@rsdoctor/utils", "@rspack/binding", "@rspack/binding-darwin-arm64", "@rspack/binding-darwin-x64", "@rspack/binding-linux-arm64-gnu", "@rspack/binding-linux-arm64-musl", "@rspack/binding-linux-x64-gnu", "@rspack/binding-linux-x64-musl", "@rspack/binding-wasm32-wasi", "@rspack/binding-win32-arm64-msvc", "@rspack/binding-win32-ia32-msvc", "@rspack/binding-win32-x64-msvc", "@rspack/cli", "@rspack/dev-server", "@rspack/lite-tapable", "@rspack/plugin-react-refresh", "@rtsao/scc", "@rudderstack/analytics-js", "@rushstack/credential-cache", "@rushstack/eslint-config", "@rushstack/eslint-patch", "@rushstack/heft", "@rushstack/heft-config-file", "@rushstack/lookup-by-path", "@rushstack/node-core-library", "@rushstack/npm-check-fork", "@rushstack/package-deps-hash", "@rushstack/package-extractor", "@rushstack/problem-matcher", "@rushstack/rig-package", "@rushstack/rush-amazon-s3-build-cache-plugin", "@rushstack/rush-azure-storage-build-cache-plugin", "@rushstack/rush-http-build-cache-plugin", "@rushstack/rush-sdk", "@rushstack/stream-collator", "@rushstack/terminal", "@rushstack/ts-command-line", "@s2-dev/streamstore", "@safe-global/safe-apps-provider", "@safe-global/safe-apps-sdk", "@safe-global/safe-gateway-typescript-sdk", "@sagold/json-pointer", "@sagold/json-query", "@salesforce/agents", "@salesforce/apex-node", "@salesforce/cli", "@salesforce/core", "@salesforce/eslint-config-lwc", "@salesforce/kit", "@salesforce/o11y-reporter", "@salesforce/packaging", "@salesforce/plugin-agent", "@salesforce/plugin-apex", "@salesforce/plugin-api", "@salesforce/plugin-auth", "@salesforce/plugin-data", "@salesforce/plugin-deploy-retrieve", "@salesforce/plugin-info", "@salesforce/plugin-limits", "@salesforce/plugin-marketplace", "@salesforce/plugin-org", "@salesforce/plugin-packaging", "@salesforce/plugin-schema", "@salesforce/plugin-settings", "@salesforce/plugin-sobject", "@salesforce/plugin-telemetry", "@salesforce/plugin-templates", "@salesforce/plugin-trust", "@salesforce/plugin-user", "@salesforce/schemas", "@salesforce/sf-plugins-core", "@salesforce/source-tracking", "@salesforce/telemetry", "@salesforce/templates", "@salesforce/ts-types", "@salesforce/types", "@samverschueren/stream-to-observable", "@sanity/cli-core", "@sanity/client", "@sanity/codegen", "@sanity/color", "@sanity/comlink", "@sanity/diff-patch", "@sanity/eventsource", "@sanity/export", "@sanity/generate-help-url", "@sanity/icons", "@sanity/image-url", "@sanity/import", "@sanity/insert-menu", "@sanity/logos", "@sanity/message-protocol", "@sanity/migrate", "@sanity/mutate", "@sanity/presentation-comlink", "@sanity/preview-url-secret", "@sanity/runtime-cli", "@sanity/sdk", "@sanity/telemetry", "@sanity/template-validator", "@sanity/types", "@sanity/ui", "@sanity/util", "@sanity/visual-editing", "@sanity/visual-editing-csm", "@sanity/visual-editing-types", "@sanity/webhook", "@sap-cloud-sdk/core", "@sap-cloud-sdk/odata-common", "@sap-devx/yeoman-ui-types", "@sap-ux/logger", "@sap-ux/store", "@sap-ux/ui5-config", "@sap-ux/yaml", "@sap/bas-sdk", "@sap/cds", "@sap/cds-compiler", "@sap/cds-fiori", "@sap/cf-tools", "@sap/hdi", "@sap/hdi-deploy", "@sap/xsenv", "@sap/xssec", "@sapphire/async-queue", "@sapphire/shapeshift", "@sapphire/snowflake", "@scalar/core", "@scalar/helpers", "@scalar/hono-api-reference", "@scalar/icons", "@scalar/json-magic", "@scalar/openapi-parser", "@scalar/openapi-types", "@scalar/openapi-upgrader", "@scalar/sidebar", "@scalar/snippetz", "@scalar/themes", "@scalar/typebox", "@scalar/types", "@scalar/use-toasts", "@scalar/workspace-store", "@scarf/scarf", "@scena/dragscroll", "@scena/event-emitter", "@scena/matrix", "@schematics/angular", "@schummar/icu-type-parser", "@scure/base", "@scure/bip32", "@scure/bip39", "@sec-ant/readable-stream", "@secretlint/config-creator", "@secretlint/config-loader", "@secretlint/core", "@secretlint/formatter", "@secretlint/node", "@secretlint/profiler", "@secretlint/resolver", "@secretlint/secretlint-formatter-sarif", "@secretlint/secretlint-rule-no-dotenv", "@secretlint/secretlint-rule-preset-recommend", "@secretlint/source-creator", "@secretlint/types", "@segment/ajv-human-errors", "@segment/analytics-core", "@segment/analytics-generic-utils", "@segment/analytics-next", "@segment/analytics-node", "@segment/analytics-page-tools", "@segment/analytics-react-native", "@segment/analytics.js-video-plugins", "@segment/facade", "@segment/isodate", "@segment/isodate-traverse", "@segment/loosely-validate-event", "@segment/tsub", "@selderee/plugin-htmlparser2", "@semantic-release/changelog", "@semantic-release/commit-analyzer", "@semantic-release/error", "@semantic-release/exec", "@semantic-release/git", "@semantic-release/github", "@semantic-release/gitlab", "@semantic-release/npm", "@semantic-release/release-notes-generator", "@sendgrid/client", "@sendgrid/eventwebhook", "@sendgrid/helpers", "@sendgrid/mail", "@sentry-internal/browser-utils", "@sentry-internal/feedback", "@sentry-internal/node-cpu-profiler", "@sentry-internal/replay", "@sentry-internal/replay-canvas", "@sentry-internal/tracing", "@sentry/angular", "@sentry/aws-serverless", "@sentry/babel-plugin-component-annotate", "@sentry/browser", "@sentry/bun", "@sentry/bundler-plugin-core", "@sentry/cli", "@sentry/cli-darwin", "@sentry/cli-linux-arm", "@sentry/cli-linux-arm64", "@sentry/cli-linux-i686", "@sentry/cli-linux-x64", "@sentry/cli-win32-arm64", "@sentry/cli-win32-i686", "@sentry/cli-win32-x64", "@sentry/cloudflare", "@sentry/core", "@sentry/electron", "@sentry/hub", "@sentry/integrations", "@sentry/minimal", "@sentry/nestjs", "@sentry/nextjs", "@sentry/node", "@sentry/node-core", "@sentry/opentelemetry", "@sentry/profiling-node", "@sentry/react", "@sentry/react-native", "@sentry/replay", "@sentry/tracing", "@sentry/types", "@sentry/utils", "@sentry/vercel-edge", "@sentry/vite-plugin", "@sentry/vue", "@sentry/webpack-plugin", "@serialport/parser-byte-length", "@serialport/parser-cctalk", "@serialport/parser-delimiter", "@serialport/parser-inter-byte-timeout", "@serialport/parser-regex", "@serialport/stream", "@serverless/dashboard-plugin", "@serverless/event-mocks", "@serverless/platform-client", "@serverless/utils", "@serwist/build", "@serwist/next", "@serwist/webpack-plugin", "@serwist/window", "@seznam/compose-react-refs", "@sheerun/mutationobserver-shim", "@shikijs/core", "@shikijs/engine-javascript", "@shikijs/engine-oniguruma", "@shikijs/langs", "@shikijs/primitive", "@shikijs/rehype", "@shikijs/themes", "@shikijs/transformers", "@shikijs/twoslash", "@shikijs/types", "@shikijs/vscode-textmate", "@shopify/admin-api-client", "@shopify/flash-list", "@shopify/polaris-icons", "@shopify/react-native-skia", "@shuding/opentype.js", "@sideway/address", "@sideway/formula", "@sideway/pinpoint", "@sidvind/better-ajv-errors", "@sigstore/bundle", "@sigstore/core", "@sigstore/protobuf-specs", "@sigstore/sign", "@sigstore/tuf", "@sigstore/verify", "@silvia-odwyer/photon-node", "@simonwep/pickr", "@simple-git/args-pathspec", "@simple-git/argv-parser", "@simple-libs/child-process-utils", "@simplewebauthn/browser", "@simplewebauthn/server", "@simplewebauthn/types", "@simplewebauthn/typescript-types", "@sinclair/typebox", "@sindresorhus/base62", "@sindresorhus/df", "@sindresorhus/is", "@sindresorhus/merge-streams", "@sindresorhus/slugify", "@sindresorhus/transliterate", "@sindresorhus/tsconfig", "@sinonjs/commons", "@sinonjs/fake-timers", "@sinonjs/formatio", "@sinonjs/samsam", "@sinonjs/text-encoding", "@size-limit/esbuild", "@size-limit/file", "@size-limit/preset-small-lib", "@slack/bolt", "@slack/logger", "@slack/oauth", "@slack/socket-mode", "@slack/types", "@slack/web-api", "@slack/webhook", "@sliphua/lilconfig-ts-loader", "@slorber/react-helmet-async", "@slorber/remark-comment", "@smithy/abort-controller", "@smithy/chunked-blob-reader", "@smithy/chunked-blob-reader-native", "@smithy/config-resolver", "@smithy/core", "@smithy/credential-provider-imds", "@smithy/eventstream-codec", "@smithy/eventstream-serde-browser", "@smithy/eventstream-serde-config-resolver", "@smithy/eventstream-serde-node", "@smithy/eventstream-serde-universal", "@smithy/fetch-http-handler", "@smithy/hash-blob-browser", "@smithy/hash-node", "@smithy/hash-stream-node", "@smithy/invalid-dependency", "@smithy/is-array-buffer", "@smithy/md5-js", "@smithy/middleware-compression", "@smithy/middleware-content-length", "@smithy/middleware-endpoint", "@smithy/middleware-retry", "@smithy/middleware-serde", "@smithy/middleware-stack", "@smithy/node-config-provider", "@smithy/node-http-handler", "@smithy/property-provider", "@smithy/protocol-http", "@smithy/querystring-builder", "@smithy/querystring-parser", "@smithy/service-error-classification", "@smithy/shared-ini-file-loader", "@smithy/signature-v4", "@smithy/smithy-client", "@smithy/types", "@smithy/url-parser", "@smithy/util-base64", "@smithy/util-body-length-browser", "@smithy/util-body-length-node", "@smithy/util-buffer-from", "@smithy/util-config-provider", "@smithy/util-defaults-mode-browser", "@smithy/util-defaults-mode-node", "@smithy/util-endpoints", "@smithy/util-hex-encoding", "@smithy/util-middleware", "@smithy/util-retry", "@smithy/util-stream", "@smithy/util-uri-escape", "@smithy/util-utf8", "@smithy/util-waiter", "@smithy/uuid", "@snowplow/browser-tracker", "@snowplow/browser-tracker-core", "@snowplow/tracker-core", "@snyk/github-codeowners", "@so-ric/colorspace", "@socket.io/component-emitter", "@soda/friendly-errors-webpack-plugin", "@soda/get-current-script", "@solana-mobile/mobile-wallet-adapter-protocol", "@solana-mobile/mobile-wallet-adapter-protocol-web3js", "@solana-mobile/wallet-adapter-mobile", "@solana-mobile/wallet-standard-mobile", "@solana-program/compute-budget", "@solana-program/system", "@solana/accounts", "@solana/addresses", "@solana/buffer-layout", "@solana/buffer-layout-utils", "@solana/codecs-core", "@solana/codecs-numbers", "@solana/codecs-strings", "@solana/errors", "@solana/functional", "@solana/instruction-plans", "@solana/keys", "@solana/kit", "@solana/nominal-types", "@solana/offchain-messages", "@solana/options", "@solana/plugin-core", "@solana/programs", "@solana/promises", "@solana/rpc", "@solana/rpc-api", "@solana/rpc-parsed-types", "@solana/rpc-spec", "@solana/rpc-subscriptions-channel-websocket", "@solana/rpc-subscriptions-spec", "@solana/rpc-transformers", "@solana/rpc-transport-http", "@solana/spl-token", "@solana/spl-token-group", "@solana/spl-token-metadata", "@solana/subscribable", "@solana/sysvars", "@solana/transaction-confirmation", "@solana/transaction-messages", "@solana/wallet-adapter-react", "@solana/wallet-standard-chains", "@solana/wallet-standard-features", "@solana/wallet-standard-util", "@solana/wallet-standard-wallet-adapter-base", "@solana/web3.js", "@solid-primitives/keyboard", "@solid-primitives/media", "@solid-primitives/resize-observer", "@solid-primitives/rootless", "@solid-primitives/static-store", "@solid-primitives/utils", "@solidity-parser/parser", "@sparticuz/chromium", "@speed-highlight/core", "@sphinxxxx/color-conversion", "@splidejs/splide", "@splitsoftware/splitio", "@splitsoftware/splitio-commons", "@spruceid/siwe-parser", "@sqlite.org/sqlite-wasm", "@sqltools/formatter", "@stablelib/base64", "@stablelib/binary", "@stablelib/constant-time", "@stablelib/ed25519", "@stablelib/hash", "@stablelib/hkdf", "@stablelib/int", "@stablelib/random", "@stablelib/sha512", "@stablelib/wipe", "@stacks/common", "@standard-community/standard-json", "@standard-schema/spec", "@standard-schema/utils", "@statoscope/helpers", "@statoscope/stats", "@statoscope/types", "@statoscope/webpack-model", "@statsig/client-core", "@statsig/js-client", "@statsig/react-bindings", "@statsig/statsig-node-core", "@statsig/statsig-node-core-linux-x64-gnu", "@stdlib/array-float32", "@stdlib/array-float64", "@stdlib/array-uint16", "@stdlib/array-uint32", "@stdlib/array-uint8", "@stdlib/assert-has-float32array-support", "@stdlib/assert-has-float64array-support", "@stdlib/assert-has-node-buffer-support", "@stdlib/assert-has-own-property", "@stdlib/assert-has-symbol-support", "@stdlib/assert-has-tostringtag-support", "@stdlib/assert-has-uint16array-support", "@stdlib/assert-has-uint32array-support", "@stdlib/assert-has-uint8array-support", "@stdlib/assert-is-array", "@stdlib/assert-is-big-endian", "@stdlib/assert-is-boolean", "@stdlib/assert-is-browser", "@stdlib/assert-is-buffer", "@stdlib/assert-is-float32array", "@stdlib/assert-is-float64array", "@stdlib/assert-is-function", "@stdlib/assert-is-little-endian", "@stdlib/assert-is-number", "@stdlib/assert-is-object", "@stdlib/assert-is-object-like", "@stdlib/assert-is-plain-object", "@stdlib/assert-is-regexp", "@stdlib/assert-is-regexp-string", "@stdlib/assert-is-string", "@stdlib/assert-is-uint16array", "@stdlib/assert-is-uint32array", "@stdlib/assert-is-uint8array", "@stdlib/assert-tools-array-function", "@stdlib/bench", "@stdlib/buffer-ctor", "@stdlib/buffer-from-string", "@stdlib/cli-ctor", "@stdlib/complex-float32", "@stdlib/complex-float64", "@stdlib/complex-reim", "@stdlib/complex-reimf", "@stdlib/constants-float64-eps", "@stdlib/constants-float64-exponent-bias", "@stdlib/constants-float64-high-word-abs-mask", "@stdlib/constants-float64-high-word-exponent-mask", "@stdlib/constants-float64-high-word-sign-mask", "@stdlib/constants-float64-max-base2-exponent", "@stdlib/constants-float64-max-base2-exponent-subnormal", "@stdlib/constants-float64-min-base2-exponent-subnormal", "@stdlib/constants-float64-ninf", "@stdlib/constants-float64-pinf", "@stdlib/constants-float64-smallest-normal", "@stdlib/constants-uint16-max", "@stdlib/constants-uint32-max", "@stdlib/constants-uint8-max", "@stdlib/error-tools-fmtprodmsg", "@stdlib/fs-exists", "@stdlib/fs-read-file", "@stdlib/fs-resolve-parent-path", "@stdlib/math-base-assert-is-infinite", "@stdlib/math-base-assert-is-nan", "@stdlib/math-base-napi-binary", "@stdlib/math-base-napi-unary", "@stdlib/math-base-special-abs", "@stdlib/math-base-special-copysign", "@stdlib/math-base-special-floor", "@stdlib/math-base-special-ldexp", "@stdlib/math-base-special-pow", "@stdlib/math-base-special-round", "@stdlib/number-ctor", "@stdlib/number-float64-base-exponent", "@stdlib/number-float64-base-from-words", "@stdlib/number-float64-base-get-high-word", "@stdlib/number-float64-base-normalize", "@stdlib/number-float64-base-to-float32", "@stdlib/number-float64-base-to-words", "@stdlib/os-byte-order", "@stdlib/os-float-word-order", "@stdlib/process-cwd", "@stdlib/process-exec-path", "@stdlib/process-read-stdin", "@stdlib/random-base-randu", "@stdlib/regexp-eol", "@stdlib/regexp-extended-length-path", "@stdlib/regexp-function-name", "@stdlib/regexp-regexp", "@stdlib/streams-node-stdin", "@stdlib/string-base-format-interpolate", "@stdlib/string-base-format-tokenize", "@stdlib/string-format", "@stdlib/string-lowercase", "@stdlib/string-replace", "@stdlib/types", "@stdlib/utils-constructor-name", "@stdlib/utils-convert-path", "@stdlib/utils-define-nonenumerable-read-only-property", "@stdlib/utils-define-property", "@stdlib/utils-escape-regexp-string", "@stdlib/utils-get-prototype-of", "@stdlib/utils-global", "@stdlib/utils-library-manifest", "@stdlib/utils-native-class", "@stdlib/utils-next-tick", "@stdlib/utils-noop", "@stdlib/utils-regexp-from-string", "@stdlib/utils-try-require", "@stdlib/utils-type-of", "@stellar/js-xdr", "@stellar/stellar-base", "@stellar/stellar-sdk", "@stencil/core", "@stencil/react-output-target", "@stencil/sass", "@stencil/utils", "@stitches/core", "@stitches/react", "@stomp/stompjs", "@stoplight/better-ajv-errors", "@stoplight/json", "@stoplight/json-ref-readers", "@stoplight/json-ref-resolver", "@stoplight/json-schema-sampler", "@stoplight/ordered-object-literal", "@stoplight/path", "@stoplight/spectral-cli", "@stoplight/spectral-core", "@stoplight/spectral-formats", "@stoplight/spectral-formatters", "@stoplight/spectral-functions", "@stoplight/spectral-parsers", "@stoplight/spectral-ref-resolver", "@stoplight/spectral-ruleset-bundler", "@stoplight/spectral-ruleset-migrator", "@stoplight/spectral-rulesets", "@stoplight/spectral-runtime", "@stoplight/types", "@stoplight/yaml", "@stoplight/yaml-ast-parser", "@stoprocent/noble", "@storybook/addon-a11y", "@storybook/addon-actions", "@storybook/addon-backgrounds", "@storybook/addon-centered", "@storybook/addon-console", "@storybook/addon-controls", "@storybook/addon-coverage", "@storybook/addon-designs", "@storybook/addon-docs", "@storybook/addon-essentials", "@storybook/addon-highlight", "@storybook/addon-info", "@storybook/addon-interactions", "@storybook/addon-jest", "@storybook/addon-knobs", "@storybook/addon-links", "@storybook/addon-mcp", "@storybook/addon-mdx-gfm", "@storybook/addon-measure", "@storybook/addon-notes", "@storybook/addon-onboarding", "@storybook/addon-ondevice-actions", "@storybook/addon-ondevice-controls", "@storybook/addon-options", "@storybook/addon-outline", "@storybook/addon-postcss", "@storybook/addon-storyshots", "@storybook/addon-storysource", "@storybook/addon-styling", "@storybook/addon-styling-webpack", "@storybook/addon-themes", "@storybook/addon-toolbars", "@storybook/addon-viewport", "@storybook/addon-vitest", "@storybook/addon-webpack5-compiler-babel", "@storybook/addon-webpack5-compiler-swc", "@storybook/addons", "@storybook/angular", "@storybook/api", "@storybook/blocks", "@storybook/builder-manager", "@storybook/builder-vite", "@storybook/builder-webpack4", "@storybook/builder-webpack5", "@storybook/channel-postmessage", "@storybook/channel-websocket", "@storybook/channels", "@storybook/cli", "@storybook/client-api", "@storybook/client-logger", "@storybook/codemod", "@storybook/components", "@storybook/core", "@storybook/core-client", "@storybook/core-common", "@storybook/core-events", "@storybook/core-server", "@storybook/core-webpack", "@storybook/csf", "@storybook/csf-plugin", "@storybook/csf-tools", "@storybook/docs-mdx", "@storybook/docs-tools", "@storybook/expect", "@storybook/global", "@storybook/html", "@storybook/icons", "@storybook/instrumenter", "@storybook/jest", "@storybook/manager", "@storybook/manager-api", "@storybook/manager-webpack4", "@storybook/manager-webpack5", "@storybook/mdx1-csf", "@storybook/mdx2-csf", "@storybook/nextjs", "@storybook/nextjs-vite", "@storybook/node-logger", "@storybook/postinstall", "@storybook/preset-create-react-app", "@storybook/preset-react-webpack", "@storybook/preset-scss", "@storybook/preset-typescript", "@storybook/preview", "@storybook/preview-api", "@storybook/preview-web", "@storybook/react", "@storybook/react-docgen-typescript-plugin", "@storybook/react-dom-shim", "@storybook/react-native", "@storybook/react-native-theming", "@storybook/react-native-ui", "@storybook/react-native-ui-common", "@storybook/react-vite", "@storybook/react-webpack5", "@storybook/router", "@storybook/semver", "@storybook/server", "@storybook/source-loader", "@storybook/store", "@storybook/storybook-deployer", "@storybook/telemetry", "@storybook/test", "@storybook/test-runner", "@storybook/testing-library", "@storybook/theming", "@storybook/types", "@storybook/ui", "@storybook/vue", "@storybook/vue3", "@storybook/vue3-vite", "@storybook/web-components", "@strapi/design-system", "@strapi/utils", "@stream-io/escape-string-regexp", "@streamdown/code", "@streamparser/json", "@stricli/core", "@stripe/connect-js", "@stripe/react-stripe-js", "@stripe/stripe-js", "@stripe/stripe-react-native", "@stryker-mutator/api", "@stryker-mutator/core", "@stryker-mutator/instrumenter", "@stryker-mutator/typescript-checker", "@stryker-mutator/util", "@styled-system/background", "@styled-system/border", "@styled-system/color", "@styled-system/core", "@styled-system/css", "@styled-system/flexbox", "@styled-system/grid", "@styled-system/layout", "@styled-system/position", "@styled-system/shadow", "@styled-system/space", "@styled-system/typography", "@styled-system/variant", "@stylelint/postcss-css-in-js", "@stylelint/postcss-markdown", "@stylexjs/babel-plugin", "@stylexjs/shared", "@stylexjs/stylex", "@stylistic/eslint-plugin", "@stylistic/eslint-plugin-js", "@stylistic/eslint-plugin-ts", "@stylistic/stylelint-plugin", "@supabase/auth-js", "@supabase/functions-js", "@supabase/node-fetch", "@supabase/postgrest-js", "@supabase/realtime-js", "@supabase/ssr", "@supabase/storage-js", "@supabase/supabase-js", "@supercharge/promise-pool", "@surma/rollup-plugin-off-main-thread", "@sveltejs/acorn-typescript", "@sveltejs/adapter-auto", "@sveltejs/adapter-node", "@sveltejs/adapter-static", "@sveltejs/kit", "@sveltejs/package", "@sveltejs/vite-plugin-svelte", "@sveltejs/vite-plugin-svelte-inspector", "@svgdotjs/svg.draggable.js", "@svgdotjs/svg.filter.js", "@svgdotjs/svg.js", "@svgdotjs/svg.resize.js", "@svgdotjs/svg.select.js", "@svgr/babel-plugin-add-jsx-attribute", "@svgr/babel-plugin-remove-jsx-attribute", "@svgr/babel-plugin-remove-jsx-empty-expression", "@svgr/babel-plugin-replace-jsx-attribute-value", "@svgr/babel-plugin-svg-dynamic-title", "@svgr/babel-plugin-svg-em-dimensions", "@svgr/babel-plugin-transform-react-native-svg", "@svgr/babel-plugin-transform-svg-component", "@svgr/babel-preset", "@svgr/cli", "@svgr/core", "@svgr/hast-util-to-babel-ast", "@svgr/plugin-jsx", "@svgr/plugin-prettier", "@svgr/plugin-svgo", "@svgr/rollup", "@svgr/webpack", "@svta/cml-cmcd", "@svta/cml-dash", "@swagger-api/apidom-ast", "@swagger-api/apidom-core", "@swagger-api/apidom-error", "@swagger-api/apidom-json-pointer", "@swagger-api/apidom-ns-api-design-systems", "@swagger-api/apidom-ns-arazzo-1", "@swagger-api/apidom-ns-asyncapi-2", "@swagger-api/apidom-ns-asyncapi-3", "@swagger-api/apidom-ns-json-schema-2019-09", "@swagger-api/apidom-ns-json-schema-2020-12", "@swagger-api/apidom-ns-json-schema-draft-4", "@swagger-api/apidom-ns-json-schema-draft-6", "@swagger-api/apidom-ns-json-schema-draft-7", "@swagger-api/apidom-ns-openapi-2", "@swagger-api/apidom-ns-openapi-3-0", "@swagger-api/apidom-ns-openapi-3-1", "@swagger-api/apidom-parser-adapter-api-design-systems-json", "@swagger-api/apidom-parser-adapter-api-design-systems-yaml", "@swagger-api/apidom-parser-adapter-arazzo-json-1", "@swagger-api/apidom-parser-adapter-arazzo-yaml-1", "@swagger-api/apidom-parser-adapter-asyncapi-json-2", "@swagger-api/apidom-parser-adapter-asyncapi-json-3", "@swagger-api/apidom-parser-adapter-asyncapi-yaml-2", "@swagger-api/apidom-parser-adapter-json", "@swagger-api/apidom-parser-adapter-openapi-json-2", "@swagger-api/apidom-parser-adapter-openapi-json-3-0", "@swagger-api/apidom-parser-adapter-openapi-json-3-1", "@swagger-api/apidom-parser-adapter-openapi-yaml-2", "@swagger-api/apidom-parser-adapter-openapi-yaml-3-0", "@swagger-api/apidom-parser-adapter-openapi-yaml-3-1", "@swagger-api/apidom-parser-adapter-yaml-1-2", "@swagger-api/apidom-reference", "@swaggerexpert/cookie", "@swaggerexpert/json-pointer", "@swc-node/core", "@swc-node/register", "@swc-node/sourcemap-support", "@swc/cli", "@swc/core", "@swc/core-darwin-arm64", "@swc/core-darwin-x64", "@swc/core-linux-arm-gnueabihf", "@swc/core-linux-arm64-gnu", "@swc/core-linux-arm64-musl", "@swc/core-linux-s390x-gnu", "@swc/core-linux-x64-gnu", "@swc/core-linux-x64-musl", "@swc/core-win32-arm64-msvc", "@swc/core-win32-ia32-msvc", "@swc/core-win32-x64-msvc", "@swc/counter", "@swc/helpers", "@swc/html", "@swc/jest", "@swc/plugin-emotion", "@swc/plugin-styled-components", "@swc/types", "@swc/wasm", "@syncfusion/ej2-base", "@syncfusion/ej2-buttons", "@syncfusion/ej2-data", "@syncfusion/ej2-icons", "@syncfusion/ej2-navigations", "@syncfusion/ej2-popups", "@syncfusion/ej2-splitbuttons", "@szmarczak/http-timer", "@t3-oss/env-core", "@t3-oss/env-nextjs", "@tabler/icons", "@tabler/icons-react", "@tailwindcss/aspect-ratio", "@tailwindcss/cli", "@tailwindcss/container-queries", "@tailwindcss/forms", "@tailwindcss/line-clamp", "@tailwindcss/node", "@tailwindcss/oxide", "@tailwindcss/oxide-android-arm64", "@tailwindcss/oxide-darwin-arm64", "@tailwindcss/oxide-darwin-x64", "@tailwindcss/oxide-freebsd-x64", "@tailwindcss/oxide-linux-arm-gnueabihf", "@tailwindcss/oxide-linux-arm64-gnu", "@tailwindcss/oxide-linux-arm64-musl", "@tailwindcss/oxide-linux-x64-gnu", "@tailwindcss/oxide-linux-x64-musl", "@tailwindcss/oxide-wasm32-wasi", "@tailwindcss/oxide-win32-arm64-msvc", "@tailwindcss/oxide-win32-x64-msvc", "@tailwindcss/postcss", "@tailwindcss/postcss7-compat", "@tailwindcss/typography", "@tailwindcss/vite", "@tamagui/constants", "@tamagui/timer", "@tamagui/types", "@tamagui/use-force-update", "@tamagui/web", "@tanstack/db", "@tanstack/db-ivm", "@tanstack/devtools", "@tanstack/devtools-client", "@tanstack/devtools-event-bus", "@tanstack/devtools-event-client", "@tanstack/devtools-ui", "@tanstack/devtools-vite", "@tanstack/eslint-plugin-query", "@tanstack/eslint-plugin-router", "@tanstack/form-core", "@tanstack/history", "@tanstack/hotkeys", "@tanstack/match-sorter-utils", "@tanstack/pacer", "@tanstack/pacer-lite", "@tanstack/query-async-storage-persister", "@tanstack/query-core", "@tanstack/query-devtools", "@tanstack/query-persist-client-core", "@tanstack/query-sync-storage-persister", "@tanstack/react-db", "@tanstack/react-devtools", "@tanstack/react-form", "@tanstack/react-hotkeys", "@tanstack/react-pacer", "@tanstack/react-query", "@tanstack/react-query-devtools", "@tanstack/react-query-persist-client", "@tanstack/react-router-devtools", "@tanstack/react-router-ssr-query", "@tanstack/react-start", "@tanstack/react-start-client", "@tanstack/react-start-rsc", "@tanstack/react-start-server", "@tanstack/react-store", "@tanstack/react-table", "@tanstack/react-virtual", "@tanstack/router-cli", "@tanstack/router-core", "@tanstack/router-devtools-core", "@tanstack/router-generator", "@tanstack/router-plugin", "@tanstack/router-ssr-query-core", "@tanstack/router-utils", "@tanstack/start-client-core", "@tanstack/start-fn-stubs", "@tanstack/start-plugin-core", "@tanstack/start-server-core", "@tanstack/start-storage-context", "@tanstack/store", "@tanstack/table-core", "@tanstack/virtual-core", "@tanstack/virtual-file-routes", "@tanstack/vue-query", "@tanstack/vue-table", "@tanstack/vue-virtual", "@tanstack/zod-adapter", "@tarojs/components", "@tarojs/taro", "@tauri-apps/api", "@tauri-apps/cli", "@tauri-apps/plugin-opener", "@tauri-apps/plugin-shell", "@techteamer/ocsp", "@tediousjs/connection-string", "@telegraph/layout", "@temporalio/activity", "@temporalio/client", "@temporalio/common", "@temporalio/core-bridge", "@temporalio/nexus", "@temporalio/proto", "@temporalio/testing", "@temporalio/worker", "@temporalio/workflow", "@tencent-connect/qqbot-connector", "@tensorflow/tfjs", "@tensorflow/tfjs-backend-cpu", "@tensorflow/tfjs-backend-webgl", "@tensorflow/tfjs-converter", "@tensorflow/tfjs-core", "@tensorflow/tfjs-data", "@tensorflow/tfjs-layers", "@teppeis/multimaps", "@testcontainers/localstack", "@testcontainers/postgresql", "@testcontainers/redis", "@testcontainers/toxiproxy", "@testim/chrome-version", "@testing-library/cypress", "@testing-library/dom", "@testing-library/jest-dom", "@testing-library/jest-native", "@testing-library/react", "@testing-library/react-hooks", "@testing-library/react-native", "@testing-library/svelte", "@testing-library/user-event", "@testing-library/vue", "@textlint/ast-node-types", "@textlint/linter-formatter", "@textlint/markdown-to-ast", "@textlint/module-interop", "@textlint/resolver", "@textlint/types", "@thednp/event-listener", "@thednp/position-observer", "@thednp/shorty", "@theguild/federation-composition", "@thi.ng/api", "@thi.ng/bitstream", "@thi.ng/checks", "@thi.ng/compare", "@thi.ng/equiv", "@thi.ng/errors", "@thi.ng/hex", "@tinyhttp/app", "@tinyhttp/content-disposition", "@tinyhttp/etag", "@tinyhttp/proxy-addr", "@tinyhttp/router", "@tinymce/tinymce-react", "@tinymce/tinymce-vue", "@tippyjs/react", "@tiptap/core", "@tiptap/extension-blockquote", "@tiptap/extension-bold", "@tiptap/extension-bubble-menu", "@tiptap/extension-bullet-list", "@tiptap/extension-character-count", "@tiptap/extension-code", "@tiptap/extension-code-block", "@tiptap/extension-code-block-lowlight", "@tiptap/extension-collaboration", "@tiptap/extension-collaboration-caret", "@tiptap/extension-color", "@tiptap/extension-document", "@tiptap/extension-drag-handle", "@tiptap/extension-drag-handle-react", "@tiptap/extension-dropcursor", "@tiptap/extension-file-handler", "@tiptap/extension-floating-menu", "@tiptap/extension-font-family", "@tiptap/extension-gapcursor", "@tiptap/extension-hard-break", "@tiptap/extension-heading", "@tiptap/extension-highlight", "@tiptap/extension-history", "@tiptap/extension-horizontal-rule", "@tiptap/extension-image", "@tiptap/extension-italic", "@tiptap/extension-link", "@tiptap/extension-list", "@tiptap/extension-list-item", "@tiptap/extension-list-keymap", "@tiptap/extension-mention", "@tiptap/extension-ordered-list", "@tiptap/extension-paragraph", "@tiptap/extension-placeholder", "@tiptap/extension-strike", "@tiptap/extension-subscript", "@tiptap/extension-superscript", "@tiptap/extension-table", "@tiptap/extension-table-cell", "@tiptap/extension-table-header", "@tiptap/extension-table-row", "@tiptap/extension-task-item", "@tiptap/extension-task-list", "@tiptap/extension-text", "@tiptap/extension-text-align", "@tiptap/extension-text-style", "@tiptap/extension-typography", "@tiptap/extension-underline", "@tiptap/extension-youtube", "@tiptap/extensions", "@tiptap/html", "@tiptap/markdown", "@tiptap/pm", "@tiptap/react", "@tiptap/starter-kit", "@tiptap/suggestion", "@tiptap/vue-3", "@tloncorp/tlon-skill-linux-x64", "@tmcp/adapter-valibot", "@tmcp/transport-http", "@tokenizer/inflate", "@tokenizer/token", "@toon-format/toon", "@tootallnate/once", "@tootallnate/quickjs-emscripten", "@toruslabs/constants", "@toruslabs/eccrypto", "@total-typescript/ts-reset", "@tracetail/js", "@tracetail/react", "@translated/lara", "@transloadit/prettier-bytes", "@trapezedev/gradle-parse", "@trapezedev/project", "@tree-sitter-grammars/tree-sitter-yaml", "@tremor/react", "@trezor/connect-web", "@trezor/env-utils", "@trezor/utils", "@trigger.dev/core", "@trivago/prettier-plugin-sort-imports", "@trpc/client", "@trpc/next", "@trpc/react-query", "@trpc/server", "@trpc/tanstack-react-query", "@truffle/hdwallet-provider", "@trysound/sax", "@ts-common/iterator", "@ts-graphviz/adapter", "@ts-graphviz/ast", "@ts-graphviz/common", "@ts-graphviz/core", "@ts-morph/bootstrap", "@ts-morph/common", "@ts-rest/core", "@tsconfig/bun", "@tsconfig/node10", "@tsconfig/node12", "@tsconfig/node14", "@tsconfig/node16", "@tsconfig/node18", "@tsconfig/node20", "@tsconfig/node22", "@tsconfig/node24", "@tsconfig/react-native", "@tsconfig/recommended", "@tsconfig/strictest", "@tsconfig/svelte", "@tsd/typescript", "@tsdown/css", "@tsoa/cli", "@tsoa/runtime", "@tsparticles/engine", "@tsparticles/plugin-rgb-color", "@tsparticles/shape-image", "@tsparticles/shape-star", "@tsparticles/updater-rotate", "@tsparticles/vue2", "@tufjs/canonical-json", "@tufjs/models", "@turbo/darwin-64", "@turbo/darwin-arm64", "@turbo/gen", "@turbo/linux-64", "@turbo/linux-arm64", "@turbo/windows-64", "@turbo/windows-arm64", "@turbo/workspaces", "@turbopuffer/turbopuffer", "@turf/along", "@turf/angle", "@turf/area", "@turf/bbox", "@turf/bbox-clip", "@turf/bbox-polygon", "@turf/bearing", "@turf/bezier-spline", "@turf/boolean-clockwise", "@turf/boolean-concave", "@turf/boolean-contains", "@turf/boolean-crosses", "@turf/boolean-disjoint", "@turf/boolean-equal", "@turf/boolean-intersects", "@turf/boolean-overlap", "@turf/boolean-parallel", "@turf/boolean-point-in-polygon", "@turf/boolean-point-on-line", "@turf/boolean-touches", "@turf/boolean-valid", "@turf/boolean-within", "@turf/buffer", "@turf/center", "@turf/center-mean", "@turf/center-median", "@turf/center-of-mass", "@turf/centroid", "@turf/circle", "@turf/clean-coords", "@turf/clone", "@turf/clusters", "@turf/clusters-dbscan", "@turf/clusters-kmeans", "@turf/collect", "@turf/combine", "@turf/concave", "@turf/convex", "@turf/destination", "@turf/difference", "@turf/dissolve", "@turf/distance", "@turf/distance-weight", "@turf/ellipse", "@turf/envelope", "@turf/explode", "@turf/flatten", "@turf/flip", "@turf/geojson-rbush", "@turf/great-circle", "@turf/helpers", "@turf/hex-grid", "@turf/interpolate", "@turf/intersect", "@turf/invariant", "@turf/isobands", "@turf/isolines", "@turf/jsts", "@turf/kinks", "@turf/length", "@turf/line-arc", "@turf/line-chunk", "@turf/line-intersect", "@turf/line-offset", "@turf/line-overlap", "@turf/line-segment", "@turf/line-slice", "@turf/line-slice-along", "@turf/line-split", "@turf/line-to-polygon", "@turf/mask", "@turf/meta", "@turf/midpoint", "@turf/moran-index", "@turf/nearest-neighbor-analysis", "@turf/nearest-point", "@turf/nearest-point-on-line", "@turf/nearest-point-to-line", "@turf/planepoint", "@turf/point-grid", "@turf/point-on-feature", "@turf/point-to-line-distance", "@turf/point-to-polygon-distance", "@turf/points-within-polygon", "@turf/polygon-smooth", "@turf/polygon-tangents", "@turf/polygon-to-line", "@turf/polygonize", "@turf/projection", "@turf/quadrat-analysis", "@turf/random", "@turf/rectangle-grid", "@turf/rewind", "@turf/rhumb-bearing", "@turf/rhumb-destination", "@turf/rhumb-distance", "@turf/sample", "@turf/sector", "@turf/shortest-path", "@turf/simplify", "@turf/square", "@turf/square-grid", "@turf/standard-deviational-ellipse", "@turf/tag", "@turf/tesselate", "@turf/tin", "@turf/transform-rotate", "@turf/transform-scale", "@turf/transform-translate", "@turf/triangle-grid", "@turf/truncate", "@turf/turf", "@turf/union", "@turf/unkink-polygon", "@turf/voronoi", "@tweenjs/tween.js", "@twilio/declarative-type-validator", "@twilio/voice-errors", "@twurple/auth", "@twurple/common", "@tybys/wasm-util", "@typechain/ethers-v5", "@typechain/hardhat", "@typeform/embed", "@typeform/embed-react", "@types/accept-language-parser", "@types/accepts", "@types/acorn", "@types/adm-zip", "@types/amplitude-js", "@types/amqplib", "@types/analytics-node", "@types/angular", "@types/animejs", "@types/anymatch", "@types/apollo-upload-client", "@types/app-root-path", "@types/applepayjs", "@types/archiver", "@types/argparse", "@types/aria-query", "@types/asn1", "@types/assert", "@types/async", "@types/async-lock", "@types/async-retry", "@types/auth0", "@types/autocannon", "@types/autosuggest-highlight", "@types/await-timeout", "@types/aws-lambda", "@types/aws-sdk", "@types/aws4", "@types/axios", "@types/babel-types", "@types/babel__code-frame", "@types/babel__core", "@types/babel__generator", "@types/babel__helper-plugin-utils", "@types/babel__template", "@types/babel__traverse", "@types/babylon", "@types/backbone", "@types/base-64", "@types/base-x", "@types/base16", "@types/base64-js", "@types/base64-stream", "@types/base64-url", "@types/basic-auth", "@types/bcrypt", "@types/bcryptjs", "@types/benchmark", "@types/better-sqlite3", "@types/big.js", "@types/bluebird", "@types/bn.js", "@types/body-parser", "@types/body-scroll-lock", "@types/bonjour", "@types/bootstrap", "@types/braces", "@types/braintree-web", "@types/bs58", "@types/bson", "@types/btoa-lite", "@types/buffer-from", "@types/bull", "@types/bun", "@types/bunyan", "@types/busboy", "@types/bytes", "@types/cache-manager", "@types/cacheable-request", "@types/canvas-confetti", "@types/caseless", "@types/chai", "@types/chai-as-promised", "@types/chai-subset", "@types/chalk", "@types/chalk-animation", "@types/chance", "@types/chart.js", "@types/cheerio", "@types/chokidar", "@types/chroma-js", "@types/chrome", "@types/ci-info", "@types/classnames", "@types/clean-css", "@types/clear", "@types/cli-progress", "@types/cli-table", "@types/clone", "@types/cls-hooked", "@types/co-body", "@types/codemirror", "@types/color", "@types/color-convert", "@types/color-name", "@types/colors", "@types/command-exists", "@types/command-line-args", "@types/command-line-usage", "@types/commander", "@types/common-tags", "@types/component-emitter", "@types/compression", "@types/concat-stream", "@types/config", "@types/configstore", "@types/connect", "@types/connect-history-api-fallback", "@types/connect-pg-simple", "@types/connect-redis", "@types/content-disposition", "@types/content-type", "@types/continuation-local-storage", "@types/conventional-commits-parser", "@types/convert-source-map", "@types/convict", "@types/cookie", "@types/cookie-parser", "@types/cookie-session", "@types/cookiejar", "@types/cookies", "@types/cordova", "@types/core-js", "@types/cors", "@types/cron", "@types/cross-spawn", "@types/crypto-js", "@types/css-font-loading-module", "@types/css-mediaquery", "@types/css-tree", "@types/cucumber", "@types/cypress", "@types/d3", "@types/d3-array", "@types/d3-axis", "@types/d3-brush", "@types/d3-chord", "@types/d3-collection", "@types/d3-color", "@types/d3-contour", "@types/d3-delaunay", "@types/d3-dispatch", "@types/d3-drag", "@types/d3-dsv", "@types/d3-ease", "@types/d3-fetch", "@types/d3-force", "@types/d3-format", "@types/d3-geo", "@types/d3-graphviz", "@types/d3-hierarchy", "@types/d3-interpolate", "@types/d3-path", "@types/d3-polygon", "@types/d3-quadtree", "@types/d3-random", "@types/d3-sankey", "@types/d3-scale", "@types/d3-scale-chromatic", "@types/d3-selection", "@types/d3-shape", "@types/d3-time", "@types/d3-time-format", "@types/d3-timer", "@types/d3-transition", "@types/d3-voronoi", "@types/d3-zoom", "@types/dagre", "@types/datadog-metrics", "@types/date-arithmetic", "@types/date-fns", "@types/dateformat", "@types/debounce", "@types/debounce-promise", "@types/debug", "@types/decamelize", "@types/dedent", "@types/deep-diff", "@types/deep-eql", "@types/deep-equal", "@types/detect-port", "@types/diff", "@types/diff-match-patch", "@types/dlv", "@types/dns-packet", "@types/docker-modem", "@types/dockerode", "@types/doctrine", "@types/dogapi", "@types/dom-mediacapture-record", "@types/dom-mediacapture-transform", "@types/dom-speech-recognition", "@types/dom-webcodecs", "@types/dompurify", "@types/dotenv", "@types/dotenv-flow", "@types/draco3d", "@types/draft-js", "@types/duplexify", "@types/earcut", "@types/echarts", "@types/ejs", "@types/elliptic", "@types/emoji-mart", "@types/emscripten", "@types/enhanced-resolve", "@types/enzyme", "@types/enzyme-adapter-react-16", "@types/es-aggregate-error", "@types/es6-promise", "@types/es6-shim", "@types/escape-html", "@types/escodegen", "@types/eslint", "@types/eslint-config-prettier", "@types/eslint-plugin-jsx-a11y", "@types/eslint-plugin-prettier", "@types/eslint-scope", "@types/eslint-visitor-keys", "@types/eslint__js", "@types/esquery", "@types/estraverse", "@types/estree", "@types/estree-jsx", "@types/etag", "@types/event-emitter", "@types/event-source-polyfill", "@types/events", "@types/eventsource", "@types/execa", "@types/expect", "@types/express", "@types/express-http-proxy", "@types/express-jwt", "@types/express-rate-limit", "@types/express-serve-static-core", "@types/express-session", "@types/express-unless", "@types/extract-files", "@types/faker", "@types/fancy-log", "@types/fast-levenshtein", "@types/fetch-mock", "@types/figlet", "@types/file-saver", "@types/filesystem", "@types/filewriter", "@types/finalhandler", "@types/find-cache-dir", "@types/find-root", "@types/fined", "@types/flat", "@types/flexsearch", "@types/fluent-ffmpeg", "@types/follow-redirects", "@types/fontkit", "@types/form-data", "@types/format-util", "@types/formidable", "@types/fs-capacitor", "@types/fs-extra", "@types/gapi", "@types/gapi.auth2", "@types/gapi.client", "@types/gensync", "@types/geoip-lite", "@types/geojson", "@types/geojson-vt", "@types/get-port", "@types/git-url-parse", "@types/glob", "@types/glob-stream", "@types/glob-to-regexp", "@types/global-agent", "@types/google-libphonenumber", "@types/google-one-tap", "@types/google-protobuf", "@types/google.accounts", "@types/google.analytics", "@types/google.maps", "@types/google.picker", "@types/google__maps", "@types/googlemaps", "@types/googlepay", "@types/got", "@types/graceful-fs", "@types/gradient-parser", "@types/gradient-string", "@types/graphql", "@types/graphql-upload", "@types/grecaptcha", "@types/gtag.js", "@types/gulp", "@types/hammerjs", "@types/handlebars", "@types/hapi__catbox", "@types/hapi__hapi", "@types/hapi__joi", "@types/hapi__mimos", "@types/hapi__shot", "@types/har-format", "@types/hast", "@types/he", "@types/heic-convert", "@types/helmet", "@types/highlight.js", "@types/history", "@types/hogan.js", "@types/hoist-non-react-statics", "@types/howler", "@types/html-minifier", "@types/html-minifier-terser", "@types/html-to-text", "@types/html-webpack-plugin", "@types/http-assert", "@types/http-cache-semantics", "@types/http-errors", "@types/http-proxy", "@types/http-proxy-middleware", "@types/humanize-duration", "@types/humps", "@types/hyper-function-component", "@types/iltorb", "@types/imagemin", "@types/imagemin-gifsicle", "@types/imagemin-mozjpeg", "@types/imagemin-optipng", "@types/imagemin-svgo", "@types/imap", "@types/imap-simple", "@types/indefinite", "@types/ini", "@types/inquirer", "@types/intercom-web", "@types/interpret", "@types/invariant", "@types/ioredis", "@types/ioredis-mock", "@types/ip", "@types/is-buffer", "@types/is-ci", "@types/is-empty", "@types/is-function", "@types/is-glob", "@types/is-hotkey", "@types/is-stream", "@types/is-url", "@types/isomorphic-fetch", "@types/istanbul-lib-coverage", "@types/istanbul-lib-report", "@types/istanbul-reports", "@types/jasmine", "@types/jasminewd2", "@types/jest", "@types/jest-axe", "@types/jest-environment-puppeteer", "@types/jest-image-snapshot", "@types/jest-when", "@types/joi", "@types/jquery", "@types/jqueryui", "@types/js-beautify", "@types/js-cookie", "@types/js-levenshtein", "@types/js-yaml", "@types/jscodeshift", "@types/jsdom", "@types/jsesc", "@types/jsforce", "@types/jsftp", "@types/json-bigint", "@types/json-diff", "@types/json-logic-js", "@types/json-patch", "@types/json-pointer", "@types/json-schema", "@types/json-stable-stringify", "@types/json-stringify-safe", "@types/json2csv", "@types/json5", "@types/jsonfile", "@types/jsonpath", "@types/jsonwebtoken", "@types/jspdf", "@types/jsrsasign", "@types/jszip", "@types/jump.js", "@types/junit-report-builder", "@types/jwk-to-pem", "@types/jws", "@types/jwt-decode", "@types/k6", "@types/karma", "@types/katex", "@types/kdbush", "@types/keygrip", "@types/keyv", "@types/klaw", "@types/koa", "@types/koa-bodyparser", "@types/koa-compose", "@types/koa-router", "@types/koa-send", "@types/koa-static", "@types/koa__cors", "@types/koa__router", "@types/leaflet", "@types/leaflet.markercluster", "@types/less", "@types/libsodium-wrappers", "@types/liftoff", "@types/linkify-it", "@types/listr", "@types/loadable__component", "@types/loader-runner", "@types/loader-utils", "@types/lockfile", "@types/lodash", "@types/lodash-es", "@types/lodash.camelcase", "@types/lodash.chunk", "@types/lodash.clonedeep", "@types/lodash.debounce", "@types/lodash.escaperegexp", "@types/lodash.get", "@types/lodash.groupby", "@types/lodash.isequal", "@types/lodash.kebabcase", "@types/lodash.memoize", "@types/lodash.merge", "@types/lodash.mergewith", "@types/lodash.omit", "@types/lodash.once", "@types/lodash.set", "@types/lodash.snakecase", "@types/lodash.startcase", "@types/lodash.throttle", "@types/lodash.toupper", "@types/lodash.upperfirst", "@types/long", "@types/lorem-ipsum", "@types/lru-cache", "@types/luxon", "@types/lz-string", "@types/madge", "@types/mailparser", "@types/mapbox-gl", "@types/mapbox__mapbox-gl-draw", "@types/mapbox__point-geometry", "@types/mapbox__vector-tile", "@types/markdown-escape", "@types/markdown-it", "@types/marked", "@types/matter-js", "@types/md5", "@types/mdast", "@types/mdurl", "@types/mdx", "@types/memcached", "@types/memoizee", "@types/method-override", "@types/methods", "@types/micromatch", "@types/mime", "@types/mime-db", "@types/mime-types", "@types/mimetext", "@types/mini-css-extract-plugin", "@types/minimatch", "@types/minimist", "@types/mixpanel-browser", "@types/mjml", "@types/mjml-core", "@types/mkdirp", "@types/mocha", "@types/mochawesome", "@types/mock-fs", "@types/mockjs", "@types/moment", "@types/moment-duration-format", "@types/moment-timezone", "@types/mongodb", "@types/mongoose", "@types/moo", "@types/morgan", "@types/mousetrap", "@types/ms", "@types/mssql", "@types/multer", "@types/murmurhash", "@types/mustache", "@types/mute-stream", "@types/mv", "@types/mysql", "@types/mz", "@types/nanoid", "@types/ncp", "@types/ndarray", "@types/ndjson", "@types/negotiator", "@types/newrelic", "@types/nlcst", "@types/nock", "@types/node", "@types/node-cron", "@types/node-fetch", "@types/node-forge", "@types/node-int64", "@types/node-jose", "@types/node-sass", "@types/node-schedule", "@types/nodemailer", "@types/nodemon", "@types/normalize-package-data", "@types/normalize-path", "@types/npm-package-arg", "@types/npmlog", "@types/nprogress", "@types/number-to-words", "@types/numeral", "@types/nunjucks", "@types/oauth", "@types/object-hash", "@types/object-inspect", "@types/object-path", "@types/office-js", "@types/offscreencanvas", "@types/oidc-provider", "@types/on-finished", "@types/on-headers", "@types/opentype.js", "@types/opossum", "@types/ora", "@types/oracledb", "@types/pad-left", "@types/pako", "@types/papaparse", "@types/parse-json", "@types/parse-link-header", "@types/parse-package-name", "@types/parse-path", "@types/parse5", "@types/passport", "@types/passport-facebook", "@types/passport-google-oauth20", "@types/passport-http-bearer", "@types/passport-jwt", "@types/passport-local", "@types/passport-oauth2", "@types/passport-strategy", "@types/path-browserify", "@types/paypal-checkout-components", "@types/pbf", "@types/pbkdf2", "@types/pdf-parse", "@types/pdfkit", "@types/pdfmake", "@types/pegjs", "@types/pg", "@types/pg-cursor", "@types/pg-pool", "@types/phoenix", "@types/picomatch", "@types/pidusage", "@types/pino", "@types/pino-pretty", "@types/pino-std-serializers", "@types/pixelmatch", "@types/plist", "@types/plotly.js", "@types/pluralize", "@types/pngjs", "@types/polylabel", "@types/postcss-modules-local-by-default", "@types/postcss-modules-scope", "@types/power-assert", "@types/prettier", "@types/pretty-hrtime", "@types/prismjs", "@types/progress", "@types/promise-retry", "@types/promise.allsettled", "@types/prompts", "@types/prop-types", "@types/proper-lockfile", "@types/protocol-buffers-schema", "@types/proxyquire", "@types/ps-tree", "@types/psl", "@types/pug", "@types/pumpify", "@types/punycode", "@types/puppeteer", "@types/q", "@types/qrcode", "@types/qs", "@types/query-string", "@types/quill", "@types/qunit", "@types/raf", "@types/ramda", "@types/randomstring", "@types/range-parser", "@types/rbush", "@types/reach__router", "@types/react", "@types/react-avatar-editor", "@types/react-beautiful-dnd", "@types/react-big-calendar", "@types/react-bootstrap", "@types/react-collapse", "@types/react-color", "@types/react-copy-to-clipboard", "@types/react-csv", "@types/react-date-range", "@types/react-datepicker", "@types/react-dom", "@types/react-dropzone", "@types/react-google-recaptcha", "@types/react-grid-layout", "@types/react-gtm-module", "@types/react-helmet", "@types/react-highlight-words", "@types/react-infinite-scroller", "@types/react-input-mask", "@types/react-is", "@types/react-linkify", "@types/react-loadable", "@types/react-lottie", "@types/react-measure", "@types/react-mentions", "@types/react-modal", "@types/react-motion", "@types/react-native", "@types/react-native-vector-icons", "@types/react-outside-click-handler", "@types/react-pdf", "@types/react-plotly.js", "@types/react-reconciler", "@types/react-redux", "@types/react-relay", "@types/react-resizable", "@types/react-responsive", "@types/react-router", "@types/react-router-config", "@types/react-router-dom", "@types/react-scroll", "@types/react-select", "@types/react-signature-canvas", "@types/react-simple-maps", "@types/react-slick", "@types/react-syntax-highlighter", "@types/react-table", "@types/react-test-renderer", "@types/react-textarea-autosize", "@types/react-transition-group", "@types/react-virtualized", "@types/react-virtualized-auto-sizer", "@types/react-window", "@types/react-window-infinite-loader", "@types/reactcss", "@types/readable-stream", "@types/readdir-glob", "@types/readline-sync", "@types/recharts", "@types/recursive-readdir", "@types/redis", "@types/redlock", "@types/redux", "@types/redux-logger", "@types/redux-mock-store", "@types/reflect-metadata", "@types/regenerator-runtime", "@types/relateurl", "@types/relay-runtime", "@types/remove-markdown", "@types/request", "@types/request-ip", "@types/request-promise", "@types/request-promise-native", "@types/resize-observer-browser", "@types/resolve", "@types/responselike", "@types/retry", "@types/rimraf", "@types/rollup-plugin-peer-deps-external", "@types/rosie", "@types/rsocket-core", "@types/rsocket-flowable", "@types/rsocket-types", "@types/rsocket-websocket-client", "@types/rtl-detect", "@types/rtlcss", "@types/sanitize-html", "@types/sarif", "@types/sass", "@types/sax", "@types/scheduler", "@types/secp256k1", "@types/seedrandom", "@types/segment-analytics", "@types/selenium-webdriver", "@types/semver", "@types/send", "@types/sequelize", "@types/serve-favicon", "@types/serve-handler", "@types/serve-index", "@types/serve-static", "@types/set-cookie-parser", "@types/sha.js", "@types/shallow-equals", "@types/shallowequal", "@types/sharp", "@types/shell-quote", "@types/shelljs", "@types/shimmer", "@types/shortid", "@types/should", "@types/showdown", "@types/signature_pad", "@types/simple-oauth2", "@types/sinon", "@types/sinon-chai", "@types/sinonjs__fake-timers", "@types/sizzle", "@types/slice-ansi", "@types/slug", "@types/smoothscroll-polyfill", "@types/snowflake-sdk", "@types/socket.io", "@types/socket.io-client", "@types/sockjs", "@types/sortablejs", "@types/source-list-map", "@types/source-map", "@types/source-map-support", "@types/spark-md5", "@types/speakeasy", "@types/speakingurl", "@types/split2", "@types/sprintf-js", "@types/sqlite3", "@types/sqlstring", "@types/ssh2", "@types/ssh2-sftp-client", "@types/ssh2-streams", "@types/sshpk", "@types/ssri", "@types/stack-trace", "@types/stack-utils", "@types/stats.js", "@types/statuses", "@types/store", "@types/storybook__addon-info", "@types/storybook__react", "@types/stream-buffers", "@types/stream-chain", "@types/stream-json", "@types/string-hash", "@types/string-similarity", "@types/strip-bom", "@types/strip-json-comments", "@types/stripe", "@types/stripe-v3", "@types/styled-components", "@types/styled-jsx", "@types/styled-system", "@types/stylis", "@types/stylus", "@types/superagent", "@types/supercluster", "@types/supertest", "@types/supports-color", "@types/svg-arc-to-cubic-bezier", "@types/svgo", "@types/swagger-jsdoc", "@types/swagger-schema-official", "@types/swagger-ui-dist", "@types/swagger-ui-express", "@types/swagger-ui-react", "@types/symlink-or-copy", "@types/systemjs", "@types/tap", "@types/tapable", "@types/tape", "@types/tar", "@types/tar-fs", "@types/tar-stream", "@types/tedious", "@types/teen_process", "@types/temp", "@types/tern", "@types/testing-library__dom", "@types/testing-library__jest-dom", "@types/testing-library__react", "@types/text-table", "@types/textarea-caret", "@types/three", "@types/thrift", "@types/throttle-debounce", "@types/through", "@types/through2", "@types/tinycolor2", "@types/tmp", "@types/topojson-client", "@types/topojson-specification", "@types/tough-cookie", "@types/treeify", "@types/triple-beam", "@types/trusted-types", "@types/tsscmp", "@types/tunnel", "@types/turndown", "@types/type-is", "@types/typescript", "@types/ua-parser-js", "@types/uglify-js", "@types/underscore", "@types/undertaker", "@types/undertaker-registry", "@types/ungap__structured-clone", "@types/unist", "@types/unzipper", "@types/update-notifier", "@types/urijs", "@types/url-join", "@types/url-parse", "@types/use-sync-external-store", "@types/uuid", "@types/validate-npm-package-name", "@types/validator", "@types/verror", "@types/vfile", "@types/vfile-message", "@types/vimeo__player", "@types/vinyl", "@types/vinyl-fs", "@types/vscode", "@types/w3c-web-usb", "@types/wait-on", "@types/warning", "@types/web", "@types/web-bluetooth", "@types/web-push", "@types/web3", "@types/webextension-polyfill", "@types/webfontloader", "@types/webgl-ext", "@types/webgl2", "@types/webidl-conversions", "@types/webpack", "@types/webpack-bundle-analyzer", "@types/webpack-dev-server", "@types/webpack-env", "@types/webpack-merge", "@types/webpack-sources", "@types/webrtc", "@types/webscreens-window-placement", "@types/websocket", "@types/webxr", "@types/whatwg-mimetype", "@types/whatwg-url", "@types/which", "@types/wicg-file-system-access", "@types/winston", "@types/wrap-ansi", "@types/ws", "@types/xlsx", "@types/xml-encryption", "@types/xml2js", "@types/xmldom", "@types/yaml", "@types/yargs", "@types/yargs-parser", "@types/yauzl", "@types/yazl", "@types/yeoman-generator", "@types/yoga-layout", "@types/youtube", "@types/yup", "@types/zen-observable", "@types/zxcvbn", "@typescript-eslint/eslint-plugin", "@typescript-eslint/eslint-plugin-tslint", "@typescript-eslint/experimental-utils", "@typescript-eslint/parser", "@typescript-eslint/project-service", "@typescript-eslint/rule-tester", "@typescript-eslint/scope-manager", "@typescript-eslint/tsconfig-utils", "@typescript-eslint/type-utils", "@typescript-eslint/types", "@typescript-eslint/typescript-estree", "@typescript-eslint/utils", "@typescript-eslint/visitor-keys", "@typescript/analyze-trace", "@typescript/native-preview", "@typescript/native-preview-darwin-arm64", "@typescript/native-preview-darwin-x64", "@typescript/native-preview-linux-arm", "@typescript/native-preview-linux-arm64", "@typescript/native-preview-linux-x64", "@typescript/native-preview-win32-arm64", "@typescript/native-preview-win32-x64", "@typescript/vfs", "@typespec/ts-http-runtime", "@tyriar/fibonacci-heap", "@ucast/core", "@ucast/js", "@ucast/mongo", "@ucast/mongo2js", "@udecode/react-utils", "@udecode/utils", "@ui5/fs", "@ui5/logger", "@ui5/project", "@uidotdev/usehooks", "@uiw/codemirror-extensions-basic-setup", "@uiw/codemirror-themes", "@uiw/color-convert", "@uiw/copy-to-clipboard", "@uiw/react-codemirror", "@uiw/react-md-editor", "@umijs/fabric", "@umijs/lint", "@umijs/preset-react", "@umijs/test", "@ungap/promise-all-settled", "@ungap/structured-clone", "@ungap/url-search-params", "@unhead/dom", "@unhead/schema", "@unhead/shared", "@unhead/ssr", "@unhead/vue", "@uniswap/sdk-core", "@uniswap/token-lists", "@uniswap/v2-core", "@unocss/cli", "@unocss/config", "@unocss/core", "@unocss/extractor-arbitrary-variants", "@unocss/inspector", "@unocss/preset-attributify", "@unocss/preset-icons", "@unocss/preset-mini", "@unocss/preset-tagify", "@unocss/preset-typography", "@unocss/preset-uno", "@unocss/preset-web-fonts", "@unocss/preset-wind", "@unocss/preset-wind3", "@unocss/reset", "@unocss/rule-utils", "@unocss/transformer-attributify-jsx", "@unocss/transformer-compile-class", "@unocss/transformer-directives", "@unocss/transformer-variant-group", "@unocss/vite", "@unrs/resolver-binding-android-arm-eabi", "@unrs/resolver-binding-android-arm64", "@unrs/resolver-binding-darwin-arm64", "@unrs/resolver-binding-darwin-x64", "@unrs/resolver-binding-freebsd-x64", "@unrs/resolver-binding-linux-arm-gnueabihf", "@unrs/resolver-binding-linux-arm-musleabihf", "@unrs/resolver-binding-linux-arm64-gnu", "@unrs/resolver-binding-linux-arm64-musl", "@unrs/resolver-binding-linux-ppc64-gnu", "@unrs/resolver-binding-linux-riscv64-gnu", "@unrs/resolver-binding-linux-riscv64-musl", "@unrs/resolver-binding-linux-s390x-gnu", "@unrs/resolver-binding-linux-x64-gnu", "@unrs/resolver-binding-linux-x64-musl", "@unrs/resolver-binding-wasm32-wasi", "@unrs/resolver-binding-win32-arm64-msvc", "@unrs/resolver-binding-win32-ia32-msvc", "@unrs/resolver-binding-win32-x64-msvc", "@uppy/aws-s3", "@uppy/companion-client", "@uppy/core", "@uppy/dashboard", "@uppy/drag-drop", "@uppy/file-input", "@uppy/informer", "@uppy/progress-bar", "@uppy/provider-views", "@uppy/react", "@uppy/status-bar", "@uppy/store-default", "@uppy/thumbnail-generator", "@uppy/utils", "@uppy/xhr-upload", "@upstash/context7-mcp", "@upstash/core-analytics", "@upstash/qstash", "@upstash/ratelimit", "@upstash/redis", "@urql/core", "@urql/exchange-auth", "@urql/exchange-graphcache", "@urql/exchange-retry", "@urql/introspection", "@use-gesture/core", "@use-gesture/react", "@vaadin/a11y-base", "@vaadin/checkbox", "@vaadin/component-base", "@vaadin/field-base", "@vaadin/grid", "@vaadin/text-field", "@vaadin/vaadin-lumo-styles", "@valibot/to-json-schema", "@vanilla-extract/babel-plugin-debug-ids", "@vanilla-extract/compiler", "@vanilla-extract/css", "@vanilla-extract/css-utils", "@vanilla-extract/dynamic", "@vanilla-extract/integration", "@vanilla-extract/private", "@vanilla-extract/recipes", "@vanilla-extract/sprinkles", "@vanilla-extract/vite-plugin", "@vanilla-extract/webpack-plugin", "@vee-validate/zod", "@vendia/serverless-express", "@vercel/analytics", "@vercel/backends", "@vercel/blob", "@vercel/build-utils", "@vercel/cervel", "@vercel/cli-auth", "@vercel/cli-config", "@vercel/detect-agent", "@vercel/edge", "@vercel/edge-config", "@vercel/edge-config-fs", "@vercel/elysia", "@vercel/error-utils", "@vercel/express", "@vercel/fastify", "@vercel/fetch", "@vercel/frameworks", "@vercel/fun", "@vercel/functions", "@vercel/gatsby-plugin-vercel-analytics", "@vercel/gatsby-plugin-vercel-builder", "@vercel/go", "@vercel/h3", "@vercel/hono", "@vercel/hydrogen", "@vercel/koa", "@vercel/kv", "@vercel/microfrontends", "@vercel/ncc", "@vercel/nestjs", "@vercel/next", "@vercel/nft", "@vercel/node", "@vercel/og", "@vercel/oidc", "@vercel/otel", "@vercel/python", "@vercel/python-analysis", "@vercel/redwood", "@vercel/remix-builder", "@vercel/routing-utils", "@vercel/ruby", "@vercel/rust", "@vercel/sandbox", "@vercel/sdk", "@vercel/speed-insights", "@vercel/static-build", "@vercel/static-config", "@vercel/stega", "@vercel/style-guide", "@vercel/webpack-asset-relocator-loader", "@verdaccio/auth", "@verdaccio/commons-api", "@verdaccio/config", "@verdaccio/core", "@verdaccio/file-locking", "@verdaccio/hooks", "@verdaccio/loaders", "@verdaccio/logger", "@verdaccio/logger-commons", "@verdaccio/logger-prettify", "@verdaccio/middleware", "@verdaccio/search-indexer", "@verdaccio/signature", "@verdaccio/streams", "@verdaccio/tarball", "@verdaccio/ui-theme", "@verdaccio/url", "@verdaccio/utils", "@vibrant/color", "@vibrant/core", "@vibrant/generator", "@vibrant/generator-default", "@vibrant/image", "@vibrant/image-node", "@vibrant/quantizer-mmcq", "@vibrant/types", "@videojs/http-streaming", "@videojs/vhs-utils", "@videojs/xhr", "@vimeo/player", "@virtuoso.dev/react-urx", "@virtuoso.dev/urx", "@vis.gl/react-google-maps", "@vis.gl/react-mapbox", "@vis.gl/react-maplibre", "@visx/annotation", "@visx/axis", "@visx/bounds", "@visx/curve", "@visx/drag", "@visx/event", "@visx/glyph", "@visx/gradient", "@visx/grid", "@visx/group", "@visx/legend", "@visx/pattern", "@visx/point", "@visx/react-spring", "@visx/responsive", "@visx/scale", "@visx/shape", "@visx/text", "@visx/tooltip", "@visx/vendor", "@visx/voronoi", "@visx/xychart", "@vitejs/plugin-basic-ssl", "@vitejs/plugin-legacy", "@vitejs/plugin-react", "@vitejs/plugin-react-refresh", "@vitejs/plugin-react-swc", "@vitejs/plugin-vue", "@vitejs/plugin-vue-jsx", "@vitejs/plugin-vue2", "@vitest/browser", "@vitest/browser-playwright", "@vitest/coverage-c8", "@vitest/coverage-istanbul", "@vitest/coverage-v8", "@vitest/eslint-plugin", "@vitest/expect", "@vitest/mocker", "@vitest/pretty-format", "@vitest/runner", "@vitest/snapshot", "@vitest/spy", "@vitest/ui", "@vitest/utils", "@vkontakte/video-upload-sdk", "@vladfrangu/async_event_emitter", "@volar/kit", "@volar/language-core", "@volar/language-server", "@volar/language-service", "@volar/source-map", "@volar/typescript", "@vreden/youtube_scraper", "@vscode-logging/logger", "@vscode-logging/types", "@vscode/codicons", "@vscode/copilot-api", "@vscode/debugprotocol", "@vscode/emmet-helper", "@vscode/extension-telemetry", "@vscode/l10n", "@vscode/ripgrep", "@vscode/sudo-prompt", "@vscode/test-cli", "@vscode/test-electron", "@vscode/vsce", "@vscode/vsce-sign", "@vscode/vsce-sign-linux-x64", "@vue-flow/core", "@vue-macros/common", "@vue/babel-helper-vue-jsx-merge-props", "@vue/babel-helper-vue-transform-on", "@vue/babel-plugin-jsx", "@vue/babel-plugin-resolve-type", "@vue/babel-plugin-transform-vue-jsx", "@vue/babel-preset-app", "@vue/babel-preset-jsx", "@vue/babel-sugar-composition-api-inject-h", "@vue/babel-sugar-composition-api-render-instance", "@vue/babel-sugar-functional-vue", "@vue/babel-sugar-inject-h", "@vue/babel-sugar-v-model", "@vue/babel-sugar-v-on", "@vue/cli", "@vue/cli-overlay", "@vue/cli-plugin-babel", "@vue/cli-plugin-e2e-cypress", "@vue/cli-plugin-eslint", "@vue/cli-plugin-pwa", "@vue/cli-plugin-router", "@vue/cli-plugin-typescript", "@vue/cli-plugin-unit-jest", "@vue/cli-plugin-unit-mocha", "@vue/cli-plugin-vuex", "@vue/cli-service", "@vue/cli-shared-utils", "@vue/compiler-core", "@vue/compiler-dom", "@vue/compiler-sfc", "@vue/compiler-ssr", "@vue/compiler-vue2", "@vue/component-compiler-utils", "@vue/composition-api", "@vue/devtools-api", "@vue/devtools-core", "@vue/devtools-kit", "@vue/devtools-shared", "@vue/eslint-config-airbnb", "@vue/eslint-config-prettier", "@vue/eslint-config-standard", "@vue/eslint-config-typescript", "@vue/language-core", "@vue/preload-webpack-plugin", "@vue/reactivity", "@vue/reactivity-transform", "@vue/runtime-core", "@vue/runtime-dom", "@vue/server-renderer", "@vue/shared", "@vue/test-utils", "@vue/tsconfig", "@vue/vue3-jest", "@vue/web-component-wrapper", "@vuelidate/core", "@vuelidate/validators", "@vuepic/vue-datepicker", "@vuepress/plugin-back-to-top", "@vuetify/loader-shared", "@vueuse/components", "@vueuse/core", "@vueuse/integrations", "@vueuse/metadata", "@vueuse/nuxt", "@vueuse/shared", "@vvo/tzdb", "@wagmi/connectors", "@wagmi/core", "@wallet-standard/app", "@wallet-standard/base", "@wallet-standard/core", "@wallet-standard/errors", "@wallet-standard/features", "@wallet-standard/wallet", "@walletconnect/core", "@walletconnect/environment", "@walletconnect/ethereum-provider", "@walletconnect/events", "@walletconnect/heartbeat", "@walletconnect/jsonrpc-http-connection", "@walletconnect/jsonrpc-provider", "@walletconnect/jsonrpc-types", "@walletconnect/jsonrpc-utils", "@walletconnect/jsonrpc-ws-connection", "@walletconnect/keyvaluestorage", "@walletconnect/logger", "@walletconnect/relay-api", "@walletconnect/relay-auth", "@walletconnect/safe-json", "@walletconnect/sign-client", "@walletconnect/time", "@walletconnect/types", "@walletconnect/universal-provider", "@walletconnect/utils", "@walletconnect/web3-provider", "@walletconnect/window-getters", "@walletconnect/window-metadata", "@wasm-audio-decoders/common", "@wasm-audio-decoders/flac", "@wasm-audio-decoders/ogg-vorbis", "@wasm-audio-decoders/opus-ml", "@wdio/allure-reporter", "@wdio/appium-service", "@wdio/cli", "@wdio/config", "@wdio/cucumber-framework", "@wdio/dot-reporter", "@wdio/globals", "@wdio/json-reporter", "@wdio/junit-reporter", "@wdio/local-runner", "@wdio/logger", "@wdio/mocha-framework", "@wdio/protocols", "@wdio/repl", "@wdio/reporter", "@wdio/runner", "@wdio/spec-reporter", "@wdio/types", "@wdio/utils", "@wdio/xvfb", "@web/dev-server", "@web/dev-server-core", "@web/dev-server-storybook", "@web/parse5-utils", "@web/test-runner", "@web/test-runner-playwright", "@web3-react/types", "@web3-storage/multipart-parser", "@webassemblyjs/ast", "@webassemblyjs/floating-point-hex-parser", "@webassemblyjs/helper-api-error", "@webassemblyjs/helper-buffer", "@webassemblyjs/helper-code-frame", "@webassemblyjs/helper-fsm", "@webassemblyjs/helper-module-context", "@webassemblyjs/helper-numbers", "@webassemblyjs/helper-wasm-bytecode", "@webassemblyjs/helper-wasm-section", "@webassemblyjs/ieee754", "@webassemblyjs/leb128", "@webassemblyjs/utf8", "@webassemblyjs/wasm-edit", "@webassemblyjs/wasm-gen", "@webassemblyjs/wasm-opt", "@webassemblyjs/wasm-parser", "@webassemblyjs/wast-parser", "@webassemblyjs/wast-printer", "@webcomponents/custom-elements", "@webcomponents/shadycss", "@webcomponents/webcomponentsjs", "@webgpu/types", "@webpack-cli/configtest", "@webpack-cli/generators", "@webpack-cli/info", "@webpack-cli/serve", "@welldone-software/why-did-you-render", "@wessberg/rollup-plugin-ts", "@whatwg-node/disposablestack", "@whatwg-node/events", "@whatwg-node/fetch", "@whatwg-node/node-fetch", "@whatwg-node/promise-helpers", "@whatwg-node/server", "@whiskeysockets/baileys", "@willsoto/nestjs-prometheus", "@wix/wix-code-types", "@wojtekmaj/date-utils", "@wojtekmaj/enzyme-adapter-react-17", "@wojtekmaj/enzyme-adapter-utils", "@wolfy1339/lru-cache", "@wordpress/components", "@wordpress/compose", "@wordpress/dom", "@wordpress/element", "@wordpress/escape-html", "@wordpress/hooks", "@wordpress/i18n", "@wordpress/icons", "@wordpress/is-shallow-equal", "@wordpress/keycodes", "@wordpress/primitives", "@wordpress/priority-queue", "@wordpress/warning", "@workflow/astro", "@workflow/builders", "@workflow/cli", "@workflow/core", "@workflow/errors", "@workflow/nest", "@workflow/next", "@workflow/nitro", "@workflow/nuxt", "@workflow/rollup", "@workflow/serde", "@workflow/sveltekit", "@workflow/swc-plugin", "@workflow/utils", "@workflow/vite", "@workflow/web", "@workflow/world", "@workflow/world-local", "@workflow/world-vercel", "@workos-inc/authkit-nextjs", "@workos-inc/node", "@wry/caches", "@wry/context", "@wry/equality", "@wry/trie", "@wyw-in-js/shared", "@xhmikosr/archive-type", "@xhmikosr/bin-check", "@xhmikosr/bin-wrapper", "@xhmikosr/decompress", "@xhmikosr/decompress-tar", "@xhmikosr/decompress-tarbz2", "@xhmikosr/decompress-targz", "@xhmikosr/decompress-unzip", "@xhmikosr/downloader", "@xhmikosr/os-filter-obj", "@xml-tools/parser", "@xmldom/is-dom-node", "@xmldom/xmldom", "@xobotyi/scrollbar-width", "@xrplf/secret-numbers", "@xstate/fsm", "@xstate/react", "@xterm/addon-fit", "@xterm/addon-serialize", "@xterm/addon-web-links", "@xterm/addon-webgl", "@xterm/headless", "@xterm/xterm", "@xtuc/ieee754", "@xtuc/long", "@xyflow/react", "@xyflow/system", "@yarnpkg/core", "@yarnpkg/esbuild-plugin-pnp", "@yarnpkg/fslib", "@yarnpkg/libzip", "@yarnpkg/lockfile", "@yarnpkg/parsers", "@yarnpkg/shell", "@yeoman/adapter", "@yornaath/batshit-devtools", "@yr/monotone-cubic-spline", "@zag-js/accordion", "@zag-js/anatomy", "@zag-js/angle-slider", "@zag-js/async-list", "@zag-js/auto-resize", "@zag-js/avatar", "@zag-js/carousel", "@zag-js/cascade-select", "@zag-js/clipboard", "@zag-js/collapsible", "@zag-js/collection", "@zag-js/color-picker", "@zag-js/color-utils", "@zag-js/combobox", "@zag-js/core", "@zag-js/date-picker", "@zag-js/date-utils", "@zag-js/dismissable", "@zag-js/dom-query", "@zag-js/drawer", "@zag-js/element-size", "@zag-js/file-upload", "@zag-js/file-utils", "@zag-js/floating-panel", "@zag-js/focus-trap", "@zag-js/focus-visible", "@zag-js/highlight-word", "@zag-js/hover-card", "@zag-js/i18n-utils", "@zag-js/image-cropper", "@zag-js/interact-outside", "@zag-js/json-tree-utils", "@zag-js/listbox", "@zag-js/live-region", "@zag-js/marquee", "@zag-js/menu", "@zag-js/navigation-menu", "@zag-js/number-input", "@zag-js/pagination", "@zag-js/password-input", "@zag-js/popover", "@zag-js/presence", "@zag-js/progress", "@zag-js/qr-code", "@zag-js/radio-group", "@zag-js/rating-group", "@zag-js/rect-utils", "@zag-js/remove-scroll", "@zag-js/scroll-area", "@zag-js/scroll-snap", "@zag-js/signature-pad", "@zag-js/steps", "@zag-js/store", "@zag-js/switch", "@zag-js/tabs", "@zag-js/tags-input", "@zag-js/timer", "@zag-js/toast", "@zag-js/toggle", "@zag-js/toggle-group", "@zag-js/tour", "@zag-js/tree-view", "@zag-js/types", "@zag-js/utils", "@zed-industries/codex-acp-linux-x64", "@zeit/dns-cached-resolve", "@zeit/ncc", "@zeit/schemas", "@zenuml/core", "@zerollup/ts-transform-paths", "@zip.js/zip.js", "@zkochan/cmd-shim", "@zkochan/js-yaml", "@zkochan/retry", "@zkochan/rimraf", "@zkochan/which", "@zodios/core", "@zowe/secrets-for-zowe-sdk", "@zxcvbn-ts/core", "@zxcvbn-ts/language-common", "@zxcvbn-ts/language-en", "@zxing/browser", "@zxing/library", "@zxing/text-encoding", "Base64", "JSONStream", "JSV", "a-sync-waterfall", "abab", "abbrev", "ability-aloud", "ability-hit-before", "ability-officer-web3-whale", "ability-realize-bad9", "ability-short-mind", "ability-sky-web3-forth", "ability-somewhere-accept-mud", "ability-star-writing1", "abitype", "able-about-lying-herself", "able-above-left-care", "able-low-web3-memory", "able-power-hardly0", "able-sink-power-sitting", "ably", "aboard-leave-web3-lesson", "abort-controller", "abort-controller-x", "abortcontroller-polyfill", "about-hope-fighting8", "about-since-giant", "above-eaten-apartment", "above-slightly-web3-example", "abs-svg-path", "absolute-path", "abstract-leveldown", "abstract-logging", "accept-language", "accept-language-parser", "accepts", "accessor-fn", "accident-potatoes-but-basis", "accident-vessels", "according-he-proper", "according-stretch-here", "account-clock-smoke", "account-grabbed-answer", "accounting", "accurate-scale-dark-weight", "accurate-where-chicken", "ace-builds", "acertea", "acorn", "acorn-class-fields", "acorn-dynamic-import", "acorn-globals", "acorn-import-assertions", "acorn-import-attributes", "acorn-import-phases", "acorn-jsx", "acorn-jsx-walk", "acorn-loose", "acorn-node", "acorn-private-class-elements", "acorn-static-class-features", "acorn-typescript", "acorn-walk", "acres-obtain-sent", "act-mark-sent6", "act-naturally-rose-darkness", "action-cage", "action-leave3", "action-salt-command", "action-winter-carried", "active-party-blew", "active-whole-follow3", "activity-automobile-word", "activity-becoming-round-fell", "activity-principal-web3-who", "activity-settle-rabbit0", "activity-strike-share1", "activity-tape", "actual-pocket-wrote5", "actual-sail-field", "actually-cause-our5", "actually-low8", "actually-plastic-driven", "actually-web3-win", "adal-node", "adaptivecards", "add", "add-asset-html-webpack-plugin", "add-dom-event-listener", "add-local-binaries-path", "add-px-to-style", "add-stream", "addition-government-rule", "additional-learn-character-wood", "address", "addressparser", "adjective-chamber-web3-window", "adjective-crop9", "adjust-sourcemap-loader", "adler-32", "adm-zip", "adult-ground", "adult-table-size-protection", "adventure-can-effect-opportunity", "adventure-dig-five-hearing", "adventure-television-dark2", "advice-modern-claws", "advice-who2", "aegir", "aes-decrypter", "aes-js", "affect-is-so-upper", "affect-win-experiment", "afinn-165", "afinn-165-financialmarketnews", "afraid-cowboy-web3-loose", "afraid-pig-as", "after", "after-all-results", "after-heavy-web3-son", "after-met-ready", "after-though-raise", "afternoon-quickly-current-return", "afternoon-walk-gray-motion", "ag-charts-community", "ag-charts-core", "ag-charts-enterprise", "ag-charts-locale", "ag-charts-types", "ag-grid-angular", "ag-grid-community", "ag-grid-enterprise", "ag-grid-react", "again-basis-indeed-minerals", "again-car-web3-enjoy", "again-email", "again-eth", "again-ethers", "again-generally-grew", "again-github", "again-perhaps-plain3", "again-week", "again-week-bill", "again-week-demo", "again-week-leon", "again-week-test", "again-week-web3", "against-closer", "against-large-web3-went", "against-you-answer", "age-alphabet", "age-fur-rapidly", "agent-base", "agent-browser", "agentkeepalive", "agents", "aggregate-error", "agree-go-spite", "agree-this-engine", "ahooks", "ai", "aid-cloud-doctor", "aid-guard1", "aid-human-declared", "aid-throughout-golden", "air-left-river", "air-one-accurate-wolf", "air-palace-shine", "airbnb-js-shims", "airbnb-prop-types", "airdropfind", "airplane-thus-web3-breathing", "airplane-what-ship", "airtable", "ajv", "ajv-cli", "ajv-draft-04", "ajv-errors", "ajv-formats", "ajv-formats-draft2019", "ajv-i18n", "ajv-keywords", "alasql", "alce", "algoliasearch", "algoliasearch-helper", "algosdk", "ali-oss", "alien-signals", "align-text", "alive-sell-roof-stairs", "all-contributors-cli", "all-express", "all-fresh-fellow-easier", "allow-being-driving", "allow-horn-about", "allure-commandline", "allure-js-commons", "allure-playwright", "ally.js", "almost-mainly-climate", "almost-shut", "almost-single-myself4", "alone-plastic", "along-disease5", "along-factory-root5", "along-nation-fireplace", "aloud-check-fastened-opinion", "aloud-giant-draw", "aloud-knowledge-web3-prepare", "aloud-organization-double-table", "aloud-produce-world", "alphabet-ability-student-pleasant", "alphabet-forth-needle", "alphabet-minute", "alphanum-sort", "alpinejs", "also-personal-reach0", "alter", "although-improve", "am-roll-dull", "amazon-cognito-identity-js", "amdefine", "among-break3", "among-honor-nation-arrow", "among-report-see-reader", "amount-studied-hunter-pan", "amp", "amp-message", "amplitude-js", "amqp-connection-manager", "amqplib", "anakayam", "anakjalanan", "analsorhost-simple-bs", "analytics", "analytics-node", "analytics-utils", "anchor-markdown-header", "ancient-cause-bright-foot", "ancient-hundred-equal-related", "ancient-sun", "angle-pupil", "angle-wooden-better0", "angular", "angular-animate", "angular-eslint", "angular-html-parser", "angular-in-memory-web-api", "angular-mocks", "angular-oauth2-oidc", "angular-sanitize", "angular-ui-router", "angular2", "angular2-template-loader", "angularx-qrcode", "animal-daughter-pocket", "animal-dirty-further", "animate.css", "animejs", "announced-deal-web3-cast", "announced-frame-office0", "announced-myself-running1", "announced-roof-brave4", "another-beginning-send5", "another-while-when3", "anser", "ansi", "ansi-align", "ansi-color", "ansi-colors", "ansi-cyan", "ansi-escape-sequences", "ansi-escapes", "ansi-fragments", "ansi-gray", "ansi-green", "ansi-html", "ansi-html-community", "ansi-red", "ansi-regex", "ansi-sequence-parser", "ansi-styles", "ansi-to-html", "ansi-to-react", "ansi-wrap", "ansicolors", "ansis", "ansistyles", "answer-again", "answer-ahead-mother-yes", "answer-dozen-thing9", "answer-front-tin", "answer-source-have", "ant-design-vue", "antd", "antd-mobile", "antlr4", "antlr4ts", "ants-desk-factory", "ants-union-himself-believed", "any-base", "any-grown-shall", "any-observable", "any-promise", "anybody-appearance-clearly-go", "anybody-moment-paragraph-soft", "anybody-office-web3-happened", "anymatch", "anyone-rule-certain", "anyone-sets-practice", "anything-great-web3-swept", "anything-kitchen-pack-tears", "anything-main-hunt-die", "anyway-nearest-hide6", "anywhere-dream", "anywhere-dream-demo", "anywhere-dream-term", "anywhere-forward5", "anywhere-handle-web3-worry", "anywhere-leon", "anywhere-leon-demo", "anywhere-leon-eth", "anywhere-leon-ethers", "anywhere-leon-test", "anywhere-leon-web3", "anywhere-leonterms", "anywhere-strength-disappear-plural", "aos", "apache-arrow", "apache-crypt", "apache-md5", "apart-off", "apartment-brick", "apartment-identity-web3-valuable", "ape-covering", "ape-releasing", "ape-reporting", "ape-tasking", "ape-testing", "ape-tmpl", "ape-updating", "apexcharts", "apg-js", "apg-lite", "aphrodite", "api-chat-fanpage-facebook", "api-chatfb", "api-chatfb-test", "api-facebooknew", "apify-client", "apollo-boost", "apollo-cache", "apollo-cache-control", "apollo-cache-inmemory", "apollo-client", "apollo-codegen-core", "apollo-datasource", "apollo-env", "apollo-graphql", "apollo-language-server", "apollo-link", "apollo-link-context", "apollo-link-error", "apollo-link-http", "apollo-link-http-common", "apollo-reporting-protobuf", "apollo-server", "apollo-server-caching", "apollo-server-core", "apollo-server-env", "apollo-server-errors", "apollo-server-express", "apollo-server-plugin-base", "apollo-server-types", "apollo-tracing", "apollo-upload-client", "apollo-utilities", "apollo3-cache-persist", "app-builder-bin", "app-builder-lib", "app-module-path", "app-path", "app-root-dir", "app-root-path", "apparatus", "appdirsjs", "appearance-breathe-invented6", "appearance-nodded-wave-memory", "appearance-oldest-aware-fellow", "appearance-vapor-getting0", "appearance-wealth-wing8", "append-buffer", "append-field", "append-transform", "appium", "appium-adb", "appium-android-driver", "appium-chromedriver", "appium-chromium-driver", "appium-geckodriver", "appium-idb", "appium-ios-device", "appium-ios-simulator", "appium-remote-debugger", "appium-safari-driver", "appium-uiautomator2-driver", "appium-uiautomator2-server", "appium-webdriveragent", "appium-xcode", "application-config-path", "applicationinsights", "applied-fifty-part", "aproba", "arch", "archive-type", "archiver", "archiver-utils", "archy", "are-arrays", "are-docs-informative", "are-happen-powerful-equipment", "are-in", "are-objects", "are-we-there-yet", "area-zero-tightly-top", "arg", "argon2", "argparse", "args", "argue-cli", "argv", "argv-formatter", "argx", "aria-hidden", "aria-query", "arity-n", "arkregex", "arktype", "arm-road-mine-planet", "arm-stick-web3-donkey", "arm-understanding-flag", "army-factory", "around-essential-world-garden", "around-separate-path-require", "arr-diff", "arr-filter", "arr-flatten", "arr-map", "arr-rotate", "arr-union", "arrange-protection-round4", "arrangement-balance-weak", "arrangement-because-coat5", "array-back", "array-bounds", "array-buffer-byte-length", "array-differ", "array-each", "array-equal", "array-filter", "array-find", "array-find-index", "array-flatten", "array-from", "array-ify", "array-includes", "array-initial", "array-iterate", "array-last", "array-map", "array-move", "array-normalize", "array-parallel", "array-range", "array-rearrange", "array-reduce", "array-series", "array-slice", "array-sort", "array-source", "array-timsort", "array-tree-filter", "array-unflat-js", "array-union", "array-uniq", "array-unique", "array.prototype.filter", "array.prototype.find", "array.prototype.findlast", "array.prototype.findlastindex", "array.prototype.flat", "array.prototype.flatmap", "array.prototype.map", "array.prototype.reduce", "array.prototype.toreversed", "array.prototype.tosorted", "arraybuffer.prototype.slice", "arraybuffer.slice", "arrgv", "arrify", "arrive-felt-web3-second", "arrow-brick", "arrow-but-vowel0", "arrow-mice-plates0", "art-introduced-poet0", "art-near-room-catch", "art-template", "article-ahead-means-entirely", "article-steep", "arts-dao", "aryacil", "as-array", "as-table", "asap", "asar", "ascii-table", "aside-doctor-origin-lot", "aside-thing-web3-mean", "aside-vowel-oldest", "asjrkslfs_01", "asjrkslfs_03", "ask-dropped-each", "ask-fox2", "asmcrypto.js", "asn1", "asn1.js", "asn1.js-rfc2560", "asn1.js-rfc5280", "asn1js", "assemblyai", "assemblyscript", "assert", "assert-never", "assert-options", "assert-plus", "assertion-error", "assertion-error-formatter", "assets-webpack-plugin", "assign-symbols", "assistant-cloud", "assistant-stream", "ast-kit", "ast-metadata-inferer", "ast-module-types", "ast-transform", "ast-types", "ast-types-flow", "ast-v8-to-istanbul", "ast-walker-scope", "astral-regex", "astring", "astro", "astro-eslint-parser", "astronomia", "async", "async-cache", "async-disk-cache", "async-done", "async-each", "async-each-series", "async-exit-hook", "async-foreach", "async-function", "async-hook-jl", "async-limiter", "async-listen", "async-listener", "async-lock", "async-mutex", "async-promise-queue", "async-retry", "async-sema", "async-settle", "async-validator", "async-value", "async-value-promise", "asyncbox", "asynciterator.prototype", "asynckit", "at-least-node", "at-married-tobacco9", "at-pack-buffalo", "ate-floor-web3-learn", "ate-thou-cannot", "atlassian-openapi", "atmosphere-balloon-web3-longer", "atmosphere-repeat-web3-together", "atoa", "atob", "atob-lite", "atom-diagram-wonderful", "atom-number-eye", "atom-range-hour5", "atom-wise-web3-paid", "atomic-batcher", "atomic-bright-within-dish", "atomic-material1", "atomic-paper-web3-paint", "atomic-sleep", "atomically", "attached-bear-water", "attached-pink-alone-leader", "attached-shut-lose", "attached-someone-web3-medicine", "attempt-band-club", "attempt-escape", "attempt-flew-badly-nobody", "attempt-till-declared", "attention-union9", "attr-accept", "audio-buffer", "audio-decode", "audio-type", "audit-ci", "auth0", "auth0-js", "author-regex", "author-wife-web3-pilot", "author-wool-make", "auto", "auto-bind", "auto-changelog", "autobind-decorator", "autocannon", "autod", "autod-egg", "autolinker", "automation-events", "automobile-influence-water2", "automobile-might", "automobile-probably", "autoprefixer", "autoprefixer-core", "autoprefixer-loader", "autosize", "autosuggest-highlight", "ava", "available-cowboy-web3-vessels", "available-percent-pride0", "available-typed-arrays", "availnode", "average-different", "avip-string-length", "avoid-breath", "avoid-clearly-sun-color", "avoid-frame-managed", "avoid-per", "avoid-web3-plenty", "avsc", "avvio", "await-lock", "await-timeout", "await-to-js", "aware-bigger-five", "away-bowl-web3-pool", "awesome-phonenumber", "awesome-typescript-loader", "awilix", "aws-amplify", "aws-cdk", "aws-cdk-lib", "aws-crt", "aws-jwt-verify", "aws-lambda", "aws-sdk", "aws-sdk-client-mock", "aws-sdk-client-mock-jest", "aws-sdk-mock", "aws-sign2", "aws-ssl-profiles", "aws-xray-sdk", "aws-xray-sdk-core", "aws-xray-sdk-express", "aws-xray-sdk-mysql", "aws-xray-sdk-postgres", "aws4", "aws4-axios", "aws4fetch", "axe-core", "axe-html-reporter", "axe-playwright", "axios", "axios-cache-interceptor", "axios-cookiejar-support", "axios-mock-adapter", "axios-ntlm", "axios-proxy-builder", "axios-retry", "axobject-query", "azure-devops-node-api", "azure-storage", "azurite", "b4a", "babel", "babel-cli", "babel-code-frame", "babel-core", "babel-dead-code-elimination", "babel-env", "babel-eslint", "babel-extract-comments", "babel-generator", "babel-helper-bindify-decorators", "babel-helper-builder-binary-assignment-operator-visitor", "babel-helper-builder-react-jsx", "babel-helper-call-delegate", "babel-helper-define-map", "babel-helper-evaluate-path", "babel-helper-explode-assignable-expression", "babel-helper-explode-class", "babel-helper-flip-expressions", "babel-helper-function-name", "babel-helper-get-function-arity", "babel-helper-hoist-variables", "babel-helper-is-nodes-equiv", "babel-helper-is-void-0", "babel-helper-mark-eval-scopes", "babel-helper-optimise-call-expression", "babel-helper-regex", "babel-helper-remap-async-to-generator", "babel-helper-remove-or-void", "babel-helper-replace-supers", "babel-helper-to-multiple-sequence-expressions", "babel-helper-vue-jsx-merge-props", "babel-helpers", "babel-import-util", "babel-istanbul", "babel-jest", "babel-literal-to-ast", "babel-loader", "babel-merge", "babel-messages", "babel-minify", "babel-minify-webpack-plugin", "babel-plugin-add-module-exports", "babel-plugin-add-react-displayname", "babel-plugin-annotate-pure-calls", "babel-plugin-apply-mdx-type-prop", "babel-plugin-array-includes", "babel-plugin-check-es2015-constants", "babel-plugin-component", "babel-plugin-const-enum", "babel-plugin-css-modules-transform", "babel-plugin-debug-macros", "babel-plugin-dev-expression", "babel-plugin-dynamic-import-node", "babel-plugin-ember-modules-api-polyfill", "babel-plugin-emotion", "babel-plugin-espower", "babel-plugin-external-helpers", "babel-plugin-extract-import-names", "babel-plugin-formatjs", "babel-plugin-htmlbars-inline-precompile", "babel-plugin-import", "babel-plugin-inline-react-svg", "babel-plugin-istanbul", "babel-plugin-jest-hoist", "babel-plugin-lodash", "babel-plugin-macros", "babel-plugin-minify-builtins", "babel-plugin-minify-constant-folding", "babel-plugin-minify-dead-code-elimination", "babel-plugin-minify-flip-comparisons", "babel-plugin-minify-guarded-expressions", "babel-plugin-minify-infinity", "babel-plugin-minify-mangle-names", "babel-plugin-minify-numeric-literals", "babel-plugin-minify-replace", "babel-plugin-minify-simplify", "babel-plugin-minify-type-constructors", "babel-plugin-module-resolver", "babel-plugin-named-asset-import", "babel-plugin-named-exports-order", "babel-plugin-polyfill-corejs2", "babel-plugin-polyfill-corejs3", "babel-plugin-polyfill-regenerator", "babel-plugin-react-compiler", "babel-plugin-react-css-modules", "babel-plugin-react-docgen", "babel-plugin-react-intl", "babel-plugin-react-native-web", "babel-plugin-react-require", "babel-plugin-react-transform", "babel-plugin-remove-graphql-queries", "babel-plugin-require-context-hook", "babel-plugin-rewire", "babel-plugin-root-import", "babel-plugin-styled-components", "babel-plugin-syntax-async-functions", "babel-plugin-syntax-async-generators", "babel-plugin-syntax-class-constructor-call", "babel-plugin-syntax-class-properties", "babel-plugin-syntax-decorators", "babel-plugin-syntax-do-expressions", "babel-plugin-syntax-dynamic-import", "babel-plugin-syntax-exponentiation-operator", "babel-plugin-syntax-export-extensions", "babel-plugin-syntax-flow", "babel-plugin-syntax-function-bind", "babel-plugin-syntax-hermes-parser", "babel-plugin-syntax-jsx", "babel-plugin-syntax-object-rest-spread", "babel-plugin-syntax-trailing-function-commas", "babel-plugin-tester", "babel-plugin-transform-async-generator-functions", "babel-plugin-transform-async-to-generator", "babel-plugin-transform-async-to-promises", "babel-plugin-transform-builtin-extend", "babel-plugin-transform-class-constructor-call", "babel-plugin-transform-class-properties", "babel-plugin-transform-decorators", "babel-plugin-transform-decorators-legacy", "babel-plugin-transform-do-expressions", "babel-plugin-transform-es2015-arrow-functions", "babel-plugin-transform-es2015-block-scoped-functions", "babel-plugin-transform-es2015-block-scoping", "babel-plugin-transform-es2015-classes", "babel-plugin-transform-es2015-computed-properties", "babel-plugin-transform-es2015-destructuring", "babel-plugin-transform-es2015-duplicate-keys", "babel-plugin-transform-es2015-for-of", "babel-plugin-transform-es2015-function-name", "babel-plugin-transform-es2015-literals", "babel-plugin-transform-es2015-modules-amd", "babel-plugin-transform-es2015-modules-commonjs", "babel-plugin-transform-es2015-modules-systemjs", "babel-plugin-transform-es2015-modules-umd", "babel-plugin-transform-es2015-object-super", "babel-plugin-transform-es2015-parameters", "babel-plugin-transform-es2015-shorthand-properties", "babel-plugin-transform-es2015-spread", "babel-plugin-transform-es2015-sticky-regex", "babel-plugin-transform-es2015-template-literals", "babel-plugin-transform-es2015-typeof-symbol", "babel-plugin-transform-es2015-unicode-regex", "babel-plugin-transform-es3-member-expression-literals", "babel-plugin-transform-es3-property-literals", "babel-plugin-transform-es5-property-mutators", "babel-plugin-transform-exponentiation-operator", "babel-plugin-transform-export-extensions", "babel-plugin-transform-flow-enums", "babel-plugin-transform-flow-strip-types", "babel-plugin-transform-function-bind", "babel-plugin-transform-hook-names", "babel-plugin-transform-import-meta", "babel-plugin-transform-imports", "babel-plugin-transform-inline-consecutive-adds", "babel-plugin-transform-inline-environment-variables", "babel-plugin-transform-jsbi-to-bigint", "babel-plugin-transform-member-expression-literals", "babel-plugin-transform-merge-sibling-variables", "babel-plugin-transform-minify-booleans", "babel-plugin-transform-object-assign", "babel-plugin-transform-object-rest-spread", "babel-plugin-transform-property-literals", "babel-plugin-transform-proto-to-assign", "babel-plugin-transform-react-constant-elements", "babel-plugin-transform-react-display-name", "babel-plugin-transform-react-inline-elements", "babel-plugin-transform-react-jsx", "babel-plugin-transform-react-jsx-self", "babel-plugin-transform-react-jsx-source", "babel-plugin-transform-react-remove-prop-types", "babel-plugin-transform-regenerator", "babel-plugin-transform-regexp-constructors", "babel-plugin-transform-remove-console", "babel-plugin-transform-remove-debugger", "babel-plugin-transform-remove-strict-mode", "babel-plugin-transform-remove-undefined", "babel-plugin-transform-rename-import", "babel-plugin-transform-runtime", "babel-plugin-transform-simplify-comparison-operators", "babel-plugin-transform-strict-mode", "babel-plugin-transform-typescript-metadata", "babel-plugin-transform-undefined-to-void", "babel-plugin-transform-vue-jsx", "babel-plugin-typecheck", "babel-polyfill", "babel-preset-airbnb", "babel-preset-babili", "babel-preset-current-node-syntax", "babel-preset-env", "babel-preset-es2015", "babel-preset-es2015-loose", "babel-preset-es2015-node4", "babel-preset-es2015-rollup", "babel-preset-es2016", "babel-preset-es2017", "babel-preset-expo", "babel-preset-fbjs", "babel-preset-flow", "babel-preset-gatsby", "babel-preset-gatsby-package", "babel-preset-jest", "babel-preset-latest", "babel-preset-minify", "babel-preset-power-assert", "babel-preset-react", "babel-preset-react-app", "babel-preset-react-hmre", "babel-preset-react-native", "babel-preset-solid", "babel-preset-stage-0", "babel-preset-stage-1", "babel-preset-stage-2", "babel-preset-stage-3", "babel-preset-vue", "babel-regenerator-runtime", "babel-register", "babel-runtime", "babel-standalone", "babel-tape-runner", "babel-template", "babel-traverse", "babel-types", "babel-walk", "babel-watch", "babelify", "babelrc-rollup", "babili-webpack-plugin", "babylon", "bach", "backbone", "backo2", "backoff", "backslash", "badgin", "bail", "balanced-match", "bare-events", "bare-fs", "bare-os", "bare-path", "bare-stream", "bare-url", "base", "base-64", "base-x", "base16", "base32", "base32-encode", "base32.js", "base62", "base64-arraybuffer", "base64-arraybuffer-es6", "base64-js", "base64-stream", "base64-url", "base64id", "base64url", "baseline-browser-mapping", "basic-auth", "basic-auth-connect", "basic-ftp", "batch", "batch-processor", "bats", "bcp-47", "bcp-47-match", "bcp-47-normalize", "bcp47", "bcrypt", "bcrypt-nodejs", "bcrypt-pbkdf", "bcryptjs", "beasties", "bech32", "becke-ch--regex--s0-0-v1--base--pl--lib", "beeper", "before-after-hook", "benchmark", "bent", "bessel", "best-effort-json-parser", "bestzip", "better-ajv-errors", "better-assert", "better-auth", "better-call", "better-docs", "better-npm-run", "better-opn", "better-path-resolve", "better-scroll", "better-sqlite3", "bezier-easing", "bezier-js", "bfj", "bidi-js", "big-integer", "big.js", "bigi", "bigint-buffer", "bignumber.js", "bili", "bin-build", "bin-check", "bin-links", "bin-version", "bin-version-check", "bin-wrapper", "binary", "binary-extensions", "binary-search", "binary-search-bounds", "binary-version", "binary-version-check", "binaryextensions", "binascii", "bind-event-listener", "bindings", "bintrees", "bip174", "bip32", "bip39", "bip66", "bippy", "birecord", "birpc", "bisheng", "bisheng-plugin-description", "bisheng-plugin-react", "bit-twiddle", "bitcoin-ops", "bitcoinjs-lib", "bitcore-lib", "bitmap-sdf", "bits-ui", "bitsyntax", "bizcharts", "bl", "blake3-wasm", "blakejs", "blamer", "blanket", "blessed", "blob", "blob-polyfill", "blob-to-buffer", "blob-util", "block-stream", "block-stream2", "blocking-proxy", "bloom-filters", "blue-tape", "bluebird", "bluebird-lst", "blueimp-canvas-to-blob", "blueimp-load-image", "blueimp-md5", "blurhash", "bmp-js", "bmp-ts", "bmpimagejs", "bn.js", "bo-selector", "bodec", "body", "body-parser", "body-scroll-lock", "bole", "bonjour", "bonjour-service", "boolbase", "boolean", "boom", "bootstrap", "bootstrap-icons", "bootstrap-sass", "bootstrap-vue", "bootstrap.native", "bops", "borsh", "botbuilder-core", "botbuilder-dialogs-adaptive-runtime-core", "botbuilder-stdlib", "botframework-connector", "botframework-schema", "botid", "bottleneck", "boundary", "bower", "bowser", "boxen", "bplist-creator", "bplist-parser", "bpmn-js", "bpmn-moddle", "brace", "brace-expansion", "braces", "braintree-web", "braintrust", "brcast", "breadth-filter", "breakword", "brfs", "broadcast-channel", "broccoli", "broccoli-asset-rev", "broccoli-babel-transpiler", "broccoli-caching-writer", "broccoli-concat", "broccoli-ember-hbs-template-compiler", "broccoli-funnel", "broccoli-kitchen-sink-helpers", "broccoli-merge-trees", "broccoli-node-api", "broccoli-node-info", "broccoli-output-wrapper", "broccoli-persistent-filter", "broccoli-plugin", "broccoli-source", "broker-factory", "brorand", "brotli", "brotli-size", "brotli-wasm", "browser-assert", "browser-env", "browser-fs-access", "browser-headers", "browser-image-compression", "browser-or-node", "browser-pack", "browser-process-hrtime", "browser-request", "browser-resolve", "browser-split", "browser-stdout", "browser-sync", "browser-sync-client", "browser-sync-ui", "browser-sync-webpack-plugin", "browser-tabs-lock", "browserify", "browserify-aes", "browserify-cipher", "browserify-des", "browserify-istanbul", "browserify-rsa", "browserify-shim", "browserify-sign", "browserify-zlib", "browserslist", "browserslist-load-config", "browserslist-to-es-version", "browserslist-to-esbuild", "browserstack", "browserstack-local", "browserstack-node-sdk", "bs-logger", "bs-platform", "bs-recipes", "bs58", "bs58check", "bser", "bson", "bson-objectid", "btch-downloader", "btoa", "btoa-lite", "buble", "budo", "buf-compare", "buffer", "buffer-alloc", "buffer-alloc-unsafe", "buffer-builder", "buffer-crc32", "buffer-equal", "buffer-equal-constant-time", "buffer-equals", "buffer-fill", "buffer-from", "buffer-indexof", "buffer-indexof-polyfill", "buffer-json", "buffer-layout", "buffer-more-ints", "buffer-shims", "buffer-to-arraybuffer", "buffer-writer", "buffer-xor", "buffers", "bufferstreams", "bufferutil", "bufrw", "build-plugin-component", "build-plugin-fusion", "build-plugin-moment-locales", "buildcheck", "builder-util", "builder-util-runtime", "buildmail", "builtin-modules", "builtin-status-codes", "builtins", "bull", "bullmq", "bulma", "bulmaswatch", "bumpp", "bun", "bun-types", "bundle-collapser", "bundle-loader", "bundle-n-require", "bundle-name", "bundle-require", "bundlesize", "bunyamin", "bunyan", "bunyan-debug-stream", "busboy", "bwip-js", "byline", "byte-counter", "byte-size", "bytebuffer", "bytes", "bytes-iec", "bytesish", "bytestreamjs", "bytewise", "bytewise-core", "c12", "c32check", "c8", "cac", "cacache", "cache-base", "cache-content-type", "cache-loader", "cache-manager", "cache-manager-redis-store", "cache-parser", "cache-point", "cacheable", "cacheable-lookup", "cacheable-request", "cached-path-relative", "cachedir", "caching-transform", "caf", "calculate-cache-key-for-tree", "caldate", "call-bind", "call-bind-apply-helpers", "call-bound", "call-me-maybe", "call-signature", "caller-callsite", "caller-path", "callsite", "callsite-record", "callsites", "camel-case", "camelcase", "camelcase-css", "camelcase-keys", "camelize", "camelize-ts", "camera-controls", "can-use-dom", "caniuse-api", "caniuse-db", "caniuse-lite", "canonical-path", "canonicalize", "canvas", "canvas-color-tracker", "canvas-confetti", "canvas-fit", "canvas-size", "canvaskit-wasm", "canvg", "capital-case", "capture-exit", "capture-stack-trace", "card-validator", "cardinal", "cargo-cp-artifact", "case", "case-anything", "case-sensitive-paths-webpack-plugin", "caseless", "cassandra-driver", "castable-video", "casual", "catharsis", "caw", "cbor", "cbor-js", "cbor-sync", "cbor-x", "cborg", "ccount", "cdk-assets", "cdk8s", "cdktf", "ce-la-react", "center-align", "centra", "centrifuge", "cfb", "cfonts", "chai", "chai-as-promised", "chai-datetime", "chai-deep-match", "chai-enzyme", "chai-fs", "chai-http", "chai-spies", "chai-string", "chai-subset", "chai-things", "chain-function", "chainsaw", "chakra-react-select", "chalk", "chalk-animation", "chalk-template", "chance", "change-case", "change-case-all", "change-emitter", "changelog-filename-regex", "changelogen", "char-regex", "char-spinner", "character-entities", "character-entities-html4", "character-entities-legacy", "character-parser", "character-reference-invalid", "charcodes", "chardet", "charenc", "charm", "charset", "chart.js", "chartjs-adapter-date-fns", "chartjs-color", "chartjs-color-string", "chartjs-plugin-annotation", "chartjs-plugin-crosshair", "chartjs-plugin-datalabels", "chat", "cheap-ruler", "check-disk-space", "check-error", "check-more-types", "check-types", "checkpoint-client", "cheerio", "cheerio-select", "cheminfo-types", "chevrotain", "chevrotain-allstar", "child-process-ext", "child-process-promise", "child_process", "choices.js", "chokidar", "chokidar-cli", "chownr", "chroma-js", "chromatic", "chrome-devtools-mcp", "chrome-extension-hot-reload", "chrome-launcher", "chrome-remote-interface", "chrome-trace-event", "chromedriver", "chromium-bidi", "chromium-edge-launcher", "chromium-pickle-js", "chrono-node", "chunkd", "ci-env", "ci-info", "ci-parallel-vars", "cidr-regex", "cids", "cipher-base", "circular-dependency-plugin", "circular-json", "citty", "cjs-module-lexer", "cjson", "ckeditor5", "clamp", "clamscan", "clang-format", "clap", "class-is", "class-transformer", "class-utils", "class-validator", "class-variance-authority", "classcat", "classlist-polyfill", "classnames", "cldrjs", "clean-css", "clean-css-cli", "clean-deep", "clean-git-ref", "clean-package", "clean-regexp", "clean-set", "clean-stack", "clean-webpack-plugin", "clean-yaml-object", "clear", "clear-module", "cleave.js", "cleye", "cli", "cli-boxes", "cli-color", "cli-columns", "cli-cursor", "cli-highlight", "cli-list", "cli-progress", "cli-progress-footer", "cli-spinner", "cli-spinners", "cli-sprintf-format", "cli-table", "cli-table2", "cli-table3", "cli-tableau", "cli-truncate", "cli-ux", "cli-welcome", "cli-width", "client-only", "cliff", "clipanion", "clipboard", "clipboard-copy", "clipboard-image", "clipboardy", "cliui", "clone", "clone-buffer", "clone-deep", "clone-regexp", "clone-response", "clone-stats", "cloneable-readable", "close-with-grace", "cloudevents", "cloudflare", "cloudflare-video-element", "cloudinary", "cls-bluebird", "cls-hooked", "clsx", "clui", "cluster-key-slot", "cm6-theme-basic-light", "cmake-js", "cmd-extension", "cmd-shim", "cmd-ts", "cmdk", "co", "co-body", "co-mocha", "co-prompt", "coa", "cockatiel", "codacy-coverage", "code", "code-block-writer", "code-error-fragment", "code-excerpt", "code-point-at", "code-red", "codec-parser", "codeceptjs", "codeclimate-test-reporter", "codecov", "codecov.io", "codelyzer", "codem-isoboxer", "codemaker", "codemirror", "codemirror-graphql", "codemirror-spell-checker", "codeowners", "codepage", "coffee-coverage", "coffee-loader", "coffee-script", "coffeeify", "coffeelint", "coffeescript", "cohere-ai", "collapse-white-space", "collect-v8-coverage", "collect.js", "collection-map", "collection-utils", "collection-visit", "color", "color-alpha", "color-convert", "color-diff", "color-hash", "color-name", "color-normalize", "color-parse", "color-rgba", "color-space", "color-string", "color-support", "color2k", "colord", "colorette", "colorful", "colorjs.io", "colormin", "colornames", "colors", "colorspace", "colorthief", "columnify", "combine-errors", "combine-promises", "combine-source-map", "combined-stream", "comlink", "comma-separated-tokens", "command-exists", "command-exists-promise", "command-line-args", "command-line-usage", "commander", "comment-json", "comment-parser", "commist", "commitizen", "commitlint", "common-ancestor-path", "common-path-prefix", "common-sequence", "common-tags", "commondir", "commoner", "commonmark", "compare-func", "compare-version", "compare-versions", "compatx", "complex.js", "component-bind", "component-classes", "component-emitter", "component-indexof", "component-inherit", "component-type", "compose-function", "composed-offset-position", "compress-commons", "compressible", "compressing", "compression", "compression-webpack-plugin", "compressorjs", "compromise", "compute-dot", "compute-gcd", "compute-lcm", "compute-scroll-into-view", "computeds", "comver-to-semver", "concat", "concat-map", "concat-stream", "concat-with-sourcemaps", "concaveman", "concordance", "concurrently", "condense-newlines", "conf", "confbox", "config", "config-chain", "config-file-ts", "configstore", "confusing-browser-globals", "connect", "connect-flash", "connect-history-api-fallback", "connect-livereload", "connect-mongo", "connect-multiparty", "connect-pg-simple", "connect-redis", "connect-session-knex", "connect-timeout", "connected-react-router", "connection-parse", "consola", "console-browserify", "console-clear", "console-control-strings", "console-grid", "console-log-level", "console-polyfill", "console-stream", "console-table-printer", "console.table", "consolidate", "consolidated-events", "constant-case", "constantinople", "constants-browserify", "construct-style-sheets-polyfill", "constructs", "contains-path", "content-disposition", "content-hash", "content-security-policy-builder", "content-security-policy-parser", "content-tag", "content-type", "content-type-parser", "contentful", "contentful-batch-libs", "contentful-management", "contentful-resolve-response", "contentful-sdk-core", "contenthook", "continuable-cache", "continuation-local-storage", "contra", "conventional-changelog", "conventional-changelog-angular", "conventional-changelog-atom", "conventional-changelog-cli", "conventional-changelog-codemirror", "conventional-changelog-config-spec", "conventional-changelog-conventionalcommits", "conventional-changelog-core", "conventional-changelog-ember", "conventional-changelog-eslint", "conventional-changelog-express", "conventional-changelog-jquery", "conventional-changelog-jshint", "conventional-changelog-preset-loader", "conventional-changelog-writer", "conventional-commit-types", "conventional-commits-filter", "conventional-commits-parser", "conventional-github-releaser", "conventional-recommended-bump", "convert-hrtime", "convert-source-map", "convert-to-spaces", "convex", "convict", "cookie", "cookie-es", "cookie-parser", "cookie-session", "cookie-signature", "cookiejar", "cookies", "cookies-next", "copy", "copy-anything", "copy-concurrently", "copy-descriptor", "copy-dir", "copy-file", "copy-paste", "copy-props", "copy-text-to-clipboard", "copy-to", "copy-to-clipboard", "copy-webpack-plugin", "copyfiles", "core-assert", "core-decorators", "core-js", "core-js-compat", "core-js-pure", "core-object", "core-util-is", "corepack", "cors", "cors-gate", "corser", "cose-base", "cosmiconfig", "cosmiconfig-toml-loader", "cosmiconfig-typescript-loader", "cosmjs-types", "countries-and-timezones", "countries-list", "country-flag-icons", "country-list", "country-regex", "country-state-city", "countup.js", "coveralls", "coz", "cp-cli", "cp-file", "cpr", "cpu-features", "cpx", "cpx2", "cpy", "cpy-cli", "cra-template", "crc", "crc-32", "crc32-stream", "create-ecdh", "create-emotion", "create-error-class", "create-gatsby", "create-hash", "create-hmac", "create-jest", "create-next-app", "create-react-class", "create-react-context", "create-require", "create-vite", "create-wdio", "credit-card-type", "crelt", "critters", "cron", "cron-parser", "cron-schedule", "cron-validator", "croner", "cronstrue", "cropperjs", "cross-argv", "cross-dirname", "cross-env", "cross-fetch", "cross-inspect", "cross-spawn", "cross-spawn-async", "cross-spawn-windows-exe", "cross-var", "cross-zip", "crosspath", "crossvent", "crossws", "crypt", "cryptiles", "crypto", "crypto-browserify", "crypto-hash", "crypto-js", "crypto-random-string", "crypto-randomuuid", "cryptr", "csp_evaluator", "cspell", "cspell-config-lib", "cspell-dictionary", "cspell-gitignore", "cspell-glob", "cspell-grammar", "cspell-io", "cspell-lib", "cspell-trie-lib", "csprng", "csrf", "css", "css-animation", "css-background-parser", "css-blank-pseudo", "css-box-model", "css-box-shadow", "css-color-keywords", "css-color-names", "css-declaration-sorter", "css-font", "css-font-size-keywords", "css-font-stretch-keywords", "css-font-style-keywords", "css-font-weight-keywords", "css-functions-list", "css-global-keywords", "css-gradient-parser", "css-has-pseudo", "css-in-js-utils", "css-jss", "css-line-break", "css-loader", "css-mediaquery", "css-minimizer-webpack-plugin", "css-modules-loader-core", "css-modules-require-hook", "css-mqpacker", "css-parse", "css-prefers-color-scheme", "css-rule-stream", "css-select", "css-select-base-adapter", "css-selector-parser", "css-selector-tokenizer", "css-shorthand-properties", "css-split-webpack-plugin", "css-styled", "css-system-font-keywords", "css-to-mat", "css-to-react-native", "css-to-xpath", "css-tokenize", "css-tree", "css-unit-converter", "css-value", "css-vendor", "css-what", "css.escape", "cssauron", "csscolorparser", "cssdb", "cssesc", "cssfilter", "cssfontparser", "cssjanus", "cssnano", "cssnano-preset-advanced", "cssnano-preset-default", "cssnano-preset-lite", "cssnano-util-get-arguments", "cssnano-util-get-match", "cssnano-util-raw-cache", "cssnano-util-same-parent", "cssnano-utils", "csso", "cssom", "cssstyle", "csstoxpath", "csstype", "csurf", "csv", "csv-generate", "csv-parse", "csv-parser", "csv-stringify", "csv-writer", "csvtojson", "ctype", "cubic2quad", "cucumber", "cucumber-expressions", "cucumber-html-reporter", "cucumber-messages", "cucumber-tag-expressions", "cuid", "cuint", "culori", "culvert", "currency-codes", "currency-symbol-map", "currency.js", "currently-unhandled", "curve25519-js", "custom-error-instance", "custom-event", "custom-event-polyfill", "custom-media-element", "customize-cra", "cva", "cwd", "cwise-compiler", "cycle", "cyclist", "cypress", "cypress-axe", "cypress-file-upload", "cypress-iframe", "cypress-localstorage-commands", "cypress-mochawesome-reporter", "cypress-multi-reporters", "cypress-plugin-tab", "cypress-real-events", "cypress-recurse", "cypress-split", "cypress-terminal-report", "cypress-wait-for-stable-dom", "cypress-wait-until", "cypress-xpath", "cytoscape", "cytoscape-cose-bilkent", "cytoscape-dagre", "cytoscape-fcose", "cz-conventional-changelog", "cz-customizable", "d", "d3", "d3-array", "d3-axis", "d3-binarytree", "d3-brush", "d3-chord", "d3-cloud", "d3-collection", "d3-color", "d3-contour", "d3-delaunay", "d3-dispatch", "d3-drag", "d3-dsv", "d3-ease", "d3-fetch", "d3-force", "d3-force-3d", "d3-format", "d3-geo", "d3-geo-projection", "d3-hexbin", "d3-hierarchy", "d3-interpolate", "d3-interpolate-path", "d3-octree", "d3-path", "d3-polygon", "d3-quadtree", "d3-queue", "d3-random", "d3-sankey", "d3-scale", "d3-scale-chromatic", "d3-selection", "d3-shape", "d3-time", "d3-time-format", "d3-timer", "d3-tip", "d3-transition", "d3-voronoi", "d3-zoom", "dag-map", "dagre", "dagre-d3-es", "daisyui", "damerau-levenshtein", "danger", "dargs", "dash-ast", "dash-video-element", "dashdash", "dasherize", "dashify", "dashjs", "data-uri-to-buffer", "data-urls", "data-view-buffer", "data-view-byte-length", "data-view-byte-offset", "datadog-cdk-constructs-v2", "datadog-lambda-js", "datadog-metrics", "datafire", "dataloader", "datatables.net", "datatables.net-dt", "datauri", "date-and-time", "date-arithmetic", "date-bengali-revised", "date-chinese", "date-easter", "date-fns", "date-fns-jalali", "date-fns-tz", "date-format", "date-holidays", "date-holidays-parser", "date-now", "date-time", "date.js", "dateformat", "dayjs", "db0", "dc-polyfill", "dd-trace", "de-indent", "deasync", "death", "debounce", "debounce-fn", "debounce-promise", "debug", "debug-fabulous", "debug-log", "debuglog", "decache", "decamelize", "decamelize-keys", "decimal.js", "decimal.js-light", "decko", "decode-bmp", "decode-formdata", "decode-ico", "decode-named-character-reference", "decode-uri-component", "decompress", "decompress-response", "decompress-tar", "decompress-tarbz2", "decompress-targz", "decompress-unzip", "decorator-transforms", "dedent", "dedent-js", "deeks", "deep-assign", "deep-copy", "deep-diff", "deep-eql", "deep-equal", "deep-equal-in-any-order", "deep-extend", "deep-for-each", "deep-freeze", "deep-freeze-strict", "deep-is", "deep-object-diff", "deep-rename-keys", "deep-strict-equal", "deepcopy", "deepmerge", "deepmerge-ts", "default-browser", "default-browser-id", "default-compare", "default-gateway", "default-require-extensions", "default-resolution", "default-shell", "default-uid", "default-user-agent", "defaults", "defer-to-connect", "deferred", "deferred-leveldown", "define-data-property", "define-lazy-prop", "define-properties", "define-property", "defined", "defu", "degenerator", "degit", "deglob", "del", "del-cli", "delaunator", "delay", "delayed-stream", "delegate", "delegates", "denodeify", "denque", "density-clustering", "depcheck", "depd", "dependency-check", "dependency-cruiser", "dependency-graph", "dependency-path", "dependency-tree", "deprecated", "deprecated-decorator", "deprecated-react-native-prop-types", "deprecation", "deps-regex", "deps-sort", "dequal", "derequire", "derive-valtio", "des.js", "desandro-matches-selector", "desm", "destr", "destroy", "destroyable-server", "detab", "detect-browser", "detect-element-overflow", "detect-europe-js", "detect-file", "detect-gpu", "detect-indent", "detect-it", "detect-kerning", "detect-libc", "detect-newline", "detect-node", "detect-node-es", "detect-package-manager", "detect-passive-events", "detect-port", "detect-port-alt", "detective", "detective-amd", "detective-cjs", "detective-es6", "detective-less", "detective-postcss", "detective-sass", "detective-scss", "detective-stylus", "detective-typescript", "detective-vue2", "deterministic-object-hash", "detox", "dev-ip", "dev-null", "devalue", "devcert", "devlop", "devtools", "devtools-protocol", "dexie", "dexie-react-hooks", "dezalgo", "dfa", "di", "diacritic", "diacritics", "diagnostic-channel", "diagnostic-channel-publishers", "diagnostics", "diagram-js", "dicer", "didyoumean", "didyoumean2", "diff", "diff-match-patch", "diff-sequences", "diff2html", "diff3", "diffable-html", "diffie-hellman", "difflib", "digest-fetch", "digest-header", "dijkstrajs", "dinero.js", "dingbat-to-unicode", "dir-compare", "dir-glob", "direction", "directory-tree", "dirty-chai", "discontinuous-range", "discord-api-types", "discord.js", "display-notification", "dlv", "dmg-builder", "dnd-core", "dns-equal", "dns-packet", "dns-socket", "dns-txt", "doc-path", "docco", "docdash", "docker-compose", "docker-modem", "dockerfile-ast", "dockerode", "docsearch.js", "docsify-cli", "doctoc", "doctrine", "doctypes", "document.contains", "documentation", "docx", "docx-preview", "docz", "docz-theme-default", "dogapi", "doiuse", "dom-accessibility-api", "dom-align", "dom-converter", "dom-css", "dom-event-types", "dom-helpers", "dom-mutator", "dom-scroll-into-view", "dom-serialize", "dom-serializer", "dom-storage", "dom-to-image", "dom-walk", "dom7", "domain-browser", "domelementtype", "domexception", "domhandler", "domify", "domino", "dommatrix", "dompurify", "domready", "domutils", "dont-sniff-mimetype", "dot", "dot-case", "dot-object", "dot-prop", "dotenv", "dotenv-cli", "dotenv-defaults", "dotenv-expand", "dotenv-flow", "dotenv-webpack", "dotgitignore", "dotignore", "dotprompt", "dottie", "double-ended-queue", "downgrade-root", "downlevel-dts", "download", "download-git-repo", "download-stats", "downloadjs", "downshift", "dox", "dpdm", "dpop", "dprint-node", "draco3d", "draft-js", "draft-js-export-html", "draft-js-utils", "draftjs-to-html", "draftjs-utils", "draggabilly", "dragula", "drange", "draw-svg-path", "dreamopt", "driver.js", "drizzle-kit", "drizzle-orm", "drizzle-zod", "dropzone", "dset", "dtrace-provider", "dts-bundle", "dts-bundle-generator", "dts-generator", "dts-resolver", "dtslint", "dtype", "duck", "duckdb", "dumi", "dunder-proto", "dup", "duplexer", "duplexer2", "duplexer3", "duplexify", "duplicate-package-checker-webpack-plugin", "duration", "dva", "dynamic-dedupe", "e2b", "each-props", "earcut", "eas-cli", "eastasianwidth", "easy-bem", "easy-extender", "easy-stack", "easy-table", "easymde", "eazy-logger", "ebec", "ecc-jsbn", "ecdsa-sig-formatter", "echarts", "echarts-for-react", "eciesjs", "eckles", "ecstatic", "edge-paths", "edge-runtime", "edgedriver", "edit-json-file", "editions", "editor", "editorconfig", "ee-first", "effect", "egg", "egg-bin", "egg-ci", "egg-mock", "eight-colors", "ejs", "ejs-loader", "elastic-apm-node", "elastic-builder", "elasticsearch", "electrodb", "electron", "electron-builder", "electron-builder-squirrel-windows", "electron-context-menu", "electron-css-injector", "electron-devtools-installer", "electron-dl", "electron-installer-debian", "electron-installer-dmg", "electron-is-dev", "electron-log", "electron-packager", "electron-prebuilt", "electron-publish", "electron-squirrel-startup", "electron-store", "electron-to-chromium", "electron-updater", "electron-vite", "electron-winstaller", "elegant-spinner", "element-plus", "element-resize-detector", "element-size", "element-ui", "elementary-circuits-directed-graph", "elementtree", "elkjs", "elliptic", "email-addresses", "email-validator", "ember-ajax", "ember-auto-import", "ember-cli", "ember-cli-app-version", "ember-cli-babel", "ember-cli-content-security-policy", "ember-cli-dependency-checker", "ember-cli-eslint", "ember-cli-github-pages", "ember-cli-htmlbars", "ember-cli-htmlbars-inline-precompile", "ember-cli-ic-ajax", "ember-cli-inject-live-reload", "ember-cli-jshint", "ember-cli-preprocess-registry", "ember-cli-qunit", "ember-cli-release", "ember-cli-sass", "ember-cli-shims", "ember-cli-sri", "ember-cli-string-utils", "ember-cli-template-lint", "ember-cli-terser", "ember-cli-test-loader", "ember-cli-typescript", "ember-cli-uglify", "ember-cli-version-checker", "ember-data", "ember-disable-prototype-extensions", "ember-disable-proxy-controllers", "ember-export-application-global", "ember-load-initializers", "ember-maybe-import-regenerator", "ember-page-title", "ember-qunit", "ember-resolver", "ember-rfc176-data", "ember-source", "ember-source-channel-url", "ember-template-lint", "ember-truth-helpers", "ember-try", "ember-welcome-page", "embla-carousel", "embla-carousel-auto-height", "embla-carousel-auto-scroll", "embla-carousel-autoplay", "embla-carousel-class-names", "embla-carousel-fade", "embla-carousel-react", "embla-carousel-reactive-utils", "embla-carousel-vue", "embla-carousel-wheel-gestures", "emitter-component", "emitter-listener", "emittery", "emmet", "emnapi", "emoji-100", "emoji-datasource", "emoji-mart", "emoji-picker-react", "emoji-regex", "emoji-regex-xs", "emoji-toolkit", "emojibase", "emojibase-data", "emojibase-regex", "emojilib", "emojis-list", "emoticon", "emotion", "emotion-theming", "empathic", "empower-core", "empty-npm-package", "enabled", "encode-registry", "encode-utf8", "encodeurl", "encoding", "encoding-down", "encoding-japanese", "encoding-sniffer", "end-of-stream", "endent", "engine.io", "engine.io-client", "engine.io-parser", "enhance-visitors", "enhanced-resolve", "enquire-js", "enquire.js", "enquirer", "ensure-posix-path", "ent", "entities", "env-ci", "env-cmd", "env-editor", "env-paths", "env-schema", "env-string", "env-var", "env-variable", "envalid", "envify", "envinfo", "environment", "enzyme", "enzyme-adapter-react-15", "enzyme-adapter-react-16", "enzyme-adapter-utils", "enzyme-shallow-equal", "enzyme-to-json", "eol", "eosjs", "err-code", "errlop", "errno", "error", "error-callsites", "error-ex", "error-stack-parser", "error-stack-parser-es", "errorhandler", "errx", "es-abstract", "es-aggregate-error", "es-array-method-boxes-properly", "es-check", "es-cookie", "es-define-property", "es-dev-server", "es-errors", "es-get-iterator", "es-html-parser", "es-iterator-helpers", "es-mime-types", "es-module-lexer", "es-object-atoms", "es-set-tostringtag", "es-shim-unscopables", "es-to-primitive", "es5-ext", "es5-shim", "es6-error", "es6-iterator", "es6-map", "es6-object-assign", "es6-promise", "es6-promisify", "es6-set", "es6-shim", "es6-symbol", "es6-templates", "es6-weak-map", "esast-util-from-estree", "esast-util-from-js", "esbuild", "esbuild-android-64", "esbuild-android-arm64", "esbuild-darwin-64", "esbuild-darwin-arm64", "esbuild-freebsd-64", "esbuild-freebsd-arm64", "esbuild-jest", "esbuild-linux-32", "esbuild-linux-64", "esbuild-linux-arm", "esbuild-linux-arm64", "esbuild-linux-mips64le", "esbuild-linux-ppc64le", "esbuild-linux-riscv64", "esbuild-linux-s390x", "esbuild-loader", "esbuild-netbsd-64", "esbuild-node-externals", "esbuild-openbsd-64", "esbuild-plugin-alias", "esbuild-plugin-copy", "esbuild-plugins-node-modules-polyfill", "esbuild-register", "esbuild-sass-plugin", "esbuild-sunos-64", "esbuild-wasm", "esbuild-windows-32", "esbuild-windows-64", "esbuild-windows-arm64", "escalade", "escape-carriage", "escape-goat", "escape-html", "escape-latex", "escape-string-applescript", "escape-string-regexp", "escodegen", "escope", "esdoc", "esdoc-ecmascript-proposal-plugin", "esdoc-standard-plugin", "eslint", "eslint-ast-utils", "eslint-compat-utils", "eslint-config-airbnb", "eslint-config-airbnb-base", "eslint-config-airbnb-typescript", "eslint-config-ali", "eslint-config-alloy", "eslint-config-ckeditor5", "eslint-config-custom", "eslint-config-defaults", "eslint-config-egg", "eslint-config-elemefe", "eslint-config-expo", "eslint-config-flat-gitignore", "eslint-config-google", "eslint-config-next", "eslint-config-oclif", "eslint-config-oclif-typescript", "eslint-config-prettier", "eslint-config-react", "eslint-config-react-app", "eslint-config-riot", "eslint-config-semistandard", "eslint-config-standard", "eslint-config-standard-jsx", "eslint-config-standard-react", "eslint-config-standard-with-typescript", "eslint-config-taro", "eslint-config-turbo", "eslint-config-universe", "eslint-config-vue", "eslint-config-xo", "eslint-config-xo-react", "eslint-config-xo-space", "eslint-config-xo-typescript", "eslint-define-config", "eslint-doc-generator", "eslint-etc", "eslint-find-rules", "eslint-flat-config-utils", "eslint-formatter-gitlab", "eslint-formatter-pretty", "eslint-friendly-formatter", "eslint-import-context", "eslint-import-resolver-alias", "eslint-import-resolver-babel-module", "eslint-import-resolver-node", "eslint-import-resolver-typescript", "eslint-import-resolver-webpack", "eslint-json-compat-utils", "eslint-loader", "eslint-mdx", "eslint-merge-processors", "eslint-module-utils", "eslint-no-restricted", "eslint-plugin-antfu", "eslint-plugin-astro", "eslint-plugin-ava", "eslint-plugin-babel", "eslint-plugin-boundaries", "eslint-plugin-chai-friendly", "eslint-plugin-check-file", "eslint-plugin-command", "eslint-plugin-compat", "eslint-plugin-css-modules", "eslint-plugin-cypress", "eslint-plugin-deprecation", "eslint-plugin-ember", "eslint-plugin-es", "eslint-plugin-es-x", "eslint-plugin-es5", "eslint-plugin-eslint-comments", "eslint-plugin-eslint-plugin", "eslint-plugin-expo", "eslint-plugin-filenames", "eslint-plugin-flowtype", "eslint-plugin-formatjs", "eslint-plugin-fp", "eslint-plugin-ft-flow", "eslint-plugin-functional", "eslint-plugin-graphql", "eslint-plugin-header", "eslint-plugin-html", "eslint-plugin-i18next", "eslint-plugin-import", "eslint-plugin-import-helpers", "eslint-plugin-import-lite", "eslint-plugin-import-x", "eslint-plugin-jasmine", "eslint-plugin-jest", "eslint-plugin-jest-dom", "eslint-plugin-jest-formatting", "eslint-plugin-jsdoc", "eslint-plugin-json", "eslint-plugin-jsonc", "eslint-plugin-jsx-a11y", "eslint-plugin-lit", "eslint-plugin-local-rules", "eslint-plugin-lodash", "eslint-plugin-markdown", "eslint-plugin-mdx", "eslint-plugin-mocha", "eslint-plugin-n", "eslint-plugin-no-barrel-files", "eslint-plugin-no-null", "eslint-plugin-no-only-tests", "eslint-plugin-no-relative-import-paths", "eslint-plugin-no-unsanitized", "eslint-plugin-no-use-extend-native", "eslint-plugin-node", "eslint-plugin-nuxt", "eslint-plugin-only-warn", "eslint-plugin-optimize-regex", "eslint-plugin-oxlint", "eslint-plugin-perfectionist", "eslint-plugin-playwright", "eslint-plugin-pnpm", "eslint-plugin-prefer-arrow", "eslint-plugin-prefer-arrow-functions", "eslint-plugin-prefer-object-spread", "eslint-plugin-prettier", "eslint-plugin-promise", "eslint-plugin-qunit", "eslint-plugin-react", "eslint-plugin-react-compiler", "eslint-plugin-react-debug", "eslint-plugin-react-dom", "eslint-plugin-react-hooks", "eslint-plugin-react-hooks-extra", "eslint-plugin-react-jsx", "eslint-plugin-react-naming-convention", "eslint-plugin-react-native", "eslint-plugin-react-native-a11y", "eslint-plugin-react-native-globals", "eslint-plugin-react-perf", "eslint-plugin-react-refresh", "eslint-plugin-react-rsc", "eslint-plugin-react-web-api", "eslint-plugin-react-x", "eslint-plugin-regexp", "eslint-plugin-rulesdir", "eslint-plugin-rxjs", "eslint-plugin-security", "eslint-plugin-simple-import-sort", "eslint-plugin-sonarjs", "eslint-plugin-sort-class-members", "eslint-plugin-sort-destructure-keys", "eslint-plugin-sort-imports-es6-autofix", "eslint-plugin-sort-keys-fix", "eslint-plugin-standard", "eslint-plugin-storybook", "eslint-plugin-svelte", "eslint-plugin-svelte3", "eslint-plugin-tailwindcss", "eslint-plugin-testing-library", "eslint-plugin-toml", "eslint-plugin-tsdoc", "eslint-plugin-turbo", "eslint-plugin-typescript", "eslint-plugin-typescript-sort-keys", "eslint-plugin-unicorn", "eslint-plugin-unused-imports", "eslint-plugin-vitest", "eslint-plugin-vue", "eslint-plugin-vue-libs", "eslint-plugin-vuejs-accessibility", "eslint-plugin-yml", "eslint-plugin-you-dont-need-lodash-underscore", "eslint-processor-vue-blocks", "eslint-restricted-globals", "eslint-rspack-plugin", "eslint-rule-composer", "eslint-rule-docs", "eslint-scope", "eslint-snapshot-test", "eslint-template-visitor", "eslint-typegen", "eslint-utils", "eslint-visitor-keys", "eslint-watch", "eslint-webpack-plugin", "esm", "esm-env", "esm-resolve", "esniff", "esno", "espree", "esprima", "esprima-fb", "esprima-next", "espurify", "esquery", "esrap", "esrecurse", "esrever", "essentials", "estraverse", "estraverse-fb", "estree-is-function", "estree-to-babel", "estree-util-attach-comments", "estree-util-build-jsx", "estree-util-is-identifier-name", "estree-util-scope", "estree-util-to-js", "estree-util-value-to-estree", "estree-util-visit", "estree-walker", "esutils", "eta", "etag", "eth-block-tracker", "eth-ens-namehash", "eth-json-rpc-filters", "eth-lib", "eth-query", "eth-rpc-errors", "eth-sig-util", "ethereum-bloom-filters", "ethereum-cryptography", "ethereum-waffle", "ethereumjs-abi", "ethereumjs-tx", "ethereumjs-util", "ethereumjs-wallet", "ethers", "ethjs-unit", "ethjs-util", "ev-emitter", "eval", "event-emitter", "event-lite", "event-pubsub", "event-source-polyfill", "event-stream", "event-target-polyfill", "event-target-shim", "eventemitter-asyncresource", "eventemitter2", "eventemitter3", "eventid", "events", "events-intercept", "events-listener", "events-to-array", "events-universal", "eventsource", "eventsource-parser", "eventsource-polyfill", "evp_bytestokey", "evt", "exa-js", "exact-mirror", "exceljs", "exec-async", "exec-buffer", "exec-sh", "execa", "execall", "executable", "exegesis", "exegesis-express", "exenv", "exeunt", "exif-component", "exif-parser", "exifr", "exit", "exit-hook", "exit-on-epipe", "exit-x", "exorcist", "expand-brackets", "expand-range", "expand-template", "expand-tilde", "expect", "expect-playwright", "expect-puppeteer", "expect-type", "expect-webdriverio", "expect.js", "expo", "expo-apple-authentication", "expo-application", "expo-asset", "expo-audio", "expo-auth-session", "expo-av", "expo-blur", "expo-build-properties", "expo-calendar", "expo-camera", "expo-clipboard", "expo-constants", "expo-crypto", "expo-dev-client", "expo-dev-launcher", "expo-dev-menu", "expo-dev-menu-interface", "expo-device", "expo-doctor", "expo-document-picker", "expo-eas-client", "expo-file-system", "expo-font", "expo-glass-effect", "expo-haptics", "expo-image", "expo-image-loader", "expo-image-manipulator", "expo-image-picker", "expo-intent-launcher", "expo-json-utils", "expo-keep-awake", "expo-linear-gradient", "expo-linking", "expo-local-authentication", "expo-localization", "expo-location", "expo-manifests", "expo-media-library", "expo-module-scripts", "expo-modules-autolinking", "expo-modules-core", "expo-navigation-bar", "expo-network", "expo-notifications", "expo-print", "expo-router", "expo-secure-store", "expo-server", "expo-server-sdk", "expo-sharing", "expo-splash-screen", "expo-sqlite", "expo-status-bar", "expo-store-review", "expo-structured-headers", "expo-symbols", "expo-system-ui", "expo-task-manager", "expo-tracking-transparency", "expo-updates", "expo-updates-interface", "expo-video", "expo-web-browser", "exponential-backoff", "export-to-csv", "exports-loader", "expose-loader", "expr-eval", "expr-eval-fork", "express", "express-async-errors", "express-async-handler", "express-basic-auth", "express-exp", "express-fileupload", "express-graphql", "express-handlebars", "express-http-context", "express-http-proxy", "express-joi-validations", "express-jwt", "express-oauth2-jwt-bearer", "express-openapi-validator", "express-prom-bundle", "express-promise-router", "express-rate-limit", "express-session", "express-unless", "express-urlrewrite", "express-useragent", "express-validator", "express-winston", "express-ws", "expresso", "exsolve", "ext", "ext-list", "ext-name", "extend", "extend-object", "extend-shallow", "extendable-error", "extended-eventsource", "extension-port-stream", "external-editor", "externality", "extglob", "extract-css", "extract-files", "extract-from-css", "extract-loader", "extract-stack", "extract-text-webpack-plugin", "extract-zip", "extrareqp2", "extsprintf", "eyes", "f2elint", "fabric", "facebook-nodejs-business-sdk", "factory.ts", "fake-indexeddb", "fake-xml-http-request", "faker", "falafel", "fancy-canvas", "fancy-log", "farmhash-modern", "fast-base64-decode", "fast-check", "fast-content-type-parse", "fast-copy", "fast-csv", "fast-decode-uri-component", "fast-deep-equal", "fast-diff", "fast-equals", "fast-fifo", "fast-glob", "fast-isnumeric", "fast-json-parse", "fast-json-patch", "fast-json-stable-stringify", "fast-json-stringify", "fast-jwt", "fast-levenshtein", "fast-loops", "fast-memoize", "fast-npm-meta", "fast-png", "fast-printf", "fast-querystring", "fast-redact", "fast-safe-stringify", "fast-sass-loader", "fast-sha256", "fast-shallow-equal", "fast-shuffle", "fast-stable-stringify", "fast-stream-to-buffer", "fast-text-encoding", "fast-unique-numbers", "fast-uri", "fast-url-parser", "fast-wrap-ansi", "fast-xml-builder", "fast-xml-parser", "fastclick", "fastest-levenshtein", "fastest-stable-stringify", "fastestsmallesttextencoderdecoder", "fastfall", "fastify", "fastify-plugin", "fastify-type-provider-zod", "fastify-warning", "fastparallel", "fastparse", "fastq", "fastseries", "father", "father-build", "faucet", "fault", "favicons", "faye", "faye-websocket", "fb-dotslash", "fb-watchman", "fbemitter", "fbjs", "fbjs-css-vars", "fclone", "fd", "fd-package-json", "fd-slicer", "fdir", "feather-icons", "feature-policy", "fecha", "feed", "fengari", "fengari-interop", "fetch", "fetch-blob", "fetch-cookie", "fetch-jsonp", "fetch-mock", "fetch-nodeshim", "fetch-ponyfill", "fetch-retry", "fflate", "ffmpeg-static", "fibers", "figgy-pudding", "figlet", "figures", "file-entry-cache", "file-exists", "file-loader", "file-save", "file-saver", "file-selector", "file-set", "file-source", "file-stream-rotator", "file-sync-cmp", "file-system-cache", "file-type", "file-uri-to-path", "file-url", "filelist", "filemanager-webpack-plugin", "filename-regex", "filename-reserved-regex", "filenamify", "filenamify-url", "fileset", "filesize", "filing-cabinet", "fill-keys", "fill-range", "filter-obj", "filtrex", "final-form", "final-form-arrays", "finalhandler", "find", "find-babel-config", "find-cache-dir", "find-cache-directory", "find-cypress-specs", "find-file-up", "find-git-root", "find-index", "find-my-way", "find-my-way-ts", "find-node-modules", "find-package-json", "find-packages", "find-parent-dir", "find-pkg", "find-process", "find-replace", "find-requires", "find-root", "find-test-names", "find-up", "find-up-simple", "find-versions", "find-workspaces", "find-yarn-workspace-root", "find-yarn-workspace-root2", "findit2", "findup", "findup-sync", "fined", "fingerprint-generator", "finity", "firebase", "firebase-admin", "firebase-functions", "firebase-functions-test", "firebase-tools", "firecrawl", "first-chunk-stream", "first-match", "fishery", "fix-dts-default-cjs-exports", "fixpack", "fixturify", "fixturify-project", "fizzy-ui-utils", "flag-icons", "flagged-respawn", "flags", "flairup", "flat", "flat-cache", "flatbuffers", "flatpickr", "flatstr", "flatted", "flatten", "flatten-vertex-data", "flattie", "flexsearch", "flmngr", "floating-vue", "flora-colossus", "flow", "flow-bin", "flow-copy-source", "flow-enums-runtime", "flow-parser", "flow-remove-types", "flow-typed", "flowbite", "flowbite-datepicker", "fluent-ffmpeg", "flush-promises", "flush-write-stream", "flux", "fn-args", "fn-name", "fn.name", "fnv-plus", "focus-lock", "focus-trap", "focus-trap-react", "focus-visible", "folder-hash", "folder-walker", "follow-redirects", "font-atlas", "font-awesome", "font-measure", "fontace", "fontaine", "fontfaceobserver", "fontkit", "fontless", "for-each", "for-in", "for-own", "force-graph", "foreach", "foreachasync", "foreground-child", "forever", "forever-agent", "fork-stream", "fork-ts-checker-webpack-plugin", "fork-ts-checker-webpack-plugin-alt", "form-data", "form-data-encoder", "form-data-lite", "form-urlencoded", "format", "format-util", "formatio", "formatly", "formdata-node", "formdata-polyfill", "formidable", "formik", "formstream", "forwarded", "forwarded-parse", "fp-ts", "frac", "fraction.js", "fractional-indexing", "fragment-cache", "framebus", "framer-motion", "framesync", "franc", "franc-min", "freeport-async", "fresh", "freshlinks", "friendly-errors-webpack-plugin", "froala-editor", "from", "from2", "fromentries", "front-matter", "fs", "fs-access", "fs-capacitor", "fs-constants", "fs-exists-cached", "fs-exists-sync", "fs-extra", "fs-jetpack", "fs-merger", "fs-minipass", "fs-mkdirp-stream", "fs-monkey", "fs-promise", "fs-readdir-recursive", "fs-tree-diff", "fs-write-stream-atomic", "fs.realpath", "fs2", "fscreen", "fsevents", "fstream", "fstream-ignore", "fsu", "ftp", "ftp-response-parser", "fullname", "fumadocs-core", "fumadocs-mdx", "fumadocs-ui", "function-bind", "function-loop", "function-timeout", "function.name", "function.prototype.name", "functional-red-black-tree", "functions-have-names", "funpermaproxy", "fuse.js", "futoin-hkdf", "fuzzball", "fuzzy", "fuzzy-search", "fuzzysort", "fwd-stream", "fx-runner", "fzf", "g", "galactus", "ganache-cli", "ganache-core", "gar", "gatsby", "gatsby-cli", "gatsby-core-utils", "gatsby-graphiql-explorer", "gatsby-image", "gatsby-legacy-polyfills", "gatsby-link", "gatsby-page-utils", "gatsby-plugin-manifest", "gatsby-plugin-mdx", "gatsby-plugin-page-creator", "gatsby-plugin-react-helmet", "gatsby-plugin-sharp", "gatsby-plugin-typescript", "gatsby-plugin-utils", "gatsby-react-router-scroll", "gatsby-sharp", "gatsby-source-filesystem", "gatsby-transformer-remark", "gatsby-transformer-sharp", "gatsby-worker", "gauge", "gaxios", "gaze", "gcp-metadata", "gcs-resumable-upload", "geckodriver", "geist", "gel", "generate-changelog", "generate-function", "generate-object-property", "generate-password", "generator-function", "generic-names", "generic-pool", "genfun", "genkit", "gensequence", "gensync", "geo-tz", "geobuf", "geoip-lite", "geojson", "geojson-equality", "geojson-equality-ts", "geojson-polygon-self-intersections", "geojson-rbush", "geojson-vt", "geokdbush", "geolib", "geotiff", "gesto", "get-amd-module-type", "get-assigned-identifiers", "get-caller-file", "get-canvas-context", "get-east-asian-width", "get-folder-size", "get-func-name", "get-installed-path", "get-intrinsic", "get-it", "get-node-dimensions", "get-nonce", "get-npm-tarball-url", "get-object", "get-own-enumerable-keys", "get-own-enumerable-property-symbols", "get-package-info", "get-package-type", "get-pixels", "get-pkg-repo", "get-port", "get-port-please", "get-proto", "get-proxy", "get-random-values", "get-ready", "get-set-props", "get-size", "get-source", "get-stdin", "get-stream", "get-symbol-description", "get-them-args", "get-tsconfig", "get-uri", "get-user-locale", "get-value", "getenv", "getobject", "getopts", "getos", "getpass", "gettext-parser", "gh-got", "gh-pages", "gherkin", "gherkin-lint", "ghooks", "gifsicle", "gifwrap", "giget", "git-clone", "git-config-path", "git-cz", "git-describe", "git-diff", "git-hooks-list", "git-last-commit", "git-log-parser", "git-node-fs", "git-raw-commits", "git-remote-origin-url", "git-repo-info", "git-rev-sync", "git-semver-tags", "git-sha1", "git-up", "git-url-parse", "gitbook-cli", "gitconfiglocal", "github", "github-from-package", "github-markdown-css", "github-slugger", "github-url-from-git", "github-username", "gitignore-to-glob", "giturl", "gl-mat4", "gl-matrix", "gl-text", "gl-util", "glamor", "glob", "glob-all", "glob-base", "glob-escape", "glob-parent", "glob-promise", "glob-slash", "glob-slasher", "glob-stream", "glob-to-regex.js", "glob-to-regexp", "glob-watcher", "glob2base", "global", "global-agent", "global-cache", "global-directory", "global-dirs", "global-modules", "global-object", "global-prefix", "global-tunnel-ng", "globalize", "globals", "globalthis", "globalyzer", "globby", "globjoin", "globrex", "globule", "glogg", "glsl-inject-defines", "glsl-noise", "glsl-resolve", "glsl-token-assignments", "glsl-token-defines", "glsl-token-depth", "glsl-token-descope", "glsl-token-inject-block", "glsl-token-properties", "glsl-token-scope", "glsl-token-string", "glsl-token-whitespace-trim", "glsl-tokenizer", "glslify", "glslify-bundle", "glslify-deps", "gluegun", "glur", "gm", "golden-fleece", "gonzales-pe", "goober", "good-listener", "google-artifactregistry-auth", "google-auth-library", "google-auto-auth", "google-closure-compiler", "google-gax", "google-libphonenumber", "google-logging-utils", "google-map-react", "google-p12-pem", "google-proto-files", "google-protobuf", "google-spreadsheet", "googleapis", "googleapis-common", "gopd", "got", "govuk-frontend", "gpt-tokenizer", "gql.tada", "graceful-fs", "graceful-git", "graceful-readlink", "gradient-string", "gradle-to-js", "grammex", "grammy", "grant", "graph-data-structure", "grapheme-splitter", "graphemer", "graphemesplit", "graphiql", "graphlib", "graphmatch", "graphology", "graphology-indices", "graphology-traversal", "graphology-types", "graphology-utils", "graphql", "graphql-compose", "graphql-config", "graphql-depth-limit", "graphql-extensions", "graphql-fields", "graphql-http", "graphql-import", "graphql-jit", "graphql-language-service", "graphql-mapping-template", "graphql-middleware", "graphql-parse-resolve-info", "graphql-playground-html", "graphql-playground-middleware-express", "graphql-query-complexity", "graphql-redis-subscriptions", "graphql-relay", "graphql-request", "graphql-scalars", "graphql-shield", "graphql-sock", "graphql-sse", "graphql-subscriptions", "graphql-tag", "graphql-tools", "graphql-transformer-common", "graphql-type-json", "graphql-upload", "graphql-ws", "graphql-yoga", "graphviz", "gray-matter", "grid-index", "gridstack", "groq-js", "groq-sdk", "grouped-queue", "growl", "growly", "grpc", "grpc-tools", "grunt", "grunt-autoprefixer", "grunt-babel", "grunt-banner", "grunt-browserify", "grunt-bump", "grunt-cli", "grunt-coffeelint", "grunt-concurrent", "grunt-contrib-clean", "grunt-contrib-coffee", "grunt-contrib-compress", "grunt-contrib-concat", "grunt-contrib-connect", "grunt-contrib-copy", "grunt-contrib-cssmin", "grunt-contrib-htmlmin", "grunt-contrib-jasmine", "grunt-contrib-jshint", "grunt-contrib-less", "grunt-contrib-nodeunit", "grunt-contrib-qunit", "grunt-contrib-requirejs", "grunt-contrib-sass", "grunt-contrib-uglify", "grunt-contrib-watch", "grunt-conventional-changelog", "grunt-coveralls", "grunt-env", "grunt-eslint", "grunt-exec", "grunt-gh-pages", "grunt-jsbeautifier", "grunt-jscs", "grunt-jsdoc", "grunt-jsonlint", "grunt-karma", "grunt-known-options", "grunt-legacy-log", "grunt-legacy-log-utils", "grunt-legacy-util", "grunt-mocha", "grunt-mocha-cli", "grunt-mocha-istanbul", "grunt-mocha-test", "grunt-newer", "grunt-notify", "grunt-open", "grunt-postcss", "grunt-release", "grunt-replace", "grunt-sass", "grunt-saucelabs", "grunt-shell", "grunt-simple-mocha", "grunt-text-replace", "grunt-ts", "grunt-webpack", "gsap", "gtoken", "gts", "gud", "guid-typescript", "gulp", "gulp-angular-templatecache", "gulp-autoprefixer", "gulp-babel", "gulp-browserify", "gulp-bump", "gulp-cache", "gulp-cached", "gulp-changed", "gulp-clean", "gulp-clean-css", "gulp-cli", "gulp-coffee", "gulp-coffeelint", "gulp-concat", "gulp-concat-css", "gulp-conflict", "gulp-connect", "gulp-copy", "gulp-coveralls", "gulp-cssmin", "gulp-cssnano", "gulp-csso", "gulp-debug", "gulp-eslint", "gulp-exclude-gitignore", "gulp-file", "gulp-filter", "gulp-flatten", "gulp-format-md", "gulp-gh-pages", "gulp-git", "gulp-gzip", "gulp-header", "gulp-help", "gulp-htmlmin", "gulp-if", "gulp-ignore", "gulp-imagemin", "gulp-inject", "gulp-inline-ng2-template", "gulp-insert", "gulp-install", "gulp-istanbul", "gulp-jade", "gulp-jasmine", "gulp-jscs", "gulp-jsdoc3", "gulp-jshint", "gulp-karma", "gulp-less", "gulp-line-ending-corrector", "gulp-livereload", "gulp-load-plugins", "gulp-match", "gulp-minify", "gulp-minify-css", "gulp-minify-html", "gulp-mocha", "gulp-newer", "gulp-ng-annotate", "gulp-nodemon", "gulp-notify", "gulp-nsp", "gulp-open", "gulp-plumber", "gulp-postcss", "gulp-pug", "gulp-rename", "gulp-replace", "gulp-rev", "gulp-rimraf", "gulp-rollup", "gulp-run", "gulp-sass", "gulp-sequence", "gulp-shell", "gulp-size", "gulp-sort", "gulp-sourcemaps", "gulp-streamify", "gulp-stylelint", "gulp-stylus", "gulp-tag-version", "gulp-tap", "gulp-template", "gulp-terser", "gulp-tslint", "gulp-typedoc", "gulp-typescript", "gulp-uglify", "gulp-uglify-es", "gulp-useref", "gulp-util", "gulp-watch", "gulp-webpack", "gulp-webserver", "gulp-wrap", "gulp-zip", "gulpclass", "gulplog", "gunzip-maybe", "gzip-size", "gzip-size-cli", "h3", "h3-js", "hachure-fill", "hammerjs", "hamt_plus", "handle-thing", "handlebars", "handlebars-loader", "handlebars-utils", "hapi", "happy-dom", "happypack", "har-schema", "har-validator", "hard-rejection", "hard-source-webpack-plugin", "hardhat", "hardhat-abi-exporter", "hardhat-contract-sizer", "hardhat-deploy", "hardhat-gas-reporter", "hardhat-typechain", "harmony-reflect", "has", "has-ansi", "has-bigints", "has-binary", "has-binary2", "has-color", "has-cors", "has-flag", "has-glob", "has-gulplog", "has-hover", "has-own-prop", "has-passive-events", "has-property-descriptors", "has-proto", "has-symbol-support-x", "has-symbols", "has-to-string-tag-x", "has-tostringtag", "has-unicode", "has-value", "has-values", "has-yarn", "hash-base", "hash-for-dep", "hash-it", "hash-stream-validation", "hash-sum", "hash-wasm", "hash.js", "hasha", "hashery", "hashids", "hashlru", "hasown", "hast", "hast-to-hyperscript", "hast-util-embedded", "hast-util-format", "hast-util-from-dom", "hast-util-from-html", "hast-util-from-html-isomorphic", "hast-util-from-parse5", "hast-util-has-property", "hast-util-heading-rank", "hast-util-is-body-ok-link", "hast-util-is-element", "hast-util-minify-whitespace", "hast-util-parse-selector", "hast-util-phrasing", "hast-util-raw", "hast-util-sanitize", "hast-util-select", "hast-util-to-estree", "hast-util-to-html", "hast-util-to-jsx-runtime", "hast-util-to-mdast", "hast-util-to-parse5", "hast-util-to-string", "hast-util-to-text", "hast-util-whitespace", "hastscript", "hat", "hawiah", "hawk", "hbs", "hdb", "hdkey", "hdr-histogram-js", "hdr-histogram-percentiles-obj", "he", "header-case", "header-generator", "headers-polyfill", "headers-utils", "health", "heap", "heap-js", "heatmap.js", "heic-convert", "heic-to", "heic2any", "heimdalljs", "heimdalljs-logger", "helmet", "helmet-crossdomain", "helmet-csp", "help-me", "hermes-compiler", "hermes-estree", "hermes-parser", "hermes-profile-transformer", "hex-color-regex", "hex-rgb", "hex2dec", "hexer", "hexoid", "hey-listen", "hi-base32", "hide-powered-by", "highcharts", "highcharts-react-official", "highland", "highlight-es", "highlight-words", "highlight-words-core", "highlight.js", "highlightjs-vue", "hiredis", "history", "hjson", "hls-video-element", "hls.js", "hmac-drbg", "hoek", "hogan.js", "hoist-non-react-statics", "home-or-tmp", "homebridge", "homedir-polyfill", "hono", "hono-openapi", "hook-std", "hookable", "hooker", "hookified", "hoopy", "hosted-git-info", "hostile", "hot-shots", "hotkeys-js", "hotscript", "howler", "hpack.js", "hpagent", "hpkp", "hsl-regex", "hsl-to-hex", "hsl-to-rgb-for-reals", "hsla-regex", "hsluv", "hsts", "htm", "html-comment-regex", "html-dom-parser", "html-element-attributes", "html-element-map", "html-encoding-sniffer", "html-entities", "html-escaper", "html-loader", "html-minifier", "html-minifier-terser", "html-parse-stringify", "html-react-parser", "html-tag", "html-tags", "html-to-draftjs", "html-to-image", "html-to-react", "html-to-text", "html-tokenize", "html-url-attributes", "html-validate", "html-void-elements", "html-webpack-plugin", "html-whitespace-sensitive-tag-names", "html2canvas", "html2canvas-pro", "html2pdf.js", "html5-qrcode", "htmlencode", "htmlescape", "htmlfy", "htmlnano", "htmlparser2", "http", "http-assert", "http-auth", "http-auth-connect", "http-basic", "http-cache-semantics", "http-call", "http-cookie-agent", "http-deceiver", "http-encoding", "http-errors", "http-graceful-shutdown", "http-headers", "http-https", "http-link-header", "http-parser-js", "http-post-message", "http-proxy", "http-proxy-agent", "http-proxy-middleware", "http-reasons", "http-response-object", "http-server", "http-shutdown", "http-signature", "http-status", "http-status-codes", "http-terminator", "http-z", "http2-client", "http2-proxy", "http2-wrapper", "http_ece", "httpntlm", "httpreq", "https", "https-browserify", "https-localhost", "https-proxy-agent", "httpxy", "hubot", "hubot-test-helper", "human-id", "human-interval", "human-readable-ids", "human-signals", "humanize", "humanize-duration", "humanize-ms", "humanize-number", "humanize-string", "humanize-url", "humps", "husky", "hygen", "hyparquet", "hyperdyperid", "hyperformula", "hyperid", "hyperlinker", "hyperquest", "hyphen", "hyphenate-style-name", "i", "i18n", "i18n-iso-countries", "i18n-js", "i18next", "i18next-browser-languagedetector", "i18next-chained-backend", "i18next-cli", "i18next-fs-backend", "i18next-http-backend", "i18next-http-middleware", "i18next-parser", "i18next-resources-to-backend", "ibantools", "ibm-cloud-sdk-core", "ical-generator", "ical.js", "iceberg-js", "iced-lock", "iconv-lite", "ics", "icss-replace-symbols", "icss-utils", "icu-minify", "idb", "idb-keyval", "identity-obj-proxy", "idna-uts46-hx", "idtoken-verifier", "idx", "ieee754", "iferr", "iframe-resizer", "iframe-resizer-react", "ignore", "ignore-by-default", "ignore-loader", "ignore-styles", "ignore-walk", "image-meta", "image-q", "image-size", "image-ssim", "image-to-base64", "image-webpack-loader", "imagemin", "imagemin-gifsicle", "imagemin-jpegtran", "imagemin-mozjpeg", "imagemin-optipng", "imagemin-pngquant", "imagemin-svgo", "imagesloaded", "imap", "imap-simple", "imapflow", "imask", "img-loader", "immediate", "immer", "immutability-helper", "immutable", "impit", "import-cwd", "import-fresh", "import-from", "import-from-esm", "import-in-the-middle", "import-lazy", "import-local", "import-meta-resolve", "import-modules", "import-without-cache", "imports-loader", "impound", "imsc", "imurmurhash", "in-publish", "indefinite", "indent-string", "index-array-by", "index-to-position", "indexes-of", "indexof", "individual", "inert", "infer-owner", "inferno-vnode-flags", "infima", "inflation", "inflected", "inflection", "inflight", "inherits", "ini", "init-package-json", "inject-loader", "inject-stylesheet", "injection-js", "injectmock", "injectpromise", "ink", "ink-docstrap", "ink-gradient", "ink-link", "ink-select-input", "ink-spinner", "ink-table", "ink-testing-library", "ink-text-input", "ink-use-stdout-dimensions", "inline-css", "inline-source-map", "inline-style-parser", "inline-style-prefixer", "inngest", "inngest-cli", "input-format", "input-otp", "inputmask", "inquirer", "inquirer-autocomplete-prompt", "inquirer-autocomplete-standalone", "inquirer-checkbox-plus-prompt", "insert-css", "insert-module-globals", "inspect-function", "inspect-parameters-declaration", "inspect-with-kind", "install", "install-artifact-from-github", "install-peers-cli", "instantsearch-ui-components", "instantsearch.js", "int53", "int64-buffer", "intelli-espower-loader", "interactjs", "intercom-client", "interface-datastore", "interface-store", "internal-ip", "internal-slot", "internmap", "interpret", "intersection-observer", "intl", "intl-format-cache", "intl-messageformat", "intl-messageformat-parser", "intl-pluralrules", "intl-tel-input", "into-stream", "invariant", "inversify", "invert-kv", "io-ts", "io-ts-reporters", "io-ts-types", "io.appium.settings", "iobuffer", "ionic-angular", "ionicons", "ioredis", "ioredis-mock", "iota-array", "ip", "ip-address", "ip-range-check", "ip-regex", "ip3country", "ipaddr.js", "ipfs-http-client", "ipv6-normalize", "ipx", "iron-session", "iron-webcrypto", "irregular-plurals", "is", "is-absolute", "is-absolute-url", "is-accessor-descriptor", "is-alphabetical", "is-alphanumeric", "is-alphanumerical", "is-any-array", "is-arguments", "is-array-buffer", "is-arrayish", "is-async-function", "is-base64", "is-bigint", "is-binary-path", "is-blob", "is-bluebird", "is-boolean-object", "is-browser", "is-buffer", "is-builtin-module", "is-bun-module", "is-callable", "is-ci", "is-cidr", "is-class-hotfix", "is-color-stop", "is-core-module", "is-data-descriptor", "is-data-view", "is-date-object", "is-decimal", "is-deflate", "is-descriptor", "is-directory", "is-docker", "is-dom", "is-dotfile", "is-electron", "is-empty", "is-equal-shallow", "is-error", "is-es2016-keyword", "is-even", "is-expression", "is-extendable", "is-extglob", "is-file-esm", "is-finalizationregistry", "is-finite", "is-firefox", "is-fullwidth-code-point", "is-function", "is-generator", "is-generator-fn", "is-generator-function", "is-get-set-prop", "is-gif", "is-git-dirty", "is-git-ref-name-valid", "is-glob", "is-gzip", "is-hex-prefixed", "is-hexadecimal", "is-hotkey", "is-html", "is-iexplorer", "is-immutable-type", "is-in-browser", "is-in-ci", "is-in-ssh", "is-inside-container", "is-installed-globally", "is-integer", "is-interactive", "is-invalid-path", "is-ip", "is-jpg", "is-js-type", "is-json", "is-lambda", "is-lite", "is-localhost-ip", "is-lower-case", "is-map", "is-mobile", "is-module", "is-my-ip-valid", "is-my-json-valid", "is-nan", "is-natural-number", "is-negated-glob", "is-negative-zero", "is-network-error", "is-node-process", "is-npm", "is-number", "is-number-like", "is-number-object", "is-obj", "is-obj-prop", "is-object", "is-observable", "is-odd", "is-online", "is-path-cwd", "is-path-in-cwd", "is-path-inside", "is-plain-obj", "is-plain-object", "is-png", "is-port-reachable", "is-posix-bracket", "is-potential-custom-element-name", "is-primitive", "is-promise", "is-property", "is-proto-prop", "is-redirect", "is-reference", "is-regex", "is-regexp", "is-relative", "is-relative-path", "is-relative-url", "is-resolvable", "is-retry-allowed", "is-root", "is-running", "is-scoped", "is-self-closing", "is-set", "is-shared-array-buffer", "is-ssh", "is-standalone-pwa", "is-stream", "is-stream-ended", "is-string", "is-string-blank", "is-subdir", "is-subset", "is-supported-regexp-flag", "is-svg", "is-svg-path", "is-symbol", "is-tar", "is-text-path", "is-touch-device", "is-type", "is-type-of", "is-typed-array", "is-typedarray", "is-unc-path", "is-unicode-supported", "is-upper-case", "is-url", "is-url-superb", "is-utf8", "is-valid-app", "is-valid-domain", "is-valid-glob", "is-valid-path", "is-weakmap", "is-weakref", "is-weakset", "is-what", "is-whitespace", "is-whitespace-character", "is-window", "is-windows", "is-word-character", "is-wsl", "is-yarn-global", "is2", "is64bit", "is_js", "isarray", "isbinaryfile", "isbot", "isemail", "iserror", "isexe", "ismobilejs", "isnumeric", "iso8601-duration", "isobject", "isoformat", "isolated-vm", "isomorphic-dompurify", "isomorphic-fetch", "isomorphic-git", "isomorphic-rslog", "isomorphic-timers-promises", "isomorphic-unfetch", "isomorphic-ws", "isomorphic.js", "isows", "isparta", "isparta-loader", "isstream", "issue-parser", "istanbul", "istanbul-api", "istanbul-harmony", "istanbul-instrumenter-loader", "istanbul-lib-coverage", "istanbul-lib-hook", "istanbul-lib-instrument", "istanbul-lib-processinfo", "istanbul-lib-report", "istanbul-lib-source-maps", "istanbul-reports", "istextorbinary", "isurl", "it-all", "iterall", "iterare", "iterate-iterator", "iterate-object", "iterate-value", "iterator.prototype", "its-fine", "itty-router", "iview", "jackspeak", "jade", "jaeger-client", "jake", "jalaali-js", "japa", "jasmine", "jasmine-ajax", "jasmine-core", "jasmine-node", "jasmine-reporters", "jasmine-spec-reporter", "jasmine-ts", "jasminewd2", "java-invoke-local", "java-parser", "java-properties", "javascript-natural-sort", "javascript-obfuscator", "javascript-stringify", "jay-peg", "jayson", "jest", "jest-axe", "jest-canvas-mock", "jest-changed-files", "jest-circus", "jest-cli", "jest-config", "jest-coverage-badges", "jest-css-modules", "jest-date-mock", "jest-dev-server", "jest-diff", "jest-docblock", "jest-dom", "jest-each", "jest-environment-emit", "jest-environment-jsdom", "jest-environment-jsdom-fourteen", "jest-environment-jsdom-sixteen", "jest-environment-node", "jest-enzyme", "jest-expect-message", "jest-expo", "jest-extended", "jest-fail-on-console", "jest-fetch-mock", "jest-fixed-jsdom", "jest-get-type", "jest-haste-map", "jest-html-reporter", "jest-html-reporters", "jest-image-snapshot", "jest-in-case", "jest-jasmine2", "jest-junit", "jest-leak-detector", "jest-localstorage-mock", "jest-matcher-utils", "jest-message-util", "jest-mock", "jest-mock-extended", "jest-playwright-preset", "jest-pnp-resolver", "jest-preset-angular", "jest-preset-stylelint", "jest-process-manager", "jest-puppeteer", "jest-regex-util", "jest-resolve", "jest-resolve-dependencies", "jest-runner", "jest-runtime", "jest-serializer", "jest-serializer-html", "jest-serializer-vue", "jest-silent-reporter", "jest-snapshot", "jest-sonar-reporter", "jest-specific-snapshot", "jest-styled-components", "jest-transform-stub", "jest-util", "jest-validate", "jest-watch-select-projects", "jest-watch-typeahead", "jest-watcher", "jest-websocket-mock", "jest-when", "jest-worker", "jetifier", "jimp", "jimp-compact", "jison", "jit-grunt", "jiti", "jju", "jks-js", "jmespath", "joi", "join-component", "join-path", "jose", "jotai", "jotai-family", "joycon", "jpeg-exif", "jpeg-js", "jpegtran-bin", "jquery", "jquery-mousewheel", "jquery-ui", "jquery-ujs", "js-base64", "js-beautify", "js-binary-schema-parser", "js-cookie", "js-file-download", "js-git", "js-levenshtein", "js-library-detector", "js-md4", "js-md5", "js-message", "js-queue", "js-sdsl", "js-sha1", "js-sha256", "js-sha3", "js-sha512", "js-string-escape", "js-stringify", "js-tiktoken", "js-tokens", "js-types", "js-xxhash", "js-yaml", "js2xmlparser", "js2xmlparser2", "jsan", "jsbarcode", "jsbi", "jsbn", "jsc-android", "jsc-safe-url", "jschardet", "jscodeshift", "jscoverage", "jscpd", "jscpd-sarif-reporter", "jscs", "jsdoc", "jsdoc-api", "jsdoc-babel", "jsdoc-to-markdown", "jsdoc-type-pratt-parser", "jsdoctypeparser", "jsdom", "jsdom-global", "jsencrypt", "jsep", "jsesc", "jsforce", "jsftp", "jshint", "jshint-stylish", "jsii", "jsii-diff", "jsii-docgen", "jsii-pacmak", "jsii-reflect", "jsii-rosetta", "jslint", "json", "json-2-csv", "json-bigint", "json-bignum", "json-buffer", "json-colorizer", "json-cycle", "json-diff", "json-diff-ts", "json-dup-key-validator", "json-edit-react", "json-lexer", "json-loader", "json-logic-js", "json-merge-patch", "json-parse-better-errors", "json-parse-even-better-errors", "json-parse-helpfulerror", "json-pointer", "json-ptr", "json-query", "json-refs", "json-rpc-engine", "json-rpc-random-id", "json-rules-engine", "json-schema", "json-schema-compare", "json-schema-deref-sync", "json-schema-faker", "json-schema-library", "json-schema-merge-allof", "json-schema-migrate", "json-schema-ref-parser", "json-schema-ref-resolver", "json-schema-resolver", "json-schema-to-ts", "json-schema-to-typescript", "json-schema-to-typescript-lite", "json-schema-to-zod", "json-schema-traverse", "json-schema-typed", "json-schema-walker", "json-server", "json-source-map", "json-stable-stringify", "json-stable-stringify-without-jsonify", "json-stream-stringify", "json-stringify-deterministic", "json-stringify-nice", "json-stringify-pretty-compact", "json-stringify-safe", "json-templater", "json-to-ast", "json-to-pretty-yaml", "json-with-bigint", "json11", "json2csv", "json2mq", "json3", "json5", "jsonata", "jsonc-eslint-parser", "jsonc-parser", "jsondiffpatch", "jsoneditor", "jsonexport", "jsonfile", "jsonify", "jsonld", "jsonlines", "jsonlint", "jsonml.js", "jsonp", "jsonparse", "jsonpath", "jsonpath-plus", "jsonpointer", "jsonpointer.js", "jsonrepair", "jsonschema", "jsonstream-next", "jsonwebtoken", "jsox", "jspdf", "jspdf-autotable", "jspm", "jsprim", "jsqr", "jsrsasign", "jss", "jss-plugin-camel-case", "jss-plugin-compose", "jss-plugin-default-unit", "jss-plugin-expand", "jss-plugin-extend", "jss-plugin-global", "jss-plugin-nested", "jss-plugin-props-sort", "jss-plugin-rule-value-function", "jss-plugin-rule-value-observable", "jss-plugin-template", "jss-plugin-vendor-prefixer", "jss-preset-default", "jssha", "jstat", "jstransform", "jstransformer", "jsts", "jsx-ast-utils", "jsx-ast-utils-x", "jsx-loader", "jszip", "juice", "jump.js", "junit-report-builder", "junit-report-merger", "junk", "just-bash", "just-clone", "just-curry-it", "just-debounce", "just-diff", "just-diff-apply", "just-extend", "jwa", "jwk-to-pem", "jwks-rsa", "jws", "jwt-decode", "jwt-simple", "kafkajs", "kareem", "karma", "karma-babel-preprocessor", "karma-browserify", "karma-browserstack-launcher", "karma-chai", "karma-chai-sinon", "karma-chai-spies", "karma-chrome-launcher", "karma-cli", "karma-coffee-preprocessor", "karma-coverage", "karma-coverage-istanbul-reporter", "karma-coveralls", "karma-detect-browsers", "karma-edge-launcher", "karma-env-preprocessor", "karma-firefox-launcher", "karma-html-reporter", "karma-html2js-preprocessor", "karma-ie-launcher", "karma-jasmine", "karma-jasmine-html-reporter", "karma-junit-reporter", "karma-mocha", "karma-mocha-reporter", "karma-opera-launcher", "karma-phantomjs-launcher", "karma-phantomjs-shim", "karma-qunit", "karma-remap-coverage", "karma-remap-istanbul", "karma-requirejs", "karma-rollup-preprocessor", "karma-safari-launcher", "karma-sauce-launcher", "karma-script-launcher", "karma-sinon", "karma-sinon-chai", "karma-source-map-support", "karma-sourcemap-loader", "karma-spec-reporter", "karma-typescript", "karma-webpack", "katex", "kdbush", "kebab-case", "keccak", "keen-slider", "keep-func-props", "kew", "keyboard-key", "keyborg", "keychain", "keycharm", "keycloak-js", "keycode", "keygrip", "keymirror", "keypress", "keytar", "keyv", "keyvaluestorage-interface", "khroma", "kill-port", "killable", "kind-of", "kinesis-local", "klaw", "klaw-sync", "kleur", "klona", "knex", "knip", "knitwork", "known-css-properties", "knuth-shuffle", "knuth-shuffle-seeded", "koa", "koa-body", "koa-bodyparser", "koa-compose", "koa-compress", "koa-convert", "koa-etag", "koa-helmet", "koa-ip", "koa-is-json", "koa-logger", "koa-morgan", "koa-mount", "koa-passport", "koa-range", "koa-router", "koa-send", "koa-session", "koa-static", "koa-views", "koalas", "koffi", "kolorist", "konva", "ksuid", "ktx-parse", "kuler", "ky", "ky-universal", "kysely", "lab", "labeled-stream-splicer", "lambda-local", "lambda-runtimes", "lan-network", "langchain", "langfuse", "langfuse-core", "langium", "langsmith", "language-subtag-registry", "language-tags", "laravel-echo", "laravel-mix", "laravel-vite-plugin", "last-call-webpack-plugin", "last-run", "latest-version", "launch-editor", "launch-editor-middleware", "launchdarkly-eventsource", "launchdarkly-js-client-sdk", "launchdarkly-js-sdk-common", "launchdarkly-node-server-sdk", "launchdarkly-react-client-sdk", "launder", "layout-base", "lazy", "lazy-ass", "lazy-cache", "lazy-universal-dotenv", "lazy-val", "lazypipe", "lazystream", "lcid", "lcov-parse", "ldapjs", "leac", "lead", "leaflet", "leaflet-draw", "leaflet.markercluster", "leb", "left-pad", "lefthook", "lefthook-linux-x64", "legacy-javascript", "lenis", "lerc", "lerna", "less", "less-loader", "less-plugin-autoprefix", "less-plugin-clean-css", "less-plugin-npm-import", "less-plugin-sass2less", "less-vars-to-js", "leva", "level", "level-blobs", "level-codec", "level-concat-iterator", "level-errors", "level-filesystem", "level-fix-range", "level-hooks", "level-iterator-stream", "level-js", "level-packager", "level-peek", "level-sublevel", "level-supports", "leveldown", "levelup", "leven", "levenary", "levenshtein-edit-distance", "levn", "lexical", "li", "lib0", "libbase64", "libmime", "libnpmaccess", "libnpmconfig", "libnpmdiff", "libnpmexec", "libnpmfund", "libnpmhook", "libnpmorg", "libnpmpack", "libnpmpublish", "libnpmsearch", "libnpmteam", "libnpmversion", "libpg-query", "libphonenumber-js", "libqp", "library.min.js", "libsodium", "libsodium-sumo", "libsodium-wrappers", "libsodium-wrappers-sumo", "libsql", "libxmljs", "libxmljs2", "license-checker", "license-webpack-plugin", "lie", "lifecycle-utils", "liftoff", "liftup", "light-my-request", "lighthouse", "lighthouse-logger", "lighthouse-stack-packs", "lightningcss", "lightningcss-android-arm64", "lightningcss-darwin-arm64", "lightningcss-darwin-x64", "lightningcss-freebsd-x64", "lightningcss-linux-arm-gnueabihf", "lightningcss-linux-arm64-gnu", "lightningcss-linux-arm64-musl", "lightningcss-linux-x64-gnu", "lightningcss-linux-x64-musl", "lightningcss-win32-arm64-msvc", "lightningcss-win32-x64-msvc", "lightweight-charts", "lil-http-terminator", "lilconfig", "limax", "limiter", "line-column", "line-height", "linebreak", "lineclip", "lines-and-columns", "link-preview-js", "linkedom", "linkify-html", "linkify-it", "linkify-react", "linkifyjs", "lint-staged", "liquid-json", "liquidjs", "list-stylesheets", "listenercount", "listhen", "listr", "listr-silent-renderer", "listr-update-renderer", "listr-verbose-renderer", "listr2", "lit", "lit-element", "lit-html", "lite-server", "little-state-machine", "live-server", "livekit-client", "livereload", "livereload-js", "lmdb", "load-bmfont", "load-esm", "load-grunt-config", "load-grunt-tasks", "load-json-file", "load-plugin", "load-script", "load-tsconfig", "load-yaml-file", "loader-fs-cache", "loader-runner", "loader-utils", "loader.js", "loadjs", "local-pkg", "localforage", "localtunnel", "locate-app", "locate-character", "locate-path", "lock", "lockfile", "lockfile-lint", "lockfile-lint-api", "locutus", "lodash", "lodash-es", "lodash-unified", "lodash-webpack-plugin", "lodash._arraycopy", "lodash._arrayeach", "lodash._baseassign", "lodash._basebind", "lodash._baseclone", "lodash._basecopy", "lodash._basecreate", "lodash._basecreatewrapper", "lodash._baseflatten", "lodash._basefor", "lodash._baseisequal", "lodash._baseiteratee", "lodash._basetostring", "lodash._baseuniq", "lodash._basevalues", "lodash._bindcallback", "lodash._createassigner", "lodash._createset", "lodash._createwrapper", "lodash._getnative", "lodash._isiterateecall", "lodash._isnative", "lodash._objecttypes", "lodash._reescape", "lodash._reevaluate", "lodash._reinterpolate", "lodash._root", "lodash._setbinddata", "lodash._shimkeys", "lodash._slice", "lodash._stringtopath", "lodash.assign", "lodash.assignin", "lodash.bind", "lodash.camelcase", "lodash.capitalize", "lodash.castarray", "lodash.chunk", "lodash.clamp", "lodash.clone", "lodash.clonedeep", "lodash.clonedeepwith", "lodash.compact", "lodash.create", "lodash.curry", "lodash.debounce", "lodash.deburr", "lodash.defaults", "lodash.defaultsdeep", "lodash.difference", "lodash.escape", "lodash.escaperegexp", "lodash.every", "lodash.filter", "lodash.find", "lodash.flatmap", "lodash.flatten", "lodash.flattendeep", "lodash.flow", "lodash.foreach", "lodash.forown", "lodash.get", "lodash.groupby", "lodash.has", "lodash.identity", "lodash.includes", "lodash.intersection", "lodash.invokemap", "lodash.isarguments", "lodash.isarray", "lodash.isboolean", "lodash.isempty", "lodash.isequal", "lodash.isequalwith", "lodash.iserror", "lodash.isfinite", "lodash.isfunction", "lodash.isinteger", "lodash.ismatch", "lodash.isnil", "lodash.isnumber", "lodash.isobject", "lodash.isplainobject", "lodash.isstring", "lodash.istypedarray", "lodash.isundefined", "lodash.kebabcase", "lodash.keys", "lodash.keysin", "lodash.last", "lodash.lowercase", "lodash.map", "lodash.mapvalues", "lodash.maxby", "lodash.memoize", "lodash.merge", "lodash.mergewith", "lodash.noop", "lodash.omit", "lodash.omitby", "lodash.once", "lodash.orderby", "lodash.pad", "lodash.padend", "lodash.padstart", "lodash.pick", "lodash.pickby", "lodash.range", "lodash.reduce", "lodash.reject", "lodash.restparam", "lodash.samplesize", "lodash.set", "lodash.snakecase", "lodash.some", "lodash.sortby", "lodash.startcase", "lodash.startswith", "lodash.support", "lodash.tail", "lodash.template", "lodash.templatesettings", "lodash.throttle", "lodash.toarray", "lodash.topath", "lodash.toupper", "lodash.transform", "lodash.truncate", "lodash.unescape", "lodash.union", "lodash.uniq", "lodash.uniqby", "lodash.uniqueid", "lodash.uniqwith", "lodash.upperfirst", "lodash.values", "lodash.without", "lodash.xorby", "lodash.zip", "log", "log-driver", "log-node", "log-ok", "log-process-errors", "log-symbols", "log-update", "log-utils", "log4js", "logalot", "logform", "logkitty", "loglevel", "loglevel-colored-level-prefix", "loglevel-plugin-prefix", "loglevelnext", "logrocket", "lokijs", "lolex", "long", "long-timeout", "longest", "longest-streak", "look-it-up", "lookup-closest-locale", "loopback", "loose-envify", "lop", "lorem-ipsum", "lossless-json", "lottie-react", "lottie-react-native", "lottie-web", "loud-rejection", "loupe", "lovable-tagger", "lowdb", "lower-case", "lower-case-first", "lowercase-keys", "lowlight", "lpad-align", "lru-cache", "lru-memoizer", "lru-queue", "lru.min", "lru_map", "lsofi", "ltgt", "lucide-react", "lucide-react-native", "lucide-vue-next", "lunr", "lunr-languages", "luxon", "lz-string", "lz-utils", "lz4", "m3u8-parser", "maath", "macaddress", "macos-release", "madge", "magic-bytes.js", "magic-regexp", "magic-string", "magic-string-ast", "magicast", "magicli", "mailchecker", "mailcomposer", "mailgun.js", "mailparser", "mailslurp-client", "mailsplit", "make-cancellable-promise", "make-dir", "make-error", "make-error-cause", "make-event-props", "make-fetch-happen", "make-iterator", "make-plural", "make-synchronized", "makeerror", "mamacro", "mammoth", "manage-path", "many-keys-map", "map-age-cleaner", "map-cache", "map-limit", "map-obj", "map-or-similar", "map-stream", "map-visit", "mapbox-gl", "mapbox-to-css-font", "mapcap", "maplibre-gl", "mappersmith", "mariadb", "mark.js", "markdown", "markdown-escape", "markdown-escapes", "markdown-extensions", "markdown-it", "markdown-it-abbr", "markdown-it-anchor", "markdown-it-chain", "markdown-it-container", "markdown-it-deflist", "markdown-it-emoji", "markdown-it-footnote", "markdown-it-mark", "markdown-it-sub", "markdown-it-sup", "markdown-it-task-lists", "markdown-loader", "markdown-table", "markdown-to-jsx", "markdown-toc", "markdownlint", "markdownlint-cli", "markdownlint-cli2", "markdownlint-cli2-formatter-default", "markdownlint-micromark", "markdownlint-rule-helpers", "marked", "marked-terminal", "marky", "martinez-polygon-clipping", "maska", "masonry-layout", "mastra", "match-sorter", "matchdep", "matcher", "matcher-collection", "matchit", "matchmediaquery", "material-colors", "material-design-icons", "material-icons", "material-react-table", "material-symbols", "material-ui", "material-ui-popup-state", "math-expression-evaluator", "math-interval-parser", "math-intrinsics", "math-log2", "math-random", "mathjax-full", "mathjs", "mathml-tag-names", "matrix-events-sdk", "matter-js", "maximatch", "maxmin", "maxmind", "maxstache", "mcp-handler", "mcp-proxy", "mcp-remote", "md-to-react-email", "md5", "md5-file", "md5-hex", "md5-o-matic", "md5.js", "md5hex", "mdast", "mdast-add-list-metadata", "mdast-comment-marker", "mdast-squeeze-paragraphs", "mdast-util-compact", "mdast-util-definitions", "mdast-util-directive", "mdast-util-find-and-replace", "mdast-util-footnote", "mdast-util-from-markdown", "mdast-util-frontmatter", "mdast-util-gfm", "mdast-util-gfm-autolink-literal", "mdast-util-gfm-footnote", "mdast-util-gfm-strikethrough", "mdast-util-gfm-table", "mdast-util-gfm-task-list-item", "mdast-util-math", "mdast-util-mdx", "mdast-util-mdx-expression", "mdast-util-mdx-jsx", "mdast-util-mdxjs-esm", "mdast-util-newline-to-break", "mdast-util-phrasing", "mdast-util-to-hast", "mdast-util-to-markdown", "mdast-util-to-string", "mdast-util-toc", "mdn-data", "mdurl", "meant", "measured-core", "measured-reporting", "media-chrome", "media-engine", "media-query-parser", "media-tracks", "media-typer", "mediabunny", "medium-zoom", "meilisearch", "mem", "mem-fs", "mem-fs-editor", "memdown", "memfs", "memfs-or-file-map-to-github-branch", "memjs", "memoirist", "memoize", "memoize-one", "memoizee", "memoizerific", "memory-cache", "memory-fs", "memory-pager", "memory-streams", "memorystream", "mendoza", "mensch", "meow", "merge", "merge-anything", "merge-class-names", "merge-deep", "merge-descriptors", "merge-options", "merge-refs", "merge-source-map", "merge-stream", "merge-trees", "merge-value", "merge2", "mergexml", "meriyah", "mermaid", "meros", "mersenne-twister", "meshline", "meshoptimizer", "messageformat", "messageformat-formatters", "messageformat-parser", "metalsmith", "metaviewport-parser", "method-override", "methods", "metro", "metro-babel-transformer", "metro-cache", "metro-cache-key", "metro-config", "metro-core", "metro-file-map", "metro-inspector-proxy", "metro-minify-terser", "metro-minify-uglify", "metro-react-native-babel-preset", "metro-react-native-babel-transformer", "metro-resolver", "metro-runtime", "metro-source-map", "metro-symbolicate", "metro-transform-plugins", "metro-transform-worker", "mgrs", "mhchemparser", "micro", "micro-api-client", "micro-ftch", "micro-memoize", "microbuffer", "microbundle", "microbundle-crl", "microdiff", "microevent.ts", "micromark", "micromark-core-commonmark", "micromark-extension-cjk-friendly", "micromark-extension-cjk-friendly-gfm-strikethrough", "micromark-extension-cjk-friendly-util", "micromark-extension-directive", "micromark-extension-footnote", "micromark-extension-frontmatter", "micromark-extension-gfm", "micromark-extension-gfm-autolink-literal", "micromark-extension-gfm-footnote", "micromark-extension-gfm-strikethrough", "micromark-extension-gfm-table", "micromark-extension-gfm-tagfilter", "micromark-extension-gfm-task-list-item", "micromark-extension-math", "micromark-extension-mdx-expression", "micromark-extension-mdx-jsx", "micromark-extension-mdx-md", "micromark-extension-mdxjs", "micromark-extension-mdxjs-esm", "micromark-factory-destination", "micromark-factory-label", "micromark-factory-mdx-expression", "micromark-factory-space", "micromark-factory-title", "micromark-factory-whitespace", "micromark-util-character", "micromark-util-chunked", "micromark-util-classify-character", "micromark-util-combine-extensions", "micromark-util-decode-numeric-character-reference", "micromark-util-decode-string", "micromark-util-encode", "micromark-util-events-to-acorn", "micromark-util-html-tag-name", "micromark-util-normalize-identifier", "micromark-util-resolve-all", "micromark-util-sanitize-uri", "micromark-util-subtokenize", "micromark-util-symbol", "micromark-util-types", "micromatch", "microseconds", "microsoft-cognitiveservices-speech-sdk", "microtime", "migrate-mongo", "miller-rabin", "mime", "mime-db", "mime-format", "mime-match", "mime-types", "mimer", "mimetext", "mimic-fn", "mimic-function", "mimic-response", "min-dash", "min-document", "min-dom", "min-indent", "minami", "mingo", "mini-create-react-context", "mini-css-extract-plugin", "mini-svg-data-uri", "miniflare", "minify", "minim", "minimal-polyfills", "minimalistic-assert", "minimalistic-crypto-utils", "minimatch", "minimist", "minimist-options", "minimisted", "minio", "minipass", "minipass-collect", "minipass-fetch", "minipass-flush", "minipass-json-stream", "minipass-pipeline", "minipass-sized", "miniprogram-api-typings", "miniprogram-simulate", "minisearch", "minizlib", "mipd", "miragejs", "mississippi", "mitata", "mitt", "mixin-deep", "mixin-object", "mixme", "mixpanel", "mixpanel-browser", "mixwith", "mj-context-menu", "mjml", "mjml-accordion", "mjml-body", "mjml-button", "mjml-carousel", "mjml-cli", "mjml-column", "mjml-core", "mjml-divider", "mjml-group", "mjml-head", "mjml-head-attributes", "mjml-head-breakpoint", "mjml-head-font", "mjml-head-html-attributes", "mjml-head-preview", "mjml-head-style", "mjml-head-title", "mjml-hero", "mjml-image", "mjml-migrate", "mjml-navbar", "mjml-parser-xml", "mjml-preset-core", "mjml-raw", "mjml-section", "mjml-social", "mjml-spacer", "mjml-table", "mjml-text", "mjml-validator", "mjml-wrapper", "mjolnir.js", "mkcert", "mkdirp", "mkdirp-classic", "mkdirp-infer-owner", "mkdirp-promise", "mktemp", "ml-array-max", "ml-array-min", "ml-array-rescale", "ml-distance-euclidean", "ml-matrix", "ml-spectra-processing", "mlly", "mmdb-lib", "mnemonist", "mobile-detect", "mobx", "mobx-react", "mobx-react-lite", "mobx-utils", "mocha", "mocha-istanbul", "mocha-jsdom", "mocha-junit-reporter", "mocha-lcov-reporter", "mocha-loader", "mocha-multi-reporters", "mocha-phantomjs", "mocha-sinon", "mocha-suppress-logs", "mocha-typescript", "mocha-webpack", "mochawesome", "mochawesome-merge", "mochawesome-report-generator", "mock-fs", "mock-property", "mock-require", "mock-socket", "mockdate", "mocked-exports", "mockery", "mockjs", "mockttp", "modern-ahocorasick", "modern-normalize", "modern-screenshot", "modify-filename", "modify-values", "module-alias", "module-definition", "module-deps", "module-details-from-path", "module-lookup-amd", "module-not-found-error", "module-replacements", "moize", "moment", "moment-duration-format", "moment-locales-webpack-plugin", "moment-range", "moment-timezone", "monaco-editor", "monaco-editor-webpack-plugin", "monaco-graphql", "monaco-jsx-highlighter", "monaco-types", "mongodb", "mongodb-connection-string-url", "mongodb-memory-server", "mongodb-memory-server-core", "mongodb-uri", "mongoose", "mongoose-legacy-pluralize", "monitor-event-loop-delay", "monkeypatch", "monocart-coverage-reports", "monocart-locator", "monocart-reporter", "monocle-ts", "moo", "moo-color", "morgan", "morphdom", "moti", "motion", "motion-dom", "motion-utils", "mouse-change", "mouse-event", "mouse-event-offset", "mouse-wheel", "mousetrap", "mout", "move-concurrently", "move-file", "mozjpeg", "mpath", "mpd-parser", "mpg123-decoder", "mqtt", "mqtt-packet", "mquery", "mri", "mrmime", "ms", "msal", "msgpack-lite", "msgpackr", "msgpackr-extract", "mssql", "msw", "msw-storybook-addon", "muggle-string", "multer", "multer-s3", "multi-sort-stream", "multibase", "multicast-dns", "multicast-dns-service-types", "multicodec", "multiformats", "multihashes", "multimap", "multimatch", "multiparty", "multipasta", "multipipe", "multiple-cucumber-html-reporter", "multistream", "multitars", "murmurhash", "murmurhash-js", "murmurhash3js", "music-metadata", "must", "mustache", "mutation-server-protocol", "mutation-testing-elements", "mutation-testing-metrics", "mutation-testing-report-schema", "mutationobserver-shim", "mutative", "mute-stdout", "mute-stream", "mutexify", "mux-embed", "mux.js", "mv", "mylas", "mysql", "mysql2", "mz", "n", "n8ao", "n8n-core", "n8n-nodes-evolution-api", "n8n-workflow", "named-placeholders", "namespace-emitter", "nan", "nano-css", "nano-json-stream-parser", "nano-memoize", "nano-pubsub", "nano-spawn", "nano-time", "nanoassert", "nanoclone", "nanocolors", "nanoevents", "nanoid", "nanomatch", "nanopop", "nanospinner", "nanostores", "nanotar", "napi-build-utils", "napi-macros", "napi-postinstall", "napi-wasm", "native-duplexpair", "native-promise-only", "native-request", "native-run", "native-url", "natives", "nativewind", "nats", "natural", "natural-compare", "natural-compare-lite", "natural-orderby", "ncjsm", "nconf", "ncp", "ndarray", "ndarray-ops", "ndarray-pack", "ndarray-pixels", "ndjson", "nearley", "nedb", "needle", "negotiator", "neo-async", "neo4j-driver", "neo4j-driver-bolt-connection", "neo4j-driver-core", "neotraverse", "nerf-dart", "nest-commander", "nest-winston", "nested-error-stacks", "nestjs-cls", "nestjs-i18n", "nestjs-pino", "net", "netlify", "netlify-cli", "netlify-redirector", "netmask", "neverthrow", "new-date", "new-find-package-json", "new-github-release-url", "newman", "newman-reporter-htmlextra", "newrelic", "newtype-ts", "next", "next-auth", "next-i18next", "next-intl", "next-intl-swc-plugin-extractor", "next-line", "next-mdx-remote", "next-pwa", "next-router-mock", "next-runtime-env", "next-seo", "next-sitemap", "next-themes", "next-tick", "next-transpile-modules", "nextgen-events", "nextjs-toploader", "ng-mocks", "ng-packagr", "ng2-charts", "ng2-pdf-viewer", "ngeohash", "ngraph.events", "ngraph.graph", "ngrok", "ngx-bootstrap", "ngx-build-plus", "ngx-color-picker", "ngx-cookie-service", "ngx-infinite-scroll", "ngx-markdown", "ngx-mask", "ngx-quill", "ngx-toastr", "nib", "nice-grpc", "nice-grpc-client-middleware-retry", "nice-grpc-common", "nice-napi", "nice-try", "nightmare", "nightwatch", "nimma", "nise", "nitro", "nitropack", "njwt", "nkeys.js", "nlcst-to-string", "no-case", "nocache", "nock", "node", "node-abi", "node-abort-controller", "node-addon-api", "node-api-headers", "node-api-version", "node-bin-setup", "node-bitmap", "node-cache", "node-cleanup", "node-cmd", "node-cron", "node-dir", "node-domexception", "node-downloader-helper", "node-edge-tts", "node-emoji", "node-ensure", "node-environment-flags", "node-exports-info", "node-fetch", "node-fetch-commonjs", "node-fetch-h2", "node-fetch-native", "node-fetch-npm", "node-forge", "node-gyp", "node-gyp-build", "node-gyp-build-optional-packages", "node-hex", "node-html-markdown", "node-html-parser", "node-int64", "node-ipc", "node-jose", "node-libs-browser", "node-llama-cpp", "node-loader", "node-localstorage", "node-machine-id", "node-match-path", "node-mock-http", "node-mocks-http", "node-modules-regexp", "node-nats-streaming", "node-notifier", "node-oauth1", "node-object-hash", "node-persist", "node-pg-migrate", "node-plop", "node-polyfill-webpack-plugin", "node-polyglot", "node-pre-gyp", "node-preload", "node-pty", "node-readfiles", "node-red", "node-red-node-test-helper", "node-releases", "node-request-interceptor", "node-rsa", "node-sarif-builder", "node-sass", "node-sass-chokidar", "node-sass-tilde-importer", "node-schedule", "node-simctl", "node-source-walk", "node-sql-parser", "node-ssh", "node-static", "node-status-codes", "node-stdlib-browser", "node-stream-zip", "node-uuid", "node-vault", "node-version", "node-vibrant", "node-watch", "node-xlsx", "node.extend", "nodegit", "nodeify", "nodemailer", "nodemailer-fetch", "nodemailer-shared", "nodemon", "nodeunit", "nofilter", "nomnom", "noms", "non-layered-tidy-tree-layout", "noop-logger", "noop6", "nopt", "normalize-package-data", "normalize-path", "normalize-range", "normalize-scroll-left", "normalize-selector", "normalize-svg-path", "normalize-url", "normalize-wheel", "normalize-wheel-es", "normalize.css", "normalizr", "nosleep.js", "nostr-tools", "not", "notepack.io", "notifications-node-client", "notistack", "nouislider", "now-and-later", "np", "npm", "npm-api", "npm-audit-report", "npm-bundled", "npm-check", "npm-check-updates", "npm-conf", "npm-install-checks", "npm-keyword", "npm-lifecycle", "npm-normalize-package-bin", "npm-package-arg", "npm-package-json-lint", "npm-packlist", "npm-path", "npm-pick-manifest", "npm-profile", "npm-registry-client", "npm-registry-fetch", "npm-registry-utilities", "npm-run-all", "npm-run-all2", "npm-run-path", "npm-user-validate", "npm-watch", "npm-which", "npminstall", "npmlog", "nprogress", "nps", "nps-utils", "npx", "nsp", "nssocket", "nth-check", "nub", "null-check", "null-loader", "nullthrows", "num2fraction", "number-allocator", "number-flow", "number-is-integer", "number-is-nan", "number-to-bn", "number-to-words", "numbro", "numeral", "nunjucks", "nuqs", "nuxt", "nuxt-site-config-kit", "nwb", "nwmatcher", "nwsapi", "nx", "nyc", "nypm", "o11y", "o11y_schema", "oas", "oas-kit-common", "oas-linter", "oas-normalize", "oas-resolver", "oas-schema-walker", "oas-validator", "oauth", "oauth-1.0a", "oauth-sign", "oauth4webapi", "oazapfts", "ob1", "obj-case", "obj-multiplex", "obj-props", "object-assign", "object-code", "object-component", "object-copy", "object-deep-merge", "object-filter-sequence", "object-hash", "object-identity-map", "object-inspect", "object-is", "object-keys", "object-path", "object-sizeof", "object-to-formdata", "object-to-spawn-args", "object-treeify", "object-visit", "object.assign", "object.defaults", "object.entries", "object.fromentries", "object.getownpropertydescriptors", "object.groupby", "object.hasown", "object.map", "object.omit", "object.pick", "object.reduce", "object.values", "objection", "objectorarray", "obliterator", "oblivious-set", "oboe", "observable-callback", "observable-fns", "obuf", "obug", "oclif", "octal", "octokit", "octokit-pagination-methods", "ofetch", "office-addin-usage-data", "officeparser", "offline-plugin", "ogg-opus-decoder", "ogl", "ohash", "ohm-js", "oidc-client-ts", "oidc-token-hash", "ol", "ol-mapbox-style", "ollama", "omggif", "omit.js", "on-change", "on-exit-leak-free", "on-finished", "on-headers", "on-net-listen", "once", "onchange", "one-time", "onecolor", "onetime", "oniguruma-parser", "oniguruma-to-es", "only", "only-allow", "onnx-proto", "onnxruntime-common", "onnxruntime-node", "onnxruntime-web", "ono", "oo-ascii-tree", "open", "open-browser-webpack-plugin", "open-cli", "openai", "openapi-fetch", "openapi-merge", "openapi-path-templating", "openapi-react-query", "openapi-sampler", "openapi-schema-validator", "openapi-server-url-templating", "openapi-types", "openapi-typescript", "openapi-typescript-codegen", "openapi-typescript-helpers", "openapi3-ts", "openclaw", "opencode-ai", "opencode-anthropic-auth", "opencode-linux-x64", "opencode-linux-x64-baseline", "opencode-linux-x64-baseline-musl", "opencode-linux-x64-musl", "opencode-windows-x64", "opencode-windows-x64-baseline", "opencollective-postinstall", "opencv-bindings", "opener", "openid-client", "openpgp", "openshell", "opentracing", "opentype.js", "openurl", "openzeppelin-solidity", "opn", "opn-cli", "opossum", "optimism", "optimist", "optimize-css-assets-webpack-plugin", "option", "optional", "optional-js", "optional-require", "optionator", "options", "optipng-bin", "opts", "opus-decoder", "ora", "ora-classic", "oracledb", "orb-billing", "orchestrator", "ordered-binary", "ordered-read-streams", "orderedmap", "original", "original-url", "orval", "os", "os-browserify", "os-filter-obj", "os-homedir", "os-locale", "os-name", "os-paths", "os-shim", "os-tmpdir", "osc-progress", "osenv", "ospath", "osx-release", "otpauth", "otplib", "outdent", "outlayer", "outpipe", "output-file-sync", "outvariant", "overlayscrollbars", "overlayscrollbars-react", "override-require", "ow", "own-keys", "ox", "oxc-minify", "oxc-parser", "oxc-resolver", "oxc-transform", "oxc-walker", "oxlint", "oxlint-tsgolint", "p-all", "p-any", "p-cancelable", "p-debounce", "p-defer", "p-each-series", "p-event", "p-filter", "p-finally", "p-is-promise", "p-iteration", "p-limit", "p-locate", "p-map", "p-map-series", "p-memoize", "p-pipe", "p-queue", "p-reduce", "p-reflect", "p-retry", "p-settle", "p-some", "p-throttle", "p-timeout", "p-transform", "p-try", "p-wait-for", "p-waterfall", "pa11y", "pac-proxy-agent", "pac-resolver", "package-changed", "package-config", "package-directory", "package-hash", "package-json", "package-json-from-dist", "package-manager-detector", "packageurl-js", "packet-reader", "packrup", "pacote", "pad", "pad-component", "pad-left", "pad-right", "paged-request", "pagefind", "pako", "pandemonium", "papaparse", "parallel-transform", "parallelshell", "param-case", "parcel", "parcel-bundler", "parchment", "parent-module", "parent-require", "parenthesis", "parents", "parse-asn1", "parse-author", "parse-bmfont-ascii", "parse-bmfont-binary", "parse-bmfont-xml", "parse-cache-control", "parse-color", "parse-conflict-json", "parse-css-color", "parse-data-uri", "parse-diff", "parse-domain", "parse-duration", "parse-entities", "parse-filepath", "parse-function", "parse-git-config", "parse-github-repo-url", "parse-github-url", "parse-gitignore", "parse-glob", "parse-headers", "parse-help", "parse-imports", "parse-imports-exports", "parse-json", "parse-latin", "parse-link-header", "parse-listing", "parse-ms", "parse-multipart-data", "parse-node-version", "parse-numeric-range", "parse-package-name", "parse-passwd", "parse-path", "parse-png", "parse-rect", "parse-semver", "parse-srcset", "parse-statements", "parse-svg-path", "parse-unit", "parse-url", "parse5", "parse5-html-rewriting-stream", "parse5-htmlparser2-tree-adapter", "parse5-parser-stream", "parse5-sax-parser", "parsejson", "parseley", "parseqs", "parseuri", "parseurl", "parsimmon", "partial-json", "partyserver", "partysocket", "pascal-case", "pascalcase", "passport", "passport-azure-ad", "passport-facebook", "passport-google-oauth20", "passport-http", "passport-http-bearer", "passport-jwt", "passport-local", "passport-oauth", "passport-oauth2", "passport-strategy", "passthrough-counter", "passwd-user", "password-prompt", "patch-console", "patch-package", "patchright-core", "path", "path-browserify", "path-case", "path-complete-extname", "path-data-parser", "path-dirname", "path-equal", "path-exists", "path-is-absolute", "path-is-inside", "path-is-network-drive", "path-key", "path-loader", "path-match", "path-name", "path-parse", "path-platform", "path-posix", "path-root", "path-root-regex", "path-scurry", "path-strip-sep", "path-temp", "path-to-regexp", "path-type", "path-unified", "path2", "path2d", "path2d-polyfill", "pathe", "pathval", "pause", "pause-stream", "pbf", "pbkdf2", "pct-encode", "pdf-lib", "pdf-parse", "pdf2json", "pdf2pic", "pdfjs-dist", "pdfkit", "pdfmake", "pe-library", "peberminta", "peek-readable", "peek-stream", "peggy", "pegjs", "pem", "pend", "penpal", "pepper-scanner", "perfect-debounce", "perfect-scrollbar", "performance-now", "periscopic", "persona", "pg", "pg-boss", "pg-cloudflare", "pg-connection-string", "pg-copy-streams", "pg-cursor", "pg-format", "pg-gateway", "pg-hstore", "pg-int8", "pg-mem", "pg-minify", "pg-numeric", "pg-pool", "pg-promise", "pg-protocol", "pg-query-stream", "pg-types", "pgpass", "phantom", "phantomjs", "phantomjs-polyfill", "phantomjs-prebuilt", "phin", "phoenix", "phone", "phosphor-react", "photoswipe", "php-parser", "physical-cpu-count", "pica", "piccolore", "pick-by-alias", "picocolors", "picomatch", "picomatch-browser", "picomodal", "pidtree", "pidusage", "pify", "pikaday", "pinia", "pinia-plugin-persistedstate", "pinkie", "pinkie-promise", "pino", "pino-abstract-transport", "pino-http", "pino-pretty", "pino-roll", "pino-std-serializers", "pinpoint", "pinst", "pinyin-pro", "pirates", "piscina", "pixelmatch", "pixi.js", "pizzip", "pkce-challenge", "pkcs7", "pkg", "pkg-conf", "pkg-dir", "pkg-fetch", "pkg-install", "pkg-types", "pkg-up", "pkginfo", "pkijs", "plaid", "plasmo", "platform", "platformsh-config", "player.style", "playroom", "playwright", "playwright-core", "playwright-ctrf-json-reporter", "playwright-extra", "please-upgrade-node", "plimit-lit", "plist", "plop", "plotly.js", "plotly.js-dist-min", "plugin-error", "plur", "pluralize", "pluralize-esm", "plyr", "pm2", "pm2-axon", "pm2-axon-rpc", "pm2-deploy", "pm2-multimeter", "pm2-sysmonit", "pmtiles", "pn", "png-async", "png-js", "pngjs", "pngquant-bin", "pnp-webpack-plugin", "pnpm", "pnpm-sync-lib", "pnpm-workspace-yaml", "po-parser", "pod-install", "pofile", "poi", "point-in-polygon", "point-in-polygon-hao", "points-on-curve", "points-on-path", "polished", "polka", "polybooljs", "polyclip-ts", "polygon-clipping", "polylabel", "polymer-cli", "pony-cause", "pop-iterate", "popmotion", "popper.js", "popsicle", "portal-vue", "portfinder", "portscanner", "posix-character-classes", "possible-typed-array-names", "postal-mime", "postcode-validator", "postcss", "postcss-attribute-case-insensitive", "postcss-browser-comments", "postcss-calc", "postcss-clamp", "postcss-cli", "postcss-color-function", "postcss-color-functional-notation", "postcss-color-gray", "postcss-color-hex-alpha", "postcss-color-mod-function", "postcss-color-rebeccapurple", "postcss-colormin", "postcss-convert-values", "postcss-css-variables", "postcss-cssnext", "postcss-custom-media", "postcss-custom-properties", "postcss-custom-selectors", "postcss-dir-pseudo-class", "postcss-discard-comments", "postcss-discard-duplicates", "postcss-discard-empty", "postcss-discard-overridden", "postcss-discard-unused", "postcss-double-position-gradients", "postcss-env-function", "postcss-filter-plugins", "postcss-flexbugs-fixes", "postcss-focus-visible", "postcss-focus-within", "postcss-font-variant", "postcss-for", "postcss-gap-properties", "postcss-html", "postcss-image-set-function", "postcss-import", "postcss-initial", "postcss-js", "postcss-jsx", "postcss-lab-function", "postcss-less", "postcss-load-config", "postcss-loader", "postcss-logical", "postcss-markdown", "postcss-media-minmax", "postcss-media-query-parser", "postcss-merge-idents", "postcss-merge-longhand", "postcss-merge-rules", "postcss-message-helpers", "postcss-minify-font-values", "postcss-minify-gradients", "postcss-minify-params", "postcss-minify-selectors", "postcss-mixins", "postcss-modules", "postcss-modules-extract-imports", "postcss-modules-local-by-default", "postcss-modules-resolve-imports", "postcss-modules-scope", "postcss-modules-values", "postcss-nested", "postcss-nesting", "postcss-normalize", "postcss-normalize-charset", "postcss-normalize-display-values", "postcss-normalize-positions", "postcss-normalize-repeat-style", "postcss-normalize-string", "postcss-normalize-timing-functions", "postcss-normalize-unicode", "postcss-normalize-url", "postcss-normalize-whitespace", "postcss-opacity-percentage", "postcss-ordered-values", "postcss-overflow-shorthand", "postcss-page-break", "postcss-place", "postcss-prefix-selector", "postcss-preset-env", "postcss-pseudo-class-any-link", "postcss-px-to-viewport", "postcss-pxtorem", "postcss-reduce-idents", "postcss-reduce-initial", "postcss-reduce-transforms", "postcss-replace-overflow-wrap", "postcss-reporter", "postcss-resolve-nested-selector", "postcss-safe-parser", "postcss-salad", "postcss-sass", "postcss-scss", "postcss-selector-matches", "postcss-selector-not", "postcss-selector-parser", "postcss-simple-vars", "postcss-sort-media-queries", "postcss-sorting", "postcss-styled-syntax", "postcss-svgo", "postcss-syntax", "postcss-unique-selectors", "postcss-url", "postcss-value-parser", "postcss-values-parser", "postcss-zindex", "postgres", "postgres-array", "postgres-bytea", "postgres-date", "postgres-interval", "postgres-range", "posthog-js", "posthog-node", "posthog-react-native", "posthtml", "posthtml-parser", "posthtml-rename-id", "posthtml-render", "posthtml-svg-mode", "postinstall-postinstall", "postject", "postman-collection", "postman-collection-transformer", "postman-request", "postman-runtime", "postman-sandbox", "postman-url-encoder", "postmark", "postprocessing", "potpack", "pouchdb", "power-assert", "powerbi-client", "powerbi-models", "powerbi-router", "powershell-utils", "pprof-format", "pptxgenjs", "pre-commit", "pre-git", "pre-push", "preact", "preact-compat", "preact-render-to-string", "prebuild", "prebuild-install", "prebuildify", "precinct", "precommit-hook", "precond", "precss", "preferred-pm", "prefix-style", "prelude-ls", "prepend-file", "prepend-http", "prepin", "presentable-error", "preserve", "pretender", "prettier", "prettier-check", "prettier-eslint", "prettier-eslint-cli", "prettier-linter-helpers", "prettier-package-json", "prettier-plugin-astro", "prettier-plugin-java", "prettier-plugin-jsdoc", "prettier-plugin-organize-imports", "prettier-plugin-packagejson", "prettier-plugin-sh", "prettier-plugin-solidity", "prettier-plugin-sort-json", "prettier-plugin-sql", "prettier-plugin-svelte", "prettier-plugin-tailwindcss", "prettier-standard", "prettier-stylelint", "prettify-xml", "pretty", "pretty-bytes", "pretty-data", "pretty-error", "pretty-format", "pretty-hrtime", "pretty-ms", "pretty-quick", "pretty-time", "prettyjson", "prettysize", "preview-email", "primeflex", "primeicons", "primeng", "primereact", "primevue", "print-js", "printable-characters", "printf", "printj", "priorityqueuejs", "prism-media", "prism-react-renderer", "prisma", "prisma-json-types-generator", "prismjs", "private", "probe-image-size", "proc-log", "process", "process-exists", "process-nextick-args", "process-on-spawn", "process-utils", "process-warning", "proggy", "progress", "progress-bar-webpack-plugin", "progress-stream", "progress-webpack-plugin", "proj4", "projen", "prom-client", "promise", "promise-all-reject-late", "promise-breaker", "promise-call-limit", "promise-coalesce", "promise-inflight", "promise-limit", "promise-map-series", "promise-polyfill", "promise-queue", "promise-retry", "promise-timeout", "promise-worker-transferable", "promise.allsettled", "promise.prototype.finally", "promise.series", "promisepipe", "promisify-child-process", "prompt", "prompt-sync", "promptly", "prompts", "promzard", "prop-types", "prop-types-exact", "prop-types-extra", "propagate", "propagating-hammerjs", "proper-lockfile", "properties", "properties-file", "properties-reader", "property-expr", "property-information", "prosemirror-changeset", "prosemirror-collab", "prosemirror-commands", "prosemirror-dropcursor", "prosemirror-gapcursor", "prosemirror-highlight", "prosemirror-history", "prosemirror-inputrules", "prosemirror-keymap", "prosemirror-markdown", "prosemirror-menu", "prosemirror-model", "prosemirror-schema-basic", "prosemirror-schema-list", "prosemirror-state", "prosemirror-tables", "prosemirror-trailing-node", "prosemirror-transform", "prosemirror-utils", "prosemirror-view", "proto-list", "proto3-json-serializer", "protobufjs", "protobufjs-cli", "protoc-gen-ts", "protocol-buffers-schema", "protocols", "protoduck", "protractor", "proxy", "proxy-addr", "proxy-agent", "proxy-chain", "proxy-compare", "proxy-from-env", "proxy-memoize", "proxy-middleware", "proxyquire", "prr", "ps-list", "ps-tree", "pseudolocale", "pseudomap", "psl", "pstree.remy", "public-encrypt", "public-ip", "publint", "publish", "publish-please", "pubnub", "pubsub-js", "pug", "pug-attrs", "pug-code-gen", "pug-error", "pug-filters", "pug-lexer", "pug-linker", "pug-load", "pug-loader", "pug-parser", "pug-plain-loader", "pug-runtime", "pug-strip-comments", "pug-walk", "pull-stream", "pump", "pumpify", "punycode", "punycode.js", "pupa", "puppeteer", "puppeteer-core", "puppeteer-extra", "puppeteer-extra-plugin", "puppeteer-extra-plugin-stealth", "puppeteer-extra-plugin-user-data-dir", "puppeteer-extra-plugin-user-preferences", "pure-color", "pure-rand", "purgecss", "pushdata-bitcoin", "pusher", "pusher-js", "pvtsutils", "pvutils", "pyodide", "pyright", "python-shell", "python-struct", "q", "qified", "qiniu", "qjobs", "qr-code-styling", "qr.js", "qrcode", "qrcode-generator", "qrcode-terminal", "qrcode.react", "qs", "qs-esm", "quansync", "quasar", "query-selector-shadow-dom", "query-string", "querystring", "querystring-es3", "querystringify", "queue", "queue-lit", "queue-microtask", "queue-tick", "quick-format-unescaped", "quick-lru", "quick-temp", "quickjs-emscripten", "quickselect", "quicktype", "quicktype-core", "quill", "quill-delta", "quill-mention", "qunit", "qunit-dom", "qunitjs", "quote-stream", "quote-unquote", "quoted-printable", "r-json", "radash", "radium", "radix-ui", "radix-vue", "radix3", "raf", "raf-schd", "railroad-diagrams", "rambda", "ramda", "ramda-adjunct", "randexp", "random-access-memory", "random-bytes", "random-int", "random-js", "randomatic", "randombytes", "randomcolor", "randomfill", "randomstring", "range-parser", "rangetouch", "rate-limit-redis", "rate-limiter-flexible", "raven", "raw-body", "raw-loader", "rax", "rax-text", "rax-view", "razorpay", "rbush", "rc", "rc-align", "rc-animate", "rc-cascader", "rc-checkbox", "rc-collapse", "rc-config-loader", "rc-dialog", "rc-drawer", "rc-dropdown", "rc-field-form", "rc-image", "rc-input", "rc-input-number", "rc-mentions", "rc-menu", "rc-motion", "rc-notification", "rc-overflow", "rc-pagination", "rc-picker", "rc-progress", "rc-queue-anim", "rc-rate", "rc-resize-observer", "rc-segmented", "rc-select", "rc-slider", "rc-steps", "rc-switch", "rc-table", "rc-tabs", "rc-textarea", "rc-tools", "rc-tooltip", "rc-tree", "rc-tree-select", "rc-trigger", "rc-tween-one", "rc-upload", "rc-util", "rc-virtual-list", "rc9", "rcedit", "re-reselect", "re-resizable", "re2", "re2js", "react", "react-ace", "react-addons-css-transition-group", "react-addons-pure-render-mixin", "react-addons-shallow-compare", "react-addons-test-utils", "react-animate-height", "react-apexcharts", "react-apollo", "react-app-polyfill", "react-app-rewired", "react-arborist", "react-aria", "react-aria-components", "react-async-script", "react-autosize-textarea", "react-autosuggest", "react-avatar-editor", "react-barcode", "react-base16-styling", "react-beautiful-dnd", "react-big-calendar", "react-bootstrap", "react-boxplot", "react-calendar", "react-calendly", "react-chartjs-2", "react-circular-progressbar", "react-clientside-effect", "react-codemirror2", "react-collapse", "react-color", "react-colorful", "react-compiler-runtime", "react-composer", "react-confetti", "react-content-loader", "react-contenteditable", "react-cookie", "react-copy-to-clipboard", "react-countdown", "react-country-flag", "react-countup", "react-cropper", "react-css-styled", "react-csv", "react-currency-input-field", "react-custom-scrollbars", "react-custom-scrollbars-2", "react-d3-tree", "react-date-picker", "react-date-range", "react-datepicker", "react-dates", "react-datetime", "react-day-picker", "react-debounce-input", "react-dev-utils", "react-device-detect", "react-devtools", "react-devtools-core", "react-devtools-inline", "react-diff-viewer", "react-diff-viewer-continued", "react-display-name", "react-dnd", "react-dnd-html5-backend", "react-dnd-test-backend", "react-dnd-touch-backend", "react-docgen", "react-docgen-typescript", "react-docgen-typescript-loader", "react-document-title", "react-dom", "react-draft-wysiwyg", "react-draggable", "react-dropzone", "react-easy-crop", "react-easy-router", "react-easy-swipe", "react-element-to-jsx-string", "react-email", "react-emotion", "react-error-boundary", "react-error-overlay", "react-event-listener", "react-fast-compare", "react-feather", "react-final-form", "react-final-form-arrays", "react-fit", "react-floater", "react-focus-lock", "react-fontawesome", "react-force-graph-2d", "react-frame-component", "react-freeze", "react-from-dom", "react-full-screen", "react-ga", "react-ga4", "react-github-button", "react-google-autocomplete", "react-google-recaptcha", "react-google-recaptcha-v3", "react-grab", "react-grid-layout", "react-gtm-module", "react-helmet", "react-helmet-async", "react-highlight-words", "react-hook-form", "react-hot-loader", "react-hot-toast", "react-hotkeys", "react-hotkeys-hook", "react-html-attributes", "react-i18next", "react-icons", "react-idle-timer", "react-image-crop", "react-image-gallery", "react-imask", "react-immutable-proptypes", "react-immutable-pure-component", "react-infinite-scroll-component", "react-infinite-scroller", "react-inlinesvg", "react-innertext", "react-input-autosize", "react-input-mask", "react-inspector", "react-instantsearch", "react-instantsearch-core", "react-international-phone", "react-intersection-observer", "react-intl", "react-is", "react-joyride", "react-json-tree", "react-json-view", "react-json-view-lite", "react-jss", "react-keyed-flatten-children", "react-konva", "react-lazy-load-image-component", "react-lazyload", "react-leaflet", "react-lifecycles-compat", "react-linkify", "react-list", "react-live", "react-loadable", "react-loadable-ssr-addon-v5-slorber", "react-loader-spinner", "react-loading-skeleton", "react-lottie", "react-lottie-player", "react-map-gl", "react-markdown", "react-masonry-css", "react-measure", "react-medium-image-zoom", "react-mentions", "react-merge-refs", "react-modal", "react-moment-proptypes", "react-motion", "react-moveable", "react-native", "react-native-animatable", "react-native-base64", "react-native-blob-util", "react-native-builder-bob", "react-native-calendars", "react-native-codegen", "react-native-collapsible", "react-native-config", "react-native-css-interop", "react-native-date-picker", "react-native-device-info", "react-native-dotenv", "react-native-draggable-flatlist", "react-native-drawer-layout", "react-native-edge-to-edge", "react-native-elements", "react-native-fs", "react-native-gesture-handler", "react-native-get-random-values", "react-native-haptic-feedback", "react-native-helmet-async", "react-native-image-picker", "react-native-inappbrowser-reborn", "react-native-iphone-x-helper", "react-native-is-edge-to-edge", "react-native-keyboard-aware-scroll-view", "react-native-keyboard-controller", "react-native-keychain", "react-native-linear-gradient", "react-native-localize", "react-native-maps", "react-native-markdown-display", "react-native-mmkv", "react-native-modal", "react-native-modal-datetime-picker", "react-native-pager-view", "react-native-paper", "react-native-pdf", "react-native-permissions", "react-native-progress", "react-native-purchases", "react-native-qrcode-svg", "react-native-reanimated", "react-native-reanimated-carousel", "react-native-render-html", "react-native-safe-area-context", "react-native-screens", "react-native-share", "react-native-size-matters", "react-native-svg", "react-native-svg-transformer", "react-native-swipe-gestures", "react-native-tab-view", "react-native-toast-message", "react-native-url-polyfill", "react-native-uuid", "react-native-vector-icons", "react-native-video", "react-native-view-shot", "react-native-vision-camera", "react-native-web", "react-native-webview", "react-native-worklets", "react-navigation", "react-number-format", "react-oidc-context", "react-onclickoutside", "react-otp-input", "react-outside-click-handler", "react-overlays", "react-paginate", "react-papaparse", "react-pdf", "react-perfect-scrollbar", "react-phone-input-2", "react-phone-number-input", "react-places-autocomplete", "react-plaid-link", "react-player", "react-plotly.js", "react-popper", "react-popper-tooltip", "react-portal", "react-promise-suspense", "react-prop-types", "react-property", "react-qr-code", "react-qr-reader", "react-query", "react-querybuilder", "react-quill", "react-range", "react-reconciler", "react-redux", "react-refractor", "react-refresh", "react-relay", "react-remove-scroll", "react-remove-scroll-bar", "react-resizable", "react-resizable-panels", "react-resize-detector", "react-responsive", "react-responsive-carousel", "react-responsive-masonry", "react-rnd", "react-router", "react-router-config", "react-router-dom", "react-router-dom-v5-compat", "react-router-hash-link", "react-router-redux", "react-rx", "react-scan", "react-script-hook", "react-scripts", "react-scripts-ts", "react-scroll", "react-select", "react-select-event", "react-selecto", "react-server-dom-webpack", "react-shallow-renderer", "react-share", "react-side-effect", "react-signature-canvas", "react-simple-animate", "react-simple-code-editor", "react-simple-maps", "react-sizeme", "react-slick", "react-slider", "react-smooth", "react-sortable-hoc", "react-sortablejs", "react-spinners", "react-split-pane", "react-spring", "react-stately", "react-sticky", "react-string-replace", "react-style-proptype", "react-style-singleton", "react-styleguidist", "react-svg", "react-svg-loader", "react-swipeable", "react-switch", "react-syntax-highlighter", "react-table", "react-tabs", "react-tap-event-plugin", "react-test-renderer", "react-testing-library", "react-text-mask", "react-textarea-autosize", "react-themeable", "react-timeago", "react-to-print", "react-toastify", "react-toggle", "react-tools", "react-tooltip", "react-tracked", "react-transform-catch-errors", "react-transform-hmr", "react-transition-group", "react-transition-state", "react-uid", "react-universal-interface", "react-use", "react-use-gesture", "react-use-intercom", "react-use-measure", "react-use-websocket", "react-virtual", "react-virtualized", "react-virtualized-auto-sizer", "react-virtuoso", "react-waypoint", "react-window", "react-window-infinite-loader", "react-with-direction", "react-with-styles", "react-with-styles-interface-css", "react-youtube", "react-zoom-pan-pinch", "react_ujs", "reactcss", "reactflow", "reactify", "reactotron-core-client", "reactotron-core-contract", "reactotron-react-native", "reactstrap", "read", "read-all-stream", "read-binary-file-arch", "read-cache", "read-chunk", "read-cmd-shim", "read-config-file", "read-excel-file", "read-installed", "read-only-stream", "read-package-json", "read-package-json-fast", "read-package-tree", "read-package-up", "read-pkg", "read-pkg-up", "read-tls-client-hello", "read-yaml-file", "readable-stream", "readable-web-to-node-stream", "readdir-glob", "readdir-scoped-modules", "readdirp", "reading-time", "readline", "readline-sync", "readline2", "real-require", "realpath-native", "reassure", "recast", "recharts", "recharts-scale", "rechoir", "recma-build-jsx", "recma-jsx", "recma-parse", "recma-stringify", "recoil", "recompose", "reconnecting-websocket", "recordrtc", "recursive-copy", "recursive-readdir", "recyclerlistview", "redbox-react", "redent", "redeyed", "redis", "redis-commands", "redis-errors", "redis-info", "redis-parser", "redlock", "redoc", "reduce-configs", "reduce-css-calc", "reduce-flatten", "reduce-function-call", "reduce-reducers", "redux", "redux-actions", "redux-devtools", "redux-devtools-extension", "redux-form", "redux-immutable", "redux-logger", "redux-mock-store", "redux-observable", "redux-persist", "redux-saga", "redux-saga-test-plan", "redux-thunk", "refa", "referrer-policy", "reflect-metadata", "reflect.getprototypeof", "reflect.ownkeys", "refractor", "reftools", "regenerate", "regenerate-unicode-properties", "regenerator-runtime", "regenerator-transform", "regex", "regex-cache", "regex-not", "regex-parser", "regex-recursion", "regex-utilities", "regexp-ast-analysis", "regexp-clone", "regexp-match-indices", "regexp-to-ast", "regexp-tree", "regexp.prototype.flags", "regexparam", "regexpp", "regexpu-core", "regextras", "register-service-worker", "registry-auth-token", "registry-url", "regjsgen", "regjsparser", "regl", "regl-error2d", "regl-line2d", "regl-scatter2d", "regl-splom", "rehackt", "rehype", "rehype-attr", "rehype-autolink-headings", "rehype-external-links", "rehype-format", "rehype-harden", "rehype-highlight", "rehype-ignore", "rehype-katex", "rehype-minify-whitespace", "rehype-parse", "rehype-pretty-code", "rehype-prism-plus", "rehype-raw", "rehype-react", "rehype-recma", "rehype-remark", "rehype-rewrite", "rehype-sanitize", "rehype-slug", "rehype-stringify", "reinterval", "reka-ui", "relateurl", "relative", "relative-microtime", "relative-time-format", "relay-compiler", "relay-runtime", "release-it", "release-zalgo", "remap-istanbul", "remark", "remark-breaks", "remark-cjk-friendly", "remark-cjk-friendly-gfm-strikethrough", "remark-cli", "remark-directive", "remark-emoji", "remark-external-links", "remark-footnotes", "remark-frontmatter", "remark-gfm", "remark-github", "remark-github-blockquote-alert", "remark-html", "remark-lint", "remark-lint-no-blockquote-without-marker", "remark-lint-ordered-list-marker-style", "remark-math", "remark-mdx", "remark-mdx-frontmatter", "remark-message-control", "remark-parse", "remark-preset-lint-recommended", "remark-preset-wooorm", "remark-rehype", "remark-slug", "remark-smartypants", "remark-squeeze-paragraphs", "remark-stringify", "remark-toc", "remarkable", "remeda", "remedial", "remend", "remix-utils", "remotion", "remove-accents", "remove-bom-buffer", "remove-bom-stream", "remove-markdown", "remove-trailing-separator", "remove-trailing-slash", "remove-trailing-spaces", "remove-undefined-objects", "rename-keys", "rename-overwrite", "renderkid", "repeat-element", "repeat-string", "repeating", "replace", "replace-ext", "replace-homedir", "replace-in-file", "replace-string", "replaceall", "replacestream", "replicate", "reprism", "request", "request-compose", "request-ip", "request-light", "request-oauth", "request-progress", "request-promise", "request-promise-core", "request-promise-native", "requestidlecallback", "requestretry", "require-all", "require-and-forget", "require-at", "require-dir", "require-directory", "require-from-string", "require-in-the-middle", "require-like", "require-main-filename", "require-package-name", "require-relative", "require-uncached", "require_optional", "requireg", "requireindex", "requirejs", "requirejs-config-file", "requires-port", "requizzle", "reqwest", "resedit", "reselect", "resend", "reserved", "reserved-identifiers", "reserved-words", "resize-observer", "resize-observer-polyfill", "resolve", "resolve-alpn", "resolve-cwd", "resolve-dependency-path", "resolve-dir", "resolve-from", "resolve-global", "resolve-options", "resolve-package-path", "resolve-path", "resolve-pathname", "resolve-pkg", "resolve-pkg-maps", "resolve-protobuf-schema", "resolve-url", "resolve-url-loader", "resolve-workspace-root", "resolve.exports", "resp-modifier", "response-iterator", "response-time", "responselike", "resq", "rest-facade", "restify", "restler", "restore-cursor", "restricted-input", "restructure", "resumer", "ret", "retext", "retext-latin", "retext-smartypants", "retext-stringify", "retimer", "retry", "retry-as-promised", "retry-axios", "retry-request", "rettime", "reusify", "revalidator", "rewire", "rework", "rework-visit", "rfc4648", "rfc6902", "rfdc", "rgb-hex", "rgb-regex", "rgb2hex", "rgba-regex", "rgbcolor", "rhea", "rhea-promise", "rifm", "right-align", "right-now", "right-pad", "rimraf", "ringbufferjs", "ripemd160", "ripple-address-codec", "ripple-binary-codec", "ripple-keypairs", "rlp", "rndm", "roarr", "robot3", "roboto-fontface", "robots-parser", "robust-predicates", "rollbar", "rolldown", "rolldown-plugin-dts", "rolldown-vite", "rollup", "rollup-plugin-alias", "rollup-plugin-analyzer", "rollup-plugin-auto-external", "rollup-plugin-babel", "rollup-plugin-babel-minify", "rollup-plugin-buble", "rollup-plugin-bundle-size", "rollup-plugin-cleaner", "rollup-plugin-cleanup", "rollup-plugin-clear", "rollup-plugin-commonjs", "rollup-plugin-copy", "rollup-plugin-css-only", "rollup-plugin-delete", "rollup-plugin-dts", "rollup-plugin-esbuild", "rollup-plugin-eslint", "rollup-plugin-external-globals", "rollup-plugin-filesize", "rollup-plugin-flow", "rollup-plugin-gzip", "rollup-plugin-import-css", "rollup-plugin-includepaths", "rollup-plugin-inject", "rollup-plugin-istanbul", "rollup-plugin-json", "rollup-plugin-less", "rollup-plugin-license", "rollup-plugin-livereload", "rollup-plugin-local-resolve", "rollup-plugin-multi-entry", "rollup-plugin-multi-input", "rollup-plugin-node-builtins", "rollup-plugin-node-externals", "rollup-plugin-node-globals", "rollup-plugin-node-polyfills", "rollup-plugin-node-resolve", "rollup-plugin-peer-deps-external", "rollup-plugin-polyfill-node", "rollup-plugin-postcss", "rollup-plugin-progress", "rollup-plugin-replace", "rollup-plugin-sass", "rollup-plugin-scss", "rollup-plugin-serve", "rollup-plugin-size-snapshot", "rollup-plugin-sourcemaps", "rollup-plugin-string", "rollup-plugin-styles", "rollup-plugin-summary", "rollup-plugin-svelte", "rollup-plugin-svg", "rollup-plugin-terser", "rollup-plugin-ts", "rollup-plugin-typescript", "rollup-plugin-typescript-paths", "rollup-plugin-typescript2", "rollup-plugin-uglify", "rollup-plugin-uglify-es", "rollup-plugin-url", "rollup-plugin-visualizer", "rollup-plugin-vue", "rollup-pluginutils", "rollup-watch", "rome", "root-check", "rootpath", "rope-sequence", "rosie", "rou3", "roughjs", "route-recognizer", "router", "rpc-websockets", "rrdom", "rrule", "rrweb", "rrweb-cssom", "rrweb-player", "rrweb-snapshot", "rsa-pem-from-mod-exp", "rslog", "rsocket-core", "rsocket-flowable", "rsocket-types", "rsocket-websocket-client", "rspack-resolver", "rss-parser", "rst-selector-parser", "rsvp", "rtcpeerconnection-shim", "rtl-css-js", "rtl-detect", "rtlcss", "rucksack-css", "run-applescript", "run-async", "run-con", "run-jxa", "run-node", "run-parallel", "run-parallel-limit", "run-queue", "run-script-os", "run-sequence", "run-series", "runed", "runjs", "runtypes", "rusha", "rust-result", "rw", "rx", "rx-lite", "rx-lite-aggregates", "rxjs", "rxjs-compat", "rxjs-report-usage", "s.color", "s3rver", "sa-sdk-javascript", "sade", "safari-14-idb-fix", "safaridriver", "safe-array-concat", "safe-buffer", "safe-compare", "safe-execa", "safe-flat", "safe-identifier", "safe-json-parse", "safe-json-stringify", "safe-publish-latest", "safe-push-apply", "safe-regex", "safe-regex-test", "safe-regex2", "safe-stable-stringify", "safer-buffer", "safevalues", "sails", "samlify", "samsam", "sandbox", "sander", "sane", "sanitize-filename", "sanitize-html", "sanitize.css", "sanity", "saslprep", "sass", "sass-embedded", "sass-embedded-all-unknown", "sass-embedded-android-arm", "sass-embedded-android-arm64", "sass-embedded-android-riscv64", "sass-embedded-android-x64", "sass-embedded-darwin-arm64", "sass-embedded-darwin-x64", "sass-embedded-linux-arm", "sass-embedded-linux-arm64", "sass-embedded-linux-musl-arm", "sass-embedded-linux-musl-arm64", "sass-embedded-linux-musl-riscv64", "sass-embedded-linux-musl-x64", "sass-embedded-linux-riscv64", "sass-embedded-linux-x64", "sass-embedded-unknown-all", "sass-embedded-win32-arm64", "sass-embedded-win32-x64", "sass-formatter", "sass-graph", "sass-lint", "sass-loader", "sass-lookup", "sass-resources-loader", "satori", "saucelabs", "save", "sax", "saxes", "sb-promise-queue", "sb-scandir", "scheduler", "schema-dts", "schema-utils", "schemes", "scmp", "scope-analyzer", "scoped-regex", "screenfull", "script-ext-html-webpack-plugin", "script-loader", "scriptjs", "scroll", "scroll-into-view-if-needed", "scrollmirror", "scrollparent", "scrypt-js", "scslre", "scss", "scss-loader", "scss-tokenizer", "scuid", "scule", "sdp", "sdp-transform", "seamless-immutable", "search-insights", "secp256k1", "secretlint", "section-iterator", "section-matter", "secure-compare", "secure-json-parse", "secure-keys", "seed-random", "seedrandom", "seek-bzip", "seekout", "selderee", "select", "select-hose", "select-version-cli", "select2", "selecto", "selenium-server", "selenium-standalone", "selenium-webdriver", "self-closing-tags", "selfsigned", "semantic-release", "semantic-release-cli", "semantic-release-monorepo", "semantic-ui-css", "semantic-ui-react", "semaphore", "sembear", "semifies", "semistandard", "semver", "semver-compare", "semver-diff", "semver-dsl", "semver-greatest-satisfied-range", "semver-intersect", "semver-regex", "semver-truncate", "semver-utils", "send", "seneca", "sentence-case", "seq-queue", "sequelize", "sequelize-cli", "sequelize-pool", "sequelize-typescript", "sequencify", "sequin", "serialised-error", "serialize-error", "serialize-error-cjs", "serialize-javascript", "serialize-query-params", "serialize-to-js", "serialport", "seroval", "seroval-plugins", "serve", "serve-favicon", "serve-handler", "serve-index", "serve-placeholder", "serve-static", "server-destroy", "server-only", "serverless", "serverless-domain-manager", "serverless-http", "serverless-offline", "serverless-prune-plugin", "serverless-webpack", "servify", "serwist", "ses", "set-blocking", "set-cookie-parser", "set-function-length", "set-function-name", "set-getter", "set-harmonic-interval", "set-immediate-shim", "set-interval-async", "set-proto", "set-value", "setimmediate", "setprototypeof", "sf-symbols-typescript", "sh-syntax", "sha", "sha.js", "sha1", "sha256-uint8array", "sha3", "shadcn", "shallow-clone", "shallow-clone-shim", "shallow-compare", "shallow-copy", "shallow-equal", "shallowequal", "shapefile", "sharp", "sharp-ico", "shasum", "shasum-object", "shcmd", "shebang-command", "shebang-regex", "shell-escape", "shell-exec", "shell-quote", "shelljs", "shellwords", "shepherd.js", "sherif-linux-x64", "shiki", "shimmer", "shlex", "short-unique-id", "short-uuid", "shortid", "should", "should-equal", "should-format", "should-type", "should-type-adaptors", "should-util", "showdown", "shrink-ray-current", "shuffle-array", "shx", "side-channel", "side-channel-list", "side-channel-map", "side-channel-weakmap", "sift", "siginfo", "sigmund", "signal-exit", "signal-utils", "signale", "signature_pad", "signedsource", "signum", "sigstore", "simple-bin-help", "simple-concat", "simple-eval", "simple-fmt", "simple-get", "simple-git", "simple-git-hooks", "simple-html-tokenizer", "simple-icons", "simple-is", "simple-lru-cache", "simple-oauth2", "simple-peer", "simple-plist", "simple-statistics", "simple-swizzle", "simple-update-notifier", "simple-wcswidth", "simple-websocket", "simple-xml-to-json", "simple-yenc", "simplebar", "simplebar-core", "simplebar-react", "simulant", "single-line-log", "single-spa", "single-spa-react", "sinon", "sinon-as-promised", "sinon-chai", "sirv", "sirv-cli", "sister", "sisteransi", "sitemap", "siwe", "size-limit", "size-sensor", "sjcl", "skia-canvas", "skills", "skin-tone", "skmeans", "slackify-markdown", "slash", "slashes", "slate", "slate-dom", "slate-history", "slate-hyperscript", "slate-react", "sleep", "sleep-promise", "slice-ansi", "sliced", "slick", "slick-carousel", "slide", "slow-redact", "slug", "slugify", "smart-buffer", "smartwrap", "smob", "smol-toml", "smoothscroll-polyfill", "smtp-address-parser", "snake-case", "snakecase-keys", "snakeize", "snapdragon", "snapdragon-node", "snapdragon-util", "snappy", "snappyjs", "snazzy", "snowflake-sdk", "snowpack", "sntp", "snyk", "soap", "socket.io", "socket.io-adapter", "socket.io-client", "socket.io-parser", "sockjs", "sockjs-client", "socks", "socks-proxy-agent", "sodium-native", "solc", "solhint", "solhint-plugin-prettier", "solid-js", "solid-refresh", "solidity-coverage", "sonarqube-scanner", "sonic-boom", "sonner", "sorcery", "sort-any", "sort-asc", "sort-css-media-queries", "sort-desc", "sort-json", "sort-keys", "sort-keys-length", "sort-object", "sort-object-keys", "sort-on", "sort-package-json", "sortablejs", "sorted-array-functions", "source-list-map", "source-map", "source-map-explorer", "source-map-generator", "source-map-js", "source-map-loader", "source-map-resolve", "source-map-support", "source-map-url", "sourcemap-codec", "sourcemap-validator", "space-separated-tokens", "spacetime", "spacetrim", "spark-md5", "sparkles", "sparse-bitfield", "spawn-args", "spawn-command", "spawn-error-forwarder", "spawn-sync", "spawn-wrap", "spawnd", "spawndamnit", "spdx-compare", "spdx-correct", "spdx-exceptions", "spdx-expression-parse", "spdx-expression-validate", "spdx-license-ids", "spdx-license-list", "spdx-ranges", "spdx-satisfies", "spdy", "spdy-transport", "speakeasy", "speakingurl", "spec-change", "specificity", "speech-rule-engine", "speed-measure-webpack-plugin", "speedline-core", "speedometer", "spex", "splaytree", "splaytree-ts", "split", "split-array-stream", "split-ca", "split-lines", "split-on-first", "split-skip", "split-string", "split.js", "split2", "sponge-case", "spotify-audio-element", "sprintf", "sprintf-js", "sprintf-kit", "sql-formatter", "sql-highlight", "sql-summary", "sql.js", "sqlite", "sqlite-vec", "sqlite-vec-linux-x64", "sqlite-vec-windows-x64", "sqlite3", "sqlstring", "sqs-consumer", "sqs-producer", "squeak", "srcset", "srvx", "sscaff", "ssf", "ssh-remote-port-forward", "ssh2", "ssh2-sftp-client", "ssh2-streams", "sshpk", "ssim.js", "ssr-window", "ssri", "sst-linux-x64", "sswr", "st", "stable", "stable-hash", "stable-hash-x", "stack-chain", "stack-generator", "stack-trace", "stack-utils", "stackback", "stackblur-canvas", "stackframe", "stacktrace-gps", "stacktrace-js", "stacktrace-parser", "stacktracey", "staged-git-files", "standard", "standard-as-callback", "standard-engine", "standard-version", "standardized-audio-context", "standardwebhooks", "starkbank-ecdsa", "start-server-and-test", "stat-mode", "state-local", "state-toggle", "static-browser-server", "static-eval", "static-extend", "static-module", "stats-gl", "stats.js", "statsig-node", "statuses", "std-env", "stdin-discarder", "stdout-stream", "stealthy-require", "steed", "steno", "stickyfill", "stop-iteration-iterator", "stoppable", "stopwords-iso", "store", "store2", "storybook", "storybook-addon-designs", "storybook-addon-jsx", "storybook-addon-performance", "storybook-addon-pseudo-states", "storybook-dark-mode", "storybook-readme", "stream", "stream-browserify", "stream-buffers", "stream-chain", "stream-chat", "stream-chopper", "stream-combiner", "stream-combiner2", "stream-composer", "stream-counter", "stream-each", "stream-events", "stream-exhaust", "stream-http", "stream-json", "stream-length", "stream-meter", "stream-parser", "stream-promise", "stream-read-all", "stream-replace-string", "stream-shift", "stream-slice", "stream-source", "stream-splicer", "stream-throttle", "stream-to", "stream-to-array", "stream-to-promise", "stream-transform", "stream-via", "stream-wormhole", "streamdown", "streamfilter", "streamifier", "streamroller", "streamsearch", "streamx", "strict-event-emitter", "strict-event-emitter-types", "strict-uri-encode", "strict-url-sanitise", "string", "string-argv", "string-convert", "string-env-interpolation", "string-format", "string-hash", "string-kit", "string-length", "string-natural-compare", "string-range", "string-replace-loader", "string-replace-webpack-plugin", "string-similarity", "string-split-by", "string-strip-html", "string-template", "string-to-stream", "string-ts", "string-width", "string.fromcodepoint", "string.prototype.codepointat", "string.prototype.includes", "string.prototype.matchall", "string.prototype.padend", "string.prototype.padstart", "string.prototype.repeat", "string.prototype.trim", "string.prototype.trimend", "string.prototype.trimleft", "string.prototype.trimright", "string.prototype.trimstart", "string_decoder", "stringify-entities", "stringify-object", "stringify-package", "stringmap", "stringset", "stringstream", "stringz", "strip-ansi", "strip-bom", "strip-bom-buf", "strip-bom-stream", "strip-bom-string", "strip-color", "strip-comments", "strip-comments-strings", "strip-dirs", "strip-eof", "strip-final-newline", "strip-hex-prefix", "strip-indent", "strip-json-comments", "strip-literal", "strip-markdown", "strip-outer", "stripe", "striptags", "strnum", "strong-log-transformer", "strongly-connected-components", "strtok3", "structured-clone-es", "structured-headers", "structured-source", "stubborn-fs", "stubborn-utils", "stubs", "style-data", "style-dictionary", "style-inject", "style-loader", "style-mod", "style-resources-loader", "style-search", "style-to-js", "style-to-object", "style-value-types", "styled-components", "styled-jsx", "styled-system", "stylehacks", "stylelint", "stylelint-config-ckeditor5", "stylelint-config-css-modules", "stylelint-config-html", "stylelint-config-prettier", "stylelint-config-rational-order", "stylelint-config-recess-order", "stylelint-config-recommended", "stylelint-config-recommended-scss", "stylelint-config-recommended-vue", "stylelint-config-sass-guidelines", "stylelint-config-standard", "stylelint-config-standard-scss", "stylelint-config-styled-components", "stylelint-declaration-block-no-ignored-properties", "stylelint-no-unsupported-browser-features", "stylelint-order", "stylelint-prettier", "stylelint-processor-styled-components", "stylelint-scss", "stylelint-value-no-unknown-custom-properties", "stylelint-webpack-plugin", "styleq", "stylis", "stylis-plugin-rtl", "stylis-rule-sheet", "stylus", "stylus-loader", "stylus-lookup", "subarg", "subscriptions-transport-ws", "substyle", "subtag", "sucrase", "sudo-block", "sudo-prompt", "suf-log", "sugarss", "sumchecker", "summary", "supabase", "super-media-element", "super-regex", "superagent", "superagent-proxy", "supercluster", "superjson", "superscript-text", "superstatic", "superstruct", "supertap", "supertest", "supervisor", "supports-color", "supports-hyperlinks", "supports-preserve-symlinks-flag", "surge", "survey-core", "suspend-react", "svelte", "svelte-check", "svelte-eslint-parser", "svelte-hmr", "svelte-loader", "svelte-preprocess", "svelte-toolbelt", "svelte2tsx", "sver", "sver-compat", "svg-arc-to-cubic-bezier", "svg-baker", "svg-inline-loader", "svg-pan-zoom", "svg-parser", "svg-path-bounds", "svg-path-sdf", "svg-pathdata", "svg-sprite-loader", "svg-tags", "svg-url-loader", "svg.draggable.js", "svg.easing.js", "svg.filter.js", "svg.js", "svg.pathmorphing.js", "svg.resize.js", "svg.select.js", "svg2ttf", "svgicons2svgfont", "svgo", "svgo-loader", "svgpath", "svgson", "svix", "sw-precache-webpack-plugin", "swagger-client", "swagger-jsdoc", "swagger-parser", "swagger-schema-official", "swagger-typescript-api", "swagger-ui-dist", "swagger-ui-express", "swagger-ui-react", "swagger2openapi", "swap-case", "swarm-js", "swc-loader", "sweepline-intersections", "sweetalert2", "swiftlint", "swig", "swiper", "swr", "swrev", "swrv", "sylvester", "symbol-observable", "symbol-tree", "symbol.prototype.description", "symlink-or-copy", "sync-child-process", "sync-disk-cache", "sync-fetch", "sync-message-port", "sync-request", "sync-rpc", "synchronous-promise", "synckit", "syncpack", "syncpack-linux-x64", "syncpack-linux-x64-musl", "syntax-error", "system-architecture", "systeminformation", "systemjs", "systemjs-builder", "tabbable", "table", "table-layout", "tablesort", "tabster", "tabtab", "taffydb", "tagged-tag", "tailwind-config-viewer", "tailwind-csstree", "tailwind-merge", "tailwind-scrollbar", "tailwind-scrollbar-hide", "tailwind-variants", "tailwindcss", "tailwindcss-animate", "tailwindcss-logical", "tailwindcss-radix", "taketalk", "tap", "tap-min", "tap-mocha-reporter", "tap-parser", "tap-spec", "tap-yaml", "tapable", "tape", "tape-run", "tar", "tar-fs", "tar-stream", "tarjan-graph", "tarn", "taskkill", "tcomb", "tcomb-validation", "tcp-port-used", "tdigest", "teamcity-service-messages", "tedious", "teen_process", "teeny-request", "teex", "telecom-mas-agent", "telegraf", "telejson", "teleport-javascript", "telnet-client", "temp", "temp-dir", "temp-file", "temp-fs", "temp-write", "tempfile", "temporal-polyfill", "temporal-spec", "tempy", "term-size", "termi-link", "terminal-columns", "terminal-kit", "terminal-link", "terminal-size", "ternary-stream", "terser", "terser-webpack-plugin", "tesseract.js", "tesseract.js-core", "test", "test-exclude", "test-value", "testcafe", "testcafe-hammerhead", "testcontainers", "testdouble", "testem", "testling", "tether", "text-decoder", "text-decoding", "text-encoding", "text-encoding-utf-8", "text-extensions", "text-hex", "text-mask-addons", "text-segmentation", "text-table", "textarea-caret", "textextensions", "texture-compressor", "theme-ui", "themeprovider-storybook", "theming", "then-request", "thenby", "thenify", "thenify-all", "thingies", "third-party-capital", "third-party-web", "thirty-two", "this-file", "thread-loader", "thread-stream", "threads", "three", "three-mesh-bvh", "three-stdlib", "thrift", "thriftrw", "throat", "throttle-debounce", "throttleit", "through", "through2", "through2-filter", "thunkify", "thunky", "ticky", "tightrope", "tiktok-video-element", "tiktoken", "tildify", "time-grunt", "time-span", "time-stamp", "time-zone", "timeago.js", "timed-out", "timekeeper", "timeout-signal", "timers-browserify", "timers-ext", "timestring", "timezone-mock", "timm", "timsort", "tiny-async-pool", "tiny-case", "tiny-each-async", "tiny-emitter", "tiny-glob", "tiny-hashes", "tiny-inflate", "tiny-invariant", "tiny-jsonc", "tiny-lr", "tiny-lru", "tiny-relative-date", "tiny-secp256k1", "tiny-svg", "tiny-typed-emitter", "tiny-warning", "tiny-worker", "tinybench", "tinycolor2", "tinyexec", "tinyglobby", "tinygradient", "tinyify", "tinykeys", "tinylogic", "tinymce", "tinypool", "tinyqueue", "tinyrainbow", "tinyspy", "tippy.js", "tiptap-markdown", "title", "title-case", "titleize", "tldjs", "tlds", "tldts", "tldts-core", "tldts-icann", "tlhunter-sorted-set", "tmcp", "tmp", "tmp-promise", "tmpl", "tns-core-modules", "tns-platform-declarations", "to-absolute-glob", "to-array", "to-arraybuffer", "to-buffer", "to-camel-case", "to-data-view", "to-fast-properties", "to-float32", "to-gfm-code-block", "to-no-case", "to-object-path", "to-px", "to-readable-stream", "to-regex", "to-regex-range", "to-snake-case", "to-space-case", "to-string-loader", "to-through", "to-utf8", "to-valid-identifier", "to-vfile", "toad-cache", "toastify-react-native", "tocbot", "toformat", "toggle-selection", "toidentifier", "token-stream", "token-types", "tom-select", "toml", "toml-eslint-parser", "tomlify-j0.4", "tone", "topo", "topojson-client", "topojson-server", "topological-sort", "toposort", "toposort-class", "tosource", "totalist", "totp-generator", "touch", "tough-cookie", "toxic", "tr46", "trace-event-lib", "tracer", "transformation-matrix", "transliteration", "trash-cli", "traverse", "traverse-chain", "travis-cov", "travis-deploy-once", "tree-changes", "tree-dump", "tree-kill", "tree-kit", "tree-sitter", "tree-sitter-bash", "tree-sitter-javascript", "tree-sitter-json", "tree-sitter-typescript", "tree-sync", "treeify", "treeverse", "trim", "trim-canvas", "trim-lines", "trim-newlines", "trim-off-newlines", "trim-repeated", "trim-right", "trim-trailing-lines", "triple-beam", "trix", "troika-three-text", "troika-three-utils", "troika-worker-utils", "tronweb", "trough", "trouter", "true-case-path", "true-myth", "truffle", "truffle-hdwallet-provider", "truncate-utf8-bytes", "tryer", "tryor", "ts-algebra", "ts-api-utils", "ts-checker-rspack-plugin", "ts-command-line-args", "ts-custom-error", "ts-debounce", "ts-declaration-location", "ts-dedent", "ts-deepmerge", "ts-easing", "ts-error", "ts-essentials", "ts-expect", "ts-generator", "ts-graphviz", "ts-helpers", "ts-interface-checker", "ts-invariant", "ts-is-present", "ts-jest", "ts-json-schema-generator", "ts-loader", "ts-log", "ts-map", "ts-md5", "ts-mixer", "ts-mocha", "ts-mockito", "ts-morph", "ts-node", "ts-node-dev", "ts-object-utils", "ts-patch", "ts-pattern", "ts-pnp", "ts-poet", "ts-proto", "ts-proto-descriptors", "ts-prune", "ts-retry-promise", "ts-standard", "ts-toolbelt", "ts-type", "ts-unused-exports", "ts_dependency_graph", "tsafe", "tsc", "tsc-alias", "tsc-files", "tsc-watch", "tsconfck", "tsconfig", "tsconfig-paths", "tsconfig-paths-webpack-plugin", "tscpaths", "tsd", "tsdown", "tsdx", "tsickle", "tsify", "tslib", "tslint", "tslint-config-airbnb", "tslint-config-prettier", "tslint-config-standard", "tslint-consistent-codestyle", "tslint-eslint-rules", "tslint-immutable", "tslint-loader", "tslint-microsoft-contrib", "tslint-plugin-prettier", "tslint-react", "tslint-sonarts", "tslog", "tsm", "tsoa", "tsparticles", "tss-react", "tsscmp", "tsup", "tsutils", "tsutils-etc", "tsx", "tsyringe", "ttf2eot", "ttf2woff", "ttf2woff2", "ttl-set", "tty-browserify", "tty-table", "ttypescript", "tuf-js", "tunnel", "tunnel-agent", "tunnel-rat", "tunnel-ssh", "turbo", "turbo-darwin-64", "turbo-darwin-arm64", "turbo-ignore", "turbo-linux-64", "turbo-linux-arm64", "turbo-stream", "turbo-windows-64", "turbo-windows-arm64", "turf-jsts", "turndown", "turndown-plugin-gfm", "tus-js-client", "tv4", "tw-animate-css", "tw-to-css", "tween-functions", "tweetnacl", "tweetnacl-util", "twemoji-parser", "twig", "twilio", "twitch-video-element", "twitter-api-v2", "twoslash", "twoslash-protocol", "tx2", "typanion", "type", "type-check", "type-coverage", "type-detect", "type-fest", "type-flag", "type-is", "type-level-regexp", "type-name", "type-of", "typebox", "typechain", "typed-array-buffer", "typed-array-byte-length", "typed-array-byte-offset", "typed-array-length", "typed-assert", "typed-emitter", "typed-error", "typed-function", "typed-inject", "typed-query-selector", "typed-rest-client", "typed-styles", "typedarray", "typedarray-dts", "typedarray-pool", "typedarray-to-buffer", "typedarray.prototype.slice", "typedi", "typedoc", "typedoc-default-themes", "typedoc-plugin-coverage", "typedoc-plugin-external-module-name", "typedoc-plugin-markdown", "typedoc-plugin-missing-exports", "typeforce", "typeid-js", "typeof-article", "typeorm", "typeorm-naming-strategies", "types-ramda", "types-registry", "typesafe-actions", "typesafe-path", "typescript", "typescript-auto-import-cache", "typescript-compare", "typescript-eslint", "typescript-eslint-parser", "typescript-event-target", "typescript-formatter", "typescript-json-schema", "typescript-language-server", "typescript-logic", "typescript-memoize", "typescript-paths", "typescript-plugin-css-modules", "typescript-transform-paths", "typescript-tslint-plugin", "typescript-tuple", "typesense", "typeson", "typewise", "typewise-core", "typia", "typical", "typings", "typo-js", "typpy", "tz-lookup", "ua-is-frozen", "ua-parser-js", "uc.micro", "ufo", "uglify-es", "uglify-js", "uglify-save-license", "uglify-to-browserify", "uglifycss", "uglifyify", "uglifyjs", "uglifyjs-webpack-plugin", "uhyphen", "uid", "uid-number", "uid-promise", "uid-safe", "uid2", "uint8array-extras", "uint8array-tools", "uint8arrays", "ulid", "ulidx", "ultracite", "ultrahtml", "ultron", "umask", "umd", "umi", "umi-request", "umzug", "unbash", "unbox-primitive", "unbuild", "unbzip2-stream", "unc-path-regex", "unconfig", "unconfig-core", "uncontrollable", "uncrypto", "unctx", "undeclared-identifiers", "undefsafe", "underscore", "underscore.string", "undertaker", "undertaker-registry", "undici", "undici-types", "unenv", "unenv-nightly", "unescape", "unescape-js", "unexpected", "unfetch", "unhead", "unherit", "uni-global", "unicode-byte-truncate", "unicode-canonical-property-names-ecmascript", "unicode-emoji-modifier-base", "unicode-emoji-utils", "unicode-length", "unicode-match-property-ecmascript", "unicode-match-property-value-ecmascript", "unicode-properties", "unicode-property-aliases-ecmascript", "unicode-substring", "unicode-trie", "unicorn-magic", "unidecode", "unidiff", "unidragger", "unified", "unified-args", "unified-engine", "unified-lint-rule", "unified-message-control", "unifont", "unimodules-app-loader", "unimport", "union", "union-class-names", "union-value", "unionfs", "uniq", "uniqid", "uniqs", "unique-filename", "unique-names-generator", "unique-random-array", "unique-slug", "unique-stream", "unique-string", "unirest", "unist-builder", "unist-util-filter", "unist-util-find-after", "unist-util-find-all-after", "unist-util-generated", "unist-util-inspect", "unist-util-is", "unist-util-map", "unist-util-modify-children", "unist-util-position", "unist-util-position-from-estree", "unist-util-remove", "unist-util-remove-position", "unist-util-stringify-position", "unist-util-visit", "unist-util-visit-children", "unist-util-visit-parents", "universal-analytics", "universal-cookie", "universal-github-app-jwt", "universal-user-agent", "universalify", "unix-crypt-td-js", "unix-dgram", "unixify", "unleash-client", "unleash-proxy-client", "unload", "unminified-webpack-plugin", "unocss", "unorm", "unpipe", "unplugin", "unplugin-auto-import", "unplugin-dts", "unplugin-icons", "unplugin-swc", "unplugin-utils", "unplugin-vue-components", "unplugin-vue-define-options", "unplugin-vue-router", "unquote", "unraw", "unrs-resolver", "unrun", "unset-value", "unstorage", "until-async", "untildify", "untun", "untyped", "unwasm", "unzip", "unzip-crx-3", "unzip-response", "unzip-stream", "unzipper", "upath", "upath2", "update-browserslist-db", "update-check", "update-diff", "update-input-width", "update-notifier", "update-notifier-cjs", "update-section", "uplot", "upper-case", "upper-case-first", "uppercamelcase", "uqr", "uri-js", "uri-js-replace", "uri-path", "uri-templates", "urijs", "urix", "url", "url-join", "url-loader", "url-parse", "url-parse-lax", "url-pattern", "url-polyfill", "url-regex", "url-regex-safe", "url-search-params-polyfill", "url-set-query", "url-slug", "url-template", "url-to-options", "url-toolkit", "url-value-parser", "urlencode", "urlgrey", "urllib", "urlpattern-polyfill", "urql", "usb", "use", "use-callback-ref", "use-composed-ref", "use-context-selector", "use-debounce", "use-deep-compare", "use-deep-compare-effect", "use-device-pixel-ratio", "use-editable", "use-effect-event", "use-immer", "use-intl", "use-isomorphic-layout-effect", "use-latest", "use-latest-callback", "use-local-storage-state", "use-memo-one", "use-places-autocomplete", "use-query-params", "use-resize-observer", "use-sidecar", "use-stick-to-bottom", "use-subscription", "use-sync-external-store", "usehooks-ts", "user", "user-home", "useragent", "userhome", "username", "username-sync", "utf-8-validate", "utf7", "utf8", "utf8-byte-length", "utif", "utif2", "util", "util-arity", "util-deprecate", "util-extend", "util-promisify", "util.promisify", "utila", "utile", "utility", "utility-types", "utils-merge", "utrie", "uuencode", "uuid", "uuid-browser", "uuid-parse", "uuidv4", "uuidv7", "uvm", "uvu", "uzip", "v-calendar", "v8-compile-cache", "v8-compile-cache-lib", "v8-to-istanbul", "v8flags", "v8n", "vali-date", "valibot", "valid-data-url", "valid-url", "validate-commit-msg", "validate-npm-package-license", "validate-npm-package-name", "validate.io-array", "validate.io-function", "validate.io-integer", "validate.io-integer-array", "validate.io-number", "validate.js", "validator", "valtio", "value-equal", "value-or-function", "value-or-promise", "vanilla-colorful", "vanilla-cookieconsent", "vanilla-picker", "vant", "varint", "varuint-bitcoin", "vary", "vasync", "vaul", "vconsole", "vee-validate", "vega", "vega-canvas", "vega-crossfilter", "vega-dataflow", "vega-embed", "vega-encode", "vega-event-selector", "vega-expression", "vega-force", "vega-format", "vega-functions", "vega-geo", "vega-hierarchy", "vega-interpreter", "vega-label", "vega-lite", "vega-loader", "vega-parser", "vega-projection", "vega-regression", "vega-runtime", "vega-scale", "vega-scenegraph", "vega-selections", "vega-statistics", "vega-time", "vega-tooltip", "vega-transforms", "vega-typings", "vega-util", "vega-view", "vega-view-transforms", "vega-voronoi", "vega-wordcloud", "velocityjs", "vendors", "vercel", "verdaccio", "verdaccio-audit", "verdaccio-htpasswd", "verror", "version-range", "vfile", "vfile-location", "vfile-matter", "vfile-message", "vfile-reporter", "vfile-sort", "vfile-statistics", "victory", "victory-area", "victory-axis", "victory-bar", "victory-box-plot", "victory-brush-container", "victory-brush-line", "victory-candlestick", "victory-canvas", "victory-chart", "victory-core", "victory-create-container", "victory-cursor-container", "victory-errorbar", "victory-group", "victory-histogram", "victory-legend", "victory-line", "victory-native", "victory-pie", "victory-polar-axis", "victory-scatter", "victory-selection-container", "victory-shared-events", "victory-stack", "victory-tooltip", "victory-vendor", "victory-voronoi", "victory-voronoi-container", "victory-zoom-container", "video.js", "videojs-contrib-quality-levels", "videojs-font", "videojs-vtt.js", "viem", "view-design", "viewerjs", "viewport-mercator-project", "vimeo-video-element", "vinyl", "vinyl-buffer", "vinyl-contents", "vinyl-file", "vinyl-fs", "vinyl-paths", "vinyl-source-stream", "vinyl-sourcemap", "vinyl-sourcemaps-apply", "virtua", "virtual-dom", "vis-data", "vis-network", "vite", "vite-bundle-analyzer", "vite-bundle-visualizer", "vite-compatible-readable-stream", "vite-dev-rpc", "vite-hot-client", "vite-imagetools", "vite-node", "vite-plugin-checker", "vite-plugin-commonjs", "vite-plugin-compression", "vite-plugin-css-injected-by-js", "vite-plugin-dts", "vite-plugin-dynamic-import", "vite-plugin-environment", "vite-plugin-eslint", "vite-plugin-full-reload", "vite-plugin-html", "vite-plugin-inspect", "vite-plugin-istanbul", "vite-plugin-md", "vite-plugin-mkcert", "vite-plugin-monaco-editor", "vite-plugin-node-polyfills", "vite-plugin-pwa", "vite-plugin-ruby", "vite-plugin-singlefile", "vite-plugin-solid", "vite-plugin-static-copy", "vite-plugin-storybook-nextjs", "vite-plugin-svg-icons", "vite-plugin-svgr", "vite-plugin-top-level-await", "vite-plugin-vue-devtools", "vite-plugin-vue-inspector", "vite-plugin-vue-tracer", "vite-plugin-vue2", "vite-plugin-vuetify", "vite-plugin-wasm", "vite-svg-loader", "vite-tsconfig-paths", "vitefu", "vitepress", "vitest", "vitest-axe", "vitest-browser-react", "vitest-canvas-mock", "vitest-environment-nuxt", "vitest-fetch-mock", "vitest-mock-extended", "vizion", "vlq", "vm-browserify", "vm2", "void-elements", "volar-service-css", "volar-service-emmet", "volar-service-html", "volar-service-prettier", "volar-service-typescript", "volar-service-typescript-twoslash-queries", "volar-service-yaml", "vorpal", "vows", "vscode", "vscode-css-languageservice", "vscode-html-languageservice", "vscode-json-languageservice", "vscode-jsonrpc", "vscode-languageclient", "vscode-languageserver", "vscode-languageserver-protocol", "vscode-languageserver-textdocument", "vscode-languageserver-types", "vscode-markdown-languageservice", "vscode-nls", "vscode-oniguruma", "vscode-textmate", "vscode-uri", "vt-pbf", "vue", "vue-advanced-cropper", "vue-awesome-swiper", "vue-axios", "vue-bundle-renderer", "vue-chartjs", "vue-class-component", "vue-cli-plugin-element", "vue-cli-plugin-vuetify", "vue-clipboard2", "vue-codemirror", "vue-component-meta", "vue-component-type-helpers", "vue-cropper", "vue-demi", "vue-devtools-stub", "vue-docgen-api", "vue-echarts", "vue-eslint-parser", "vue-flow-layout", "vue-functional-data-merge", "vue-hot-reload-api", "vue-html-loader", "vue-i18n", "vue-inbrowser-compiler-independent-utils", "vue-jest", "vue-lazyload", "vue-loader", "vue-markdown-loader", "vue-meta", "vue-multiselect", "vue-observe-visibility", "vue-property-decorator", "vue-quill-editor", "vue-resize", "vue-resource", "vue-router", "vue-select", "vue-server-renderer", "vue-sonner", "vue-style-loader", "vue-svg-loader", "vue-template-compiler", "vue-template-es2015-compiler", "vue-tsc", "vue-virtual-scroller", "vue3-apexcharts", "vuedraggable", "vuepress", "vuetify", "vuetify-loader", "vuex", "vxe-table", "w-json", "w3c-hr-time", "w3c-keyname", "w3c-xmlserializer", "wagmi", "wait-for-expect", "wait-on", "wait-port", "walk", "walk-back", "walk-sync", "walk-up-path", "walkdir", "walker", "wangeditor", "warn-once", "warning", "wasm-feature-detect", "watch", "watchify", "watchpack", "watchpack-chokidar2", "watskeburt", "wavesurfer.js", "wbuf", "wct-browser-legacy", "wct-mocha", "wcwidth", "wd", "weak-lru-cache", "weak-map", "weakmap-polyfill", "weapon-regex", "weaviate-client", "web-animations-js", "web-encoding", "web-namespaces", "web-push", "web-resource-inliner", "web-streams-polyfill", "web-tree-sitter", "web-vitals", "web-worker", "web3", "web3-bzz", "web3-core", "web3-core-helpers", "web3-core-method", "web3-core-promievent", "web3-core-requestmanager", "web3-core-subscriptions", "web3-eth", "web3-eth-abi", "web3-eth-accounts", "web3-eth-contract", "web3-eth-ens", "web3-eth-iban", "web3-eth-personal", "web3-net", "web3-provider-engine", "web3-providers-http", "web3-providers-ipc", "web3-providers-ws", "web3-shh", "web3-utils", "webcrypto-core", "webcrypto-shim", "webdriver", "webdriver-bidi-protocol", "webdriver-js-extender", "webdriver-manager", "webdriverio", "webextension-polyfill", "webfontloader", "webgl-constants", "webgl-context", "webgl-sdf-generator", "webidl-conversions", "webpack", "webpack-assets-manifest", "webpack-bundle-analyzer", "webpack-chain", "webpack-cli", "webpack-core", "webpack-dashboard", "webpack-dev-middleware", "webpack-dev-server", "webpack-filter-warnings-plugin", "webpack-hot-middleware", "webpack-log", "webpack-manifest-plugin", "webpack-md5-hash", "webpack-merge", "webpack-node-externals", "webpack-notifier", "webpack-remove-empty-scripts", "webpack-retry-chunk-load-plugin", "webpack-serve", "webpack-shell-plugin", "webpack-sources", "webpack-stats-plugin", "webpack-stream", "webpack-subresource-integrity", "webpack-virtual-modules", "webpack-visualizer-plugin", "webpackbar", "webrtc-adapter", "websocket", "websocket-driver", "websocket-extensions", "websocket-stream", "webstorm-disable-index", "webworkify", "well-known-symbols", "wgs84", "whatwg-encoding", "whatwg-fetch", "whatwg-mimetype", "whatwg-url", "whatwg-url-without-unicode", "wheel-gestures", "when", "when-exit", "whet.extend", "which", "which-boxed-primitive", "which-builtin-type", "which-collection", "which-module", "which-pm", "which-pm-runs", "which-typed-array", "why-is-node-running", "wicked-good-xpath", "wide-align", "widest-line", "wif", "wildcard", "wildcard-match", "win-release", "window-post-message-proxy", "window-size", "windows-release", "winreg", "winston", "winston-daily-rotate-file", "winston-transport", "wiredep", "wistia-video-element", "with", "with-open-file", "wkt-parser", "wkx", "wmf", "wolfy87-eventemitter", "wonka", "word", "word-wrap", "wordnet-db", "wordwrap", "wordwrapjs", "workbox-background-sync", "workbox-broadcast-update", "workbox-build", "workbox-cacheable-response", "workbox-core", "workbox-expiration", "workbox-google-analytics", "workbox-navigation-preload", "workbox-precaching", "workbox-range-requests", "workbox-recipes", "workbox-routing", "workbox-strategies", "workbox-streams", "workbox-sw", "workbox-webpack-plugin", "workbox-window", "worker-factory", "worker-farm", "worker-loader", "worker-rpc", "worker-timers", "worker-timers-broker", "worker-timers-worker", "workerd", "workerpool", "workflow", "world-calendars", "wouter", "wrangler", "wrap-ansi", "wrappy", "wrench", "wretch", "write", "write-file-atomic", "write-file-webpack-plugin", "write-json-file", "write-pkg", "write-yaml-file", "ws", "wsl-utils", "wtf-8", "x-default-browser", "x-is-string", "x-path", "x-xss-protection", "x256", "xcase", "xcode", "xdate", "xdg-app-paths", "xdg-basedir", "xdg-portable", "xe-utils", "xhr", "xhr-mock", "xhr-request", "xhr-request-promise", "xhr2", "xlsx", "xlsx-js-style", "xml", "xml-but-prettier", "xml-crypto", "xml-encryption", "xml-escape", "xml-formatter", "xml-js", "xml-lexer", "xml-name-validator", "xml-parse-from-string", "xml-parser-xo", "xml-reader", "xml-utils", "xml2js", "xml2json", "xmlbuilder", "xmlbuilder2", "xmlchars", "xmlcreate", "xmldoc", "xmldom", "xmlhttprequest", "xmlhttprequest-ssl", "xo", "xorshift", "xpath", "xpath.js", "xregexp", "xrpl", "xss", "xstate", "xstream", "xtend", "xterm", "xterm-addon-fit", "xxhash-wasm", "xxhashjs", "y-prosemirror", "y-protocols", "y-websocket", "y18n", "yaeti", "yaku", "yalc", "yallist", "yaml", "yaml-ast-parser", "yaml-eslint-parser", "yaml-front-matter", "yaml-js", "yaml-language-server", "yaml-lint", "yaml-loader", "yamljs", "yamux-js", "yargonaut", "yargs", "yargs-parser", "yargs-unparser", "yarn", "yarn-deduplicate", "yauzl", "yauzl-clone", "yauzl-promise", "yazl", "yeast", "yeoman-assert", "yeoman-character", "yeoman-doctor", "yeoman-environment", "yeoman-generator", "yeoman-test", "yesno", "yet-another-react-lightbox", "yjs", "ylru", "yn", "yo", "yocto-queue", "yocto-spinner", "yoctocolors", "yoctocolors-cjs", "yoga-layout", "yoga-layout-prebuilt", "yoga-wasm-web", "yorkie", "yosay", "youch", "youch-core", "youtube-player", "youtube-video-element", "ytdl-core", "yup", "yurnalist", "z-schema", "zen-observable", "zen-observable-ts", "zen-push", "zenscroll", "zhead", "zimmerframe", "zip-dir", "zip-stream", "zlib", "zlibjs", "zod", "zod-from-json-schema", "zod-openapi", "zod-to-json-schema", "zod-to-ts", "zod-validation-error", "zone.js", "zrender", "zstd-codec", "zstddec", "zustand", "zuul", "zwitch", "zx", "zxcvbn"];

// src/typosquat.ts
var MIN_NAME_LENGTH = 5;
var AFFIX = /^(?:node|npm|js)(.{5,})$|^(.{5,}?)(?:js|node|npm)$/;
var squash = (name) => name.toLowerCase().replace(/[-_./@]/g, "");
function withinOneEdit(a, b) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  if (a.length === b.length) {
    if (a.slice(i + 1) === b.slice(i + 1)) return true;
    return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
  }
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}
var DEFAULT_NAMES = { targets: POPULAR_TARGETS, known: /* @__PURE__ */ new Set([...KNOWN_PACKAGES, ...POPULAR_TARGETS]) };
function findLookAlike(name, names2 = DEFAULT_NAMES) {
  if (name.length < MIN_NAME_LENGTH || names2.known.has(name)) return null;
  const squashed = squash(name);
  const affix = AFFIX.exec(squashed);
  const stripped = affix ? affix[1] ?? affix[2] : void 0;
  for (const target of names2.targets) {
    if (target.length < MIN_NAME_LENGTH) continue;
    const targetSquashed = squash(target);
    if (squashed === targetSquashed) return { imitates: target, how: "separators" };
    if (withinOneEdit(name, target)) return { imitates: target, how: "one-edit" };
    if (stripped !== void 0 && stripped === targetSquashed) return { imitates: target, how: "affix" };
  }
  return null;
}

// src/signals.ts
var NEW_PACKAGE_DAYS = 30;
var NEW_VERSION_DAYS = 7;
var DAY_MS = 24 * 60 * 60 * 1e3;
var CONCURRENCY = 8;
var NPMJS = "registry.npmjs.org";
var LEVEL_ORDER = ["high", "medium", "info"];
var levelRank = (level) => LEVEL_ORDER.indexOf(level);
function onPublicRegistry(p) {
  if (p.source !== "registry") return false;
  if (!p.resolved) return true;
  try {
    return new URL(p.resolved).host === NPMJS;
  } catch {
    return false;
  }
}
function ageInDays(iso, now) {
  const time = typeof iso === "string" ? Date.parse(iso) : NaN;
  return Number.isNaN(time) ? null : Math.max(0, Math.floor((now.getTime() - time) / DAY_MS));
}
function isUnpublished(doc) {
  const versions = doc.versions;
  return doc.time !== void 0 && "unpublished" in doc.time && (!versions || Object.keys(versions).length === 0);
}
function registrySignals(group, info, now) {
  const { lookup } = info;
  if (lookup.kind === "unreachable") return [];
  const scoped = group.name.startsWith("@");
  if (lookup.kind === "not-found" || lookup.kind === "found" && isUnpublished(lookup.doc)) {
    return [
      scoped ? {
        kind: "maybe-private",
        level: "medium"
      } : {
        kind: "missing",
        level: "high"
      }
    ];
  }
  const signals = [];
  let versionDoc;
  if (lookup.kind === "found") {
    const doc = lookup.doc;
    const created = ageInDays(doc.time?.["created"], now);
    if (created !== null && created < NEW_PACKAGE_DAYS) {
      signals.push({
        kind: "new-package",
        level: "medium",
        ageDays: created
      });
    }
    if (group.version) {
      versionDoc = doc.versions?.[group.version];
      if (!versionDoc) {
        signals.push({
          kind: "version-removed",
          level: "high"
        });
      } else {
        const age = ageInDays(doc.time?.[group.version], now);
        if (age !== null && age < NEW_VERSION_DAYS && (created === null || created >= NEW_PACKAGE_DAYS)) {
          signals.push({
            kind: "new-version",
            level: "medium",
            ageDays: age
          });
        }
      }
    }
  } else if (group.version) {
    const versionLookup = info.versions.get(group.version);
    if (versionLookup?.kind === "not-found") {
      signals.push({
        kind: "version-removed",
        level: "high"
      });
    } else if (versionLookup?.kind === "found") {
      versionDoc = versionLookup.doc;
    }
  }
  if (versionDoc) {
    if (typeof versionDoc.deprecated === "string" && versionDoc.deprecated.trim()) {
      signals.push({
        kind: "deprecated",
        level: "info",
        deprecation: versionDoc.deprecated.trim()
      });
    }
    const maintainers = Array.isArray(versionDoc.maintainers) ? versionDoc.maintainers : void 0;
    if (maintainers?.length === 1) {
      signals.push({
        kind: "single-maintainer",
        level: "info"
      });
    }
  }
  return signals;
}
function offlineSignals(group) {
  const signals = [];
  const lookAlike = findLookAlike(group.name);
  if (lookAlike) {
    signals.push({
      kind: "typosquat",
      level: "high",
      imitates: lookAlike.imitates,
      lookAlike: lookAlike.how
    });
  }
  if (group.copies.some((p) => p.hasInstallScript)) {
    signals.push({
      kind: "install-script",
      level: "info"
    });
  }
  return signals;
}
async function mapLimit(items, limit, fn) {
  let next = 0;
  const worker = async () => {
    while (next < items.length) await fn(items[next++]);
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
}
async function scanRegistry(inventory, client, now) {
  const warnings = [];
  const candidates = inventory.packages.filter(onPublicRegistry);
  const elsewhere = inventory.packages.filter((p) => p.source === "registry" && !onPublicRegistry(p)).length;
  if (elsewhere) warnings.push({ code: "npm-other-registry", count: elsewhere });
  const groups = groupByVersion(candidates);
  const names2 = [...new Set(groups.map((g) => g.name))];
  const info = /* @__PURE__ */ new Map();
  await mapLimit(names2, CONCURRENCY, async (name) => {
    info.set(name, { lookup: await client.packument(name), versions: /* @__PURE__ */ new Map() });
  });
  const bigVersions = groups.filter((g) => g.version && info.get(g.name)?.lookup.kind === "too-large");
  await mapLimit(bigVersions, CONCURRENCY, async (g) => {
    info.get(g.name).versions.set(g.version, await client.version(g.name, g.version));
  });
  const unreachable = names2.filter((n) => info.get(n)?.lookup.kind === "unreachable");
  const failed = names2.length > 0 && unreachable.length === names2.length;
  if (unreachable.length && !failed) {
    warnings.push({ code: "npm-lookups-failed", count: unreachable.length, sample: unreachable.slice(0, 3) });
  }
  const packages = [];
  for (const group of groups) {
    const signals = [...offlineSignals(group), ...registrySignals(group, info.get(group.name), now)].sort(
      (a, b) => levelRank(a.level) - levelRank(b.level)
    );
    if (!signals.length) continue;
    packages.push({
      name: group.name,
      ...group.version ? { version: group.version } : {},
      ...group.spec ? { spec: group.spec } : {},
      ...placement(group),
      signals
    });
  }
  const worst = (p) => levelRank(p.signals[0].level);
  packages.sort((a, b) => worst(a) - worst(b) || a.name.localeCompare(b.name));
  const reason = info.get(unreachable[0] ?? "")?.lookup?.reason;
  return {
    status: failed ? "failed" : "ok",
    checked: names2.length - unreachable.length,
    ...failed ? { reason: { code: "npm-failed", detail: reason ?? "no answer" } } : {},
    packages,
    warnings
  };
}
function signalCounts(scan) {
  const counts = { high: 0, medium: 0, info: 0 };
  for (const p of scan.packages) for (const s of p.signals) counts[s.level]++;
  return counts;
}

// src/cvss.ts
function cvss3BaseScore(vector) {
  const parts = vector.trim().split("/");
  if (!/^CVSS:3\.[01]$/.test(parts[0] ?? "")) return null;
  const metrics = /* @__PURE__ */ new Map();
  for (const part of parts.slice(1)) {
    const [key, value] = part.split(":");
    if (key && value) metrics.set(key, value);
  }
  const scope = metrics.get("S");
  const changed = scope === "C";
  const pick = (key, table2) => table2[metrics.get(key) ?? ""];
  const av = pick("AV", { N: 0.85, A: 0.62, L: 0.55, P: 0.2 });
  const ac = pick("AC", { L: 0.77, H: 0.44 });
  const pr = pick("PR", changed ? { N: 0.85, L: 0.68, H: 0.5 } : { N: 0.85, L: 0.62, H: 0.27 });
  const ui = pick("UI", { N: 0.85, R: 0.62 });
  const cia = { H: 0.56, L: 0.22, N: 0 };
  const c = pick("C", cia);
  const i = pick("I", cia);
  const a = pick("A", cia);
  if (scope !== "U" && scope !== "C") return null;
  if ([av, ac, pr, ui, c, i, a].some((v) => v === void 0)) return null;
  const iss = 1 - (1 - c) * (1 - i) * (1 - a);
  const impact = changed ? 7.52 * (iss - 0.029) - 3.25 * (iss - 0.02) ** 15 : 6.42 * iss;
  if (impact <= 0) return 0;
  const exploitability = 8.22 * av * ac * pr * ui;
  return roundUp(Math.min((changed ? 1.08 : 1) * (impact + exploitability), 10));
}
function roundUp(value) {
  const scaled = Math.round(value * 1e5);
  return scaled % 1e4 === 0 ? scaled / 1e5 : (Math.floor(scaled / 1e4) + 1) / 10;
}
function severityFromScore(score) {
  if (score >= 9) return "critical";
  if (score >= 7) return "high";
  if (score >= 4) return "moderate";
  return "low";
}

// src/osv.ts
var OsvError = class extends Error {
};
var BATCH_SIZE = 1e3;
async function mapLimit2(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}
function createOsvClient(fetchFn = fetch, options = {}) {
  const baseUrl = options.baseUrl ?? "https://api.osv.dev";
  const timeoutMs = options.timeoutMs ?? 2e4;
  const attempts = options.attempts ?? 2;
  const retryDelayMs = options.retryDelayMs ?? 1e3;
  const concurrency = options.concurrency ?? 8;
  const headers = { "user-agent": options.userAgent ?? "tedarik-radari", accept: "application/json" };
  async function request(url, body) {
    let lastError = "";
    for (let attempt = 1; attempt <= attempts; attempt++) {
      if (attempt > 1 && retryDelayMs > 0) await new Promise((r) => setTimeout(r, retryDelayMs));
      let response;
      try {
        response = await fetchFn(url, {
          method: body === void 0 ? "GET" : "POST",
          headers: body === void 0 ? headers : { ...headers, "content-type": "application/json" },
          ...body === void 0 ? {} : { body: JSON.stringify(body) },
          signal: AbortSignal.timeout(timeoutMs)
        });
      } catch (error) {
        lastError = error instanceof Error ? error.message : String(error);
        continue;
      }
      if (response.ok) {
        try {
          return await response.json();
        } catch {
          throw new OsvError(`${url} did not answer with JSON`);
        }
      }
      lastError = `HTTP ${response.status}`;
      if (response.status !== 429 && response.status < 500) break;
    }
    throw new OsvError(`could not reach ${url} (${lastError})`);
  }
  async function batch(queries) {
    const data = await request(`${baseUrl}/v1/querybatch`, { queries });
    const results = isRecord(data) ? data["results"] : void 0;
    if (!Array.isArray(results) || results.length !== queries.length) {
      throw new OsvError("OSV answered the batch query with an unexpected shape");
    }
    return results.map((r) => isRecord(r) ? r : {});
  }
  const ids = (result) => (result.vulns ?? []).flatMap((v) => typeof v.id === "string" ? [v.id] : []);
  return {
    async queryBatch(packages) {
      const all = [];
      for (let start = 0; start < packages.length; start += BATCH_SIZE) {
        const chunk = packages.slice(start, start + BATCH_SIZE);
        const query = (p, pageToken) => ({
          package: { name: p.name, ecosystem: "npm" },
          version: p.version,
          ...pageToken ? { page_token: pageToken } : {}
        });
        const results = await batch(chunk.map((p) => query(p)));
        for (let i = 0; i < chunk.length; i++) {
          const found = ids(results[i]);
          let token = results[i].next_page_token;
          while (typeof token === "string" && token !== "") {
            const [page] = await batch([query(chunk[i], token)]);
            found.push(...ids(page));
            token = page.next_page_token;
          }
          all.push([...new Set(found)]);
        }
      }
      return all;
    },
    async getRecords(idList) {
      const records = /* @__PURE__ */ new Map();
      const failed = [];
      await mapLimit2([...new Set(idList)], concurrency, async (id) => {
        try {
          const data = await request(`${baseUrl}/v1/vulns/${encodeURIComponent(id)}`);
          if (isRecord(data) && typeof data["id"] === "string") records.set(id, data);
          else failed.push(id);
        } catch {
          failed.push(id);
        }
      });
      return { records, failed: failed.sort() };
    }
  };
}
var ZERO = { major: 0, minor: 0, patch: 0, prerelease: [] };
function fixedVersion(record, name, version) {
  const installed = parseSemver(version);
  if (!installed) return void 0;
  for (const affected of record.affected ?? []) {
    if (affected.package?.ecosystem !== "npm" || affected.package.name !== name) continue;
    for (const range of affected.ranges ?? []) {
      if (range.type !== "SEMVER" && range.type !== "ECOSYSTEM") continue;
      let introduced = null;
      for (const event of range.events ?? []) {
        if (event["introduced"] !== void 0) {
          introduced = event["introduced"] === "0" ? ZERO : parseSemver(event["introduced"]);
          continue;
        }
        const fixed = event["fixed"];
        const lastAffected = event["last_affected"];
        if (introduced && compareSemver(installed, introduced) >= 0) {
          if (fixed !== void 0) {
            const end = parseSemver(fixed);
            if (end && compareSemver(installed, end) < 0) return fixed;
          } else if (lastAffected !== void 0) {
            const end = parseSemver(lastAffected);
            if (end && compareSemver(installed, end) <= 0) return void 0;
          }
        }
        if (fixed !== void 0 || lastAffected !== void 0) introduced = null;
      }
    }
  }
  return void 0;
}
var GITHUB_LABELS = {
  CRITICAL: "critical",
  HIGH: "high",
  MODERATE: "moderate",
  MEDIUM: "moderate",
  LOW: "low"
};
function sortAliases(aliases) {
  const cve = (id) => id.startsWith("CVE-") ? 0 : 1;
  return [...new Set(aliases)].sort((a, b) => cve(a) - cve(b) || a.localeCompare(b));
}
function toVulnerability(record, name, version) {
  const aliases = sortAliases((record.aliases ?? []).filter((a) => typeof a === "string"));
  const cwes = record.database_specific?.["cwe_ids"];
  const malicious = record.id.startsWith("MAL-") || aliases.some((a) => a.startsWith("MAL-")) || Array.isArray(cwes) && cwes.includes("CWE-506");
  let cvss;
  for (const entry of record.severity ?? []) {
    if (entry.type !== "CVSS_V3" || typeof entry.score !== "string") continue;
    const score = cvss3BaseScore(entry.score);
    if (score !== null) {
      cvss = { vector: entry.score, score };
      break;
    }
  }
  const label = record.database_specific?.["severity"];
  const github = typeof label === "string" ? GITHUB_LABELS[label.toUpperCase()] : void 0;
  let severity = "unknown";
  let severitySource = "none";
  if (malicious) [severity, severitySource] = ["critical", "malicious"];
  else if (github) [severity, severitySource] = [github, "github"];
  else if (cvss) [severity, severitySource] = [severityFromScore(cvss.score), "cvss"];
  const fixedIn = fixedVersion(record, name, version);
  return {
    id: record.id,
    aliases,
    ...typeof record.summary === "string" && record.summary.trim() ? { summary: record.summary.trim() } : {},
    severity,
    severitySource,
    ...cvss ? { cvss } : {},
    malicious,
    ...fixedIn ? { fixedIn } : {},
    ...typeof record.published === "string" ? { published: record.published } : {},
    url: `https://osv.dev/vulnerability/${encodeURIComponent(record.id)}`
  };
}

// src/vulns.ts
var SEVERITY_ORDER = ["critical", "high", "moderate", "low", "unknown"];
var rank = (s) => SEVERITY_ORDER.indexOf(s);
function dedupeVulnerabilities(vulns) {
  const ordered = [...vulns].sort((a, b) => Number(b.id.startsWith("MAL-")) - Number(a.id.startsWith("MAL-")));
  const kept = [];
  for (const v of ordered) {
    const same = kept.find(
      (k) => k.aliases.includes(v.id) || v.aliases.includes(k.id) || k.malicious && v.malicious
    );
    if (!same) {
      kept.push({ ...v, aliases: [...v.aliases] });
      continue;
    }
    for (const id of [v.id, ...v.aliases]) {
      if (id !== same.id && !same.aliases.includes(id)) same.aliases.push(id);
    }
    if (rank(v.severity) < rank(same.severity)) Object.assign(same, { severity: v.severity, severitySource: v.severitySource });
    same.malicious ||= v.malicious;
    if (!same.fixedIn && v.fixedIn) same.fixedIn = v.fixedIn;
    if (!same.summary && v.summary) same.summary = v.summary;
    if (!same.cvss && v.cvss) same.cvss = v.cvss;
  }
  return kept.sort((a, b) => rank(a.severity) - rank(b.severity) || a.id.localeCompare(b.id));
}
function unknownVulnerability(id) {
  return {
    id,
    aliases: [],
    severity: "unknown",
    severitySource: "none",
    malicious: id.startsWith("MAL-"),
    url: `https://osv.dev/vulnerability/${encodeURIComponent(id)}`
  };
}
async function scanVulnerabilities(inventory, client) {
  const warnings = [];
  if (inventory.source === "package.json") {
    return {
      status: "skipped",
      checked: 0,
      reason: { code: "osv-skipped-no-lockfile" },
      packages: [],
      warnings
    };
  }
  const notRegistry = inventory.packages.filter((p) => p.source !== "registry").length;
  if (notRegistry) {
    warnings.push({ code: "osv-not-registry", count: notRegistry });
  }
  const list2 = groupByVersion(inventory.packages.filter((p) => p.source === "registry" && p.version));
  if (!list2.length) return { status: "ok", checked: 0, packages: [], warnings };
  let idsPerPackage;
  try {
    idsPerPackage = await client.queryBatch(list2.map(({ name, version }) => ({ name, version })));
  } catch (error) {
    if (!(error instanceof OsvError)) throw error;
    return {
      status: "failed",
      checked: 0,
      reason: { code: "osv-failed", detail: error.message },
      packages: [],
      warnings
    };
  }
  const { records, failed } = await client.getRecords(idsPerPackage.flat());
  if (failed.length) {
    warnings.push({ code: "osv-records-failed", count: failed.length, sample: failed.slice(0, 3) });
  }
  const packages = [];
  list2.forEach((group, index) => {
    const vulns = (idsPerPackage[index] ?? []).flatMap((id) => {
      const record = records.get(id);
      if (!record) return [unknownVulnerability(id)];
      if (record.withdrawn) return [];
      return [toVulnerability(record, group.name, group.version)];
    });
    if (!vulns.length) return;
    packages.push({
      name: group.name,
      version: group.version,
      ...placement(group),
      vulnerabilities: dedupeVulnerabilities(vulns)
    });
  });
  const worst = (p) => Math.min(...p.vulnerabilities.map((v) => rank(v.severity)));
  packages.sort((a, b) => worst(a) - worst(b) || a.name.localeCompare(b.name) || a.version.localeCompare(b.version));
  return { status: "ok", checked: list2.length, packages, warnings };
}
function severityCounts(scan) {
  const counts = { critical: 0, high: 0, moderate: 0, low: 0, unknown: 0 };
  for (const p of scan.packages) for (const v of p.vulnerabilities) counts[v.severity]++;
  return counts;
}

// src/render.ts
function summarize(inventory) {
  const scopes = { prod: 0, dev: 0, optional: 0, devOptional: 0 };
  for (const p of inventory.packages) scopes[p.scope]++;
  const direct = inventory.packages.filter((p) => p.direct).length;
  return {
    total: inventory.packages.length,
    unique: new Set(inventory.packages.map((p) => `${p.name}@${p.version ?? p.spec ?? ""}`)).size,
    direct,
    transitive: inventory.packages.length - direct,
    scopes,
    platformSpecific: inventory.packages.filter((p) => p.platformSpecific).length
  };
}
var MAX_VIA = 3;
var MAX_LISTED = 10;
var MAX_DEDUCTIONS = 5;
var SUMMARY_WIDTH = 72;
var pkgId = (p) => `${p.name}@${p.version ?? p.spec ?? "?"}`;
function viaText(via, t) {
  if (via.length <= MAX_VIA) return via.join(", ");
  return `${via.slice(0, MAX_VIA).join(", ")} ${t.more(via.length - MAX_VIA)}`;
}
function fromText(p, t) {
  if (p.direct) return t.direct;
  return p.via.length ? t.via(viaText(p.via, t)) : "?";
}
function shorten(text, width) {
  return text.length <= width ? text : text.slice(0, width - 1) + "\u2026";
}
function points(n) {
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}
function commonPrefix(names2) {
  let prefix = names2[0] ?? "";
  for (const name of names2) while (!name.startsWith(prefix)) prefix = prefix.slice(0, -1);
  return prefix;
}
function groupLabel(names2, version) {
  if (names2.length < 2) return `${names2[0]}@${version ?? "?"}`;
  const prefix = commonPrefix(names2);
  return prefix.length >= 3 ? `${prefix}*@${version ?? "?"}` : `${names2[0]}@${version ?? "?"}`;
}
function collapse(items, findings) {
  const groups = /* @__PURE__ */ new Map();
  for (const p of items) {
    const key = p.platformSpecific ? `*|${p.version}|${p.via.join(",")}|${findings(p)}` : `${pkgId(p)}|${p.via.join(",")}`;
    const group = groups.get(key);
    if (group) group.names.push(p.name);
    else groups.set(key, { first: p, names: [p.name] });
  }
  return [...groups.values()];
}
var severityRank = (s) => SEVERITY_ORDER.indexOf(s);
function highestVersion(versions) {
  return versions.reduce((best, v) => {
    if (best === void 0) return v;
    const a = parseSemver(v);
    const b = parseSemver(best);
    return a && b ? compareSemver(a, b) > 0 ? v : best : v > best ? v : best;
  }, void 0);
}
function vulnRows(packages) {
  const rows = [];
  for (const pkg of packages) {
    const advisories = pkg.vulnerabilities.filter((v) => !v.malicious);
    if (!advisories.length) continue;
    const fixes = advisories.flatMap((v) => v.fixedIn ? [v.fixedIn] : []);
    const fix = highestVersion(fixes);
    rows.push({
      pkg,
      advisories,
      worst: advisories.map((v) => v.severity).sort((a, b) => severityRank(a) - severityRank(b))[0],
      ...fix ? { fix } : {},
      unfixed: advisories.length - fixes.length
    });
  }
  return rows.sort((a, b) => severityRank(a.worst) - severityRank(b.worst) || a.pkg.name.localeCompare(b.pkg.name));
}
function fixText(row, t) {
  if (!row.fix) return t.noFix;
  return row.unfixed ? `\u2265 ${row.fix} (${t.unfixed(row.unfixed)})` : `\u2265 ${row.fix}`;
}
function advisoryId(v) {
  const cve = v.aliases.find((a) => a.startsWith("CVE-"));
  return cve ? `${v.id} (${cve})` : v.id;
}
function malwareRows(scan, t) {
  const rows = [];
  for (const p of scan.packages) {
    for (const v of p.vulnerabilities.filter((x) => x.malicious)) rows.push([pkgId(p), v.id, fromText(p, t)]);
  }
  return rows;
}
function vulnSummaryLine(scan, t) {
  if (scan.status !== "ok") return t.notChecked(scan.reason ? t.notice(scan.reason) : scan.status);
  const counts = severityCounts(scan);
  const total = SEVERITY_ORDER.reduce((sum, s) => sum + counts[s], 0);
  if (!total) return t.vulnerabilitiesNone(scan.checked);
  const bySeverity = SEVERITY_ORDER.filter((s) => counts[s]).map((s) => `${t.severity[s]} ${counts[s]}`).join(" \xB7 ");
  return t.vulnerabilitiesFound(total, scan.packages.length, bySeverity, scan.checked);
}
function vulnGroups(scan, t) {
  const rows = vulnRows(scan.packages);
  const shipped = rows.filter((r) => !r.pkg.devOnly);
  const dev = rows.filter((r) => r.pkg.devOnly);
  return [
    { title: t.shippedTitle(shipped.length), rows: shipped },
    { title: t.devOnlyTitle(dev.length), rows: dev }
  ].filter((g) => g.rows.length);
}
var summaryCells = (r, t) => [
  t.severity[r.worst],
  pkgId(r.pkg),
  String(r.advisories.length),
  fixText(r, t),
  fromText(r.pkg, t)
];
function advisoryCells(rows, t) {
  return rows.flatMap(
    (r) => r.advisories.map((v) => [
      t.severity[v.severity],
      pkgId(r.pkg),
      advisoryId(v),
      v.fixedIn ?? "-",
      fromText(r.pkg, t),
      shorten(v.summary ?? "", SUMMARY_WIDTH)
    ])
  );
}
function signalSummaryLine(scan, t) {
  if (scan.status === "failed") return t.signalsNpmDown;
  const counts = signalCounts(scan);
  const found = ["high", "medium"].filter((l) => counts[l]).map((l) => `${t.level[l]} ${counts[l]}`);
  return found.length ? t.signalsFound(found.join(" \xB7 "), scan.checked) : t.signalsNone(scan.checked);
}
var levelRank2 = (s) => LEVEL_ORDER.indexOf(s.level);
var visibleSignals = (p) => p.signals.filter((s) => s.level !== "info");
function signalCells(scan, t) {
  const flagged = scan.packages.filter((p) => visibleSignals(p).length);
  const rows = [];
  for (const { first, names: names2 } of collapse(flagged, (p) => visibleSignals(p).map((s) => s.kind).join(","))) {
    for (const s of visibleSignals(first)) {
      const message = t.signalMessage(s, first.version);
      rows.push({
        rank: levelRank2(s),
        cells: [
          t.level[s.level],
          groupLabel(names2, first.version ?? first.spec),
          t.signalKind[s.kind],
          fromText(first, t),
          names2.length > 1 ? `${t.siblings(names2.length)}: ${message}` : message
        ]
      });
    }
  }
  return rows.sort((a, b) => a.rank - b.rank).map((r) => r.cells);
}
function signalNotes(scan) {
  const withKind = (kind) => scan.packages.filter((p) => p.signals.some((s) => s.kind === kind));
  const scripts = collapse(withKind("install-script"), () => "install-script").map(
    (g) => groupLabel(g.names, g.first.version ?? g.first.spec)
  );
  return {
    ...scripts.length ? {
      installScripts: scripts.length <= MAX_LISTED ? scripts.join(", ") : `${scripts.slice(0, MAX_LISTED).join(", ")} \u2026`
    } : {},
    deprecated: withKind("deprecated").map((p) => ({
      pkg: pkgId(p),
      note: p.signals.find((s) => s.kind === "deprecated")?.deprecation ?? ""
    })),
    singleMaintainer: withKind("single-maintainer").length
  };
}
function installScriptCount(scan) {
  return collapse(
    scan.packages.filter((p) => p.signals.some((s) => s.kind === "install-script")),
    () => "install-script"
  ).length;
}
function deductionCells(d, t) {
  const cause = t.deductionCause(d) + (d.devOnly ? ` (${t.devOnlyNote})` : "");
  return [`-${points(d.points)}`, groupLabel(d.members, d.version), cause];
}
function healthText(health, t) {
  const parts = [`${health.score}/100`, t.healthLevel[health.level]];
  if (health.malware) parts.push(t.malwareFound);
  if (!health.complete) parts.push(t.incomplete);
  return parts.join(" \xB7 ");
}
function projectName(inventory, t) {
  const p = inventory.project;
  return p.name ? `${p.name}${p.version ? "@" + p.version : ""}` : t.unnamedProject;
}
function sourceText(inventory) {
  return inventory.lockfileVersion !== void 0 ? `${inventory.source} (lockfileVersion ${inventory.lockfileVersion})` : inventory.source;
}
function scopesText(s) {
  return `prod ${s.scopes.prod} \xB7 dev ${s.scopes.dev} \xB7 optional ${s.scopes.optional} \xB7 dev+optional ${s.scopes.devOptional}`;
}
var byName = (a, b) => a.name.localeCompare(b.name) || (a.version ?? "").localeCompare(b.version ?? "") || a.path.localeCompare(b.path);
function displayName(p) {
  return p.installedAs ? `${p.installedAs} (${p.name})` : p.name;
}
function scopeText(p) {
  const parts = [p.scope];
  if (p.optional && p.scope !== "optional") parts.push("optional");
  if (p.peer) parts.push("peer");
  return parts.join(", ");
}
function packageLists(inventory, t) {
  const direct = inventory.packages.filter((p) => p.direct).sort(byName);
  const transitive = inventory.packages.filter((p) => !p.direct).sort(byName);
  return [
    {
      title: t.directTitle(direct.length),
      headers: t.directHeaders,
      rows: direct.map((p) => [displayName(p), p.version ?? p.spec ?? "?", scopeText(p), p.source])
    },
    {
      title: t.transitiveTitle(transitive.length),
      headers: t.transitiveHeaders,
      rows: transitive.map((p) => [displayName(p), p.version ?? "?", scopeText(p), viaText(p.via, t) || "-"])
    }
  ].filter((l) => l.rows.length);
}
function table(rows) {
  const widths = rows[0].map((_, column) => Math.max(...rows.map((row) => row[column].length)));
  return rows.map(
    (row) => "  " + row.map((cell, column) => column === row.length - 1 ? cell : cell.padEnd(widths[column])).join("  ").trimEnd()
  );
}
function renderText(report, options) {
  const t = strings(options.lang);
  const { inventory, vulnerabilities: scan, registry, health } = report;
  const s = summarize(inventory);
  const width = Math.max(...Object.values(t.label).map((l) => l.length)) + 1;
  const label = (text) => text.padEnd(width);
  const lines = [
    `Tedarik Radar\u0131 \xB7 ${projectName(inventory, t)}`,
    `${label(t.label.health)}${healthText(health, t)}`,
    `${label(t.label.source)}${sourceText(inventory)}`,
    `${label(t.label.packages)}${t.packagesLine(s.total, s.unique, s.direct, s.transitive)}`,
    `${label(t.label.scopes)}${scopesText(s)}`
  ];
  if (s.platformSpecific) lines.push(`${label(t.label.platform)}${t.platformLine(s.platformSpecific)}`);
  if (report.ignored && report.configFile) {
    lines.push(`${label(t.label.ignored)}${t.ignoredLine(report.ignored, report.configFile)}`);
  }
  for (const notice of report.notices) lines.push(`${label(t.label.warning)}${t.notice(notice)}`);
  const malware = malwareRows(scan, t);
  if (malware.length) {
    lines.push("", `${t.malwareTitle(malware.length)} \xB7 ${t.malwareAdvice}`, ...table([t.malwareHeaders, ...malware]));
  }
  lines.push("", vulnSummaryLine(scan, t));
  const groups = vulnGroups(scan, t);
  for (const g of groups) {
    lines.push("", g.title);
    lines.push(
      ...options.details ? table([t.advisoryHeaders, ...advisoryCells(g.rows, t)]) : table([t.vulnHeaders, ...g.rows.map((r) => summaryCells(r, t))])
    );
  }
  if (groups.length && !options.details) lines.push("", t.detailsHint);
  lines.push("", signalSummaryLine(registry, t));
  const signals = signalCells(registry, t);
  if (signals.length) lines.push("", ...table([t.signalHeaders, ...signals]));
  const notes = signalNotes(registry);
  if (notes.installScripts || notes.deprecated.length || notes.singleMaintainer) lines.push("");
  if (notes.installScripts) lines.push(t.installScripts(installScriptCount(registry), notes.installScripts));
  for (const d of notes.deprecated) lines.push(t.deprecated(d.pkg, shorten(d.note, SUMMARY_WIDTH)));
  if (notes.singleMaintainer) lines.push(t.singleMaintainer(notes.singleMaintainer));
  if (health.deductions.length) {
    const shown = health.deductions.slice(0, MAX_DEDUCTIONS);
    lines.push("", t.deductionsTitle, ...table(shown.map((d) => deductionCells(d, t))));
    if (health.deductions.length > shown.length) lines.push(`  ${t.more(health.deductions.length - shown.length)}`);
  }
  if (options.list) {
    for (const l of packageLists(inventory, t)) lines.push("", l.title, ...table([l.headers, ...l.rows]));
  } else if (s.total) {
    lines.push("", t.listHint(s.total));
  }
  return lines.join("\n") + "\n";
}
var LINKABLE = /(https?:\/\/[^\s`|]+|\b(?:www\.)?github\.com\/[^\s`|]+|(?:[\w.-]+\/[\w.-]+)?#\d+\b)/;
function md(text) {
  return text.replace(/\r?\n/g, " ").split(LINKABLE).map(
    (part, i) => i % 2 ? mdCode(part) : part.replace(/&/g, "&amp;").replace(/\\/g, "\\\\").replace(/\|/g, "\\|").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/@/g, "&#64;")
  ).join("");
}
function mdCode(text) {
  return "`" + text.replace(/`/g, "'").replace(/\|/g, "\\|") + "`";
}
function mdTable(headers, rows, code = []) {
  const cell = (text, column) => code.includes(column) && text ? mdCode(text) : md(text);
  return [
    `| ${headers.map(md).join(" | ")} |`,
    `| ${headers.map(() => "---").join(" | ")} |`,
    ...rows.map((row) => `| ${row.map(cell).join(" | ")} |`)
  ];
}
function details(summary, body) {
  return ["", `<details><summary>${md(summary)}</summary>`, "", ...body, "", "</details>"];
}
function renderMarkdown(report, options) {
  const t = strings(options.lang);
  const { inventory, vulnerabilities: scan, registry, health } = report;
  const s = summarize(inventory);
  const field = (name, value) => `**${md(name)}** ${value}  `;
  const lines = [
    `## Tedarik Radar\u0131 \xB7 ${inventory.project.name ? mdCode(projectName(inventory, t)) : md(t.unnamedProject)}`,
    "",
    field(t.label.health, md(healthText(health, t))),
    field(t.label.source, mdCode(sourceText(inventory))),
    field(t.label.packages, md(t.packagesLine(s.total, s.unique, s.direct, s.transitive)))
  ];
  if (report.ignored && report.configFile) {
    lines.push(field(t.label.ignored, md(t.ignoredLine(report.ignored, report.configFile))));
  }
  const malware = malwareRows(scan, t);
  if (malware.length) {
    lines.push(
      "",
      `### ${md(`${t.malwareTitle(malware.length)} \xB7 ${t.malwareAdvice}`)}`,
      "",
      ...mdTable(t.malwareHeaders, malware, [0])
    );
  }
  lines.push("", `### ${md(vulnSummaryLine(scan, t))}`);
  const groups = vulnGroups(scan, t);
  for (const g of groups) {
    lines.push("", `**${md(g.title)}**`, "", ...mdTable(t.vulnHeaders, g.rows.map((r) => summaryCells(r, t)), [1]));
  }
  if (groups.length && options.allAdvisories !== false) {
    const all = groups.flatMap((g) => g.rows);
    const count = all.reduce((sum, r) => sum + r.advisories.length, 0);
    lines.push(...details(t.allAdvisories(count), mdTable(t.advisoryHeaders, advisoryCells(all, t), [1])));
  }
  lines.push("", `### ${md(signalSummaryLine(registry, t))}`);
  const signals = signalCells(registry, t);
  if (signals.length) lines.push("", ...mdTable(t.signalHeaders, signals, [1]));
  const notes = signalNotes(registry);
  const bullets = [];
  if (notes.installScripts) bullets.push(`- ${md(t.installScripts(installScriptCount(registry), notes.installScripts))}`);
  for (const d of notes.deprecated) bullets.push(`- ${md(t.deprecated(d.pkg, d.note))}`);
  if (notes.singleMaintainer) bullets.push(`- ${md(t.singleMaintainer(notes.singleMaintainer))}`);
  if (bullets.length) lines.push("", ...bullets);
  if (health.deductions.length) {
    const shown = health.deductions.slice(0, MAX_DEDUCTIONS);
    lines.push("", `### ${md(t.deductionsTitle)}`, "", ...mdTable(t.deductionHeaders, shown.map((d) => deductionCells(d, t)), [1]));
    if (health.deductions.length > shown.length) lines.push("", md(t.more(health.deductions.length - shown.length)));
  }
  if (report.notices.length) {
    lines.push("", `### ${md(t.warningsTitle)}`, "", ...report.notices.map((n) => `- ${md(t.notice(n))}`));
  }
  if (options.list) {
    for (const l of packageLists(inventory, t)) lines.push(...details(l.title, mdTable(l.headers, l.rows, [0])));
  }
  return lines.join("\n") + "\n";
}

// src/sbom.ts
import { randomUUID } from "node:crypto";
function splitName(name) {
  const slash = name.startsWith("@") ? name.indexOf("/") : -1;
  return slash > 0 ? { group: name.slice(0, slash), name: name.slice(slash + 1) } : { name };
}
function npmPurl(name, version) {
  const { group, name: base } = splitName(name);
  const path = (group ? `${encodeURIComponent(group)}/` : "") + encodeURIComponent(base);
  return `pkg:npm/${path}${version ? "@" + encodeURIComponent(version) : ""}`;
}
var SRI_ALGORITHMS = { sha512: "SHA-512", sha384: "SHA-384", sha256: "SHA-256", sha1: "SHA-1" };
function sriToHashes(integrity) {
  if (!integrity) return [];
  const hashes = [];
  for (const part of integrity.trim().split(/\s+/)) {
    const dash = part.indexOf("-");
    const alg = SRI_ALGORITHMS[part.slice(0, dash)];
    if (dash < 0 || !alg) continue;
    const content = Buffer.from(part.slice(dash + 1).split("?")[0], "base64").toString("hex");
    if (content && !hashes.some((h) => h.alg === alg)) hashes.push({ alg, content });
  }
  return hashes;
}
function looksLikeSpdxExpression(text) {
  const tokens = text.replace(/[()]/g, " ").trim().split(/\s+/);
  return tokens.every(
    (token, i) => i % 2 === 1 ? /^(AND|OR|WITH)$/.test(token) : /^[A-Za-z0-9.\-]+\+?$/.test(token) && !/^(AND|OR|WITH|UNLICENSED)$/.test(token)
  ) && tokens.length % 2 === 1;
}
function licenses(license) {
  const text = license?.trim();
  if (!text) return void 0;
  return looksLikeSpdxExpression(text) ? [{ expression: text }] : [{ license: { name: text } }];
}
var SCOPES = {
  prod: "required",
  optional: "optional",
  devOptional: "optional",
  dev: "excluded"
};
var SCOPE_RANK = { prod: 0, optional: 1, devOptional: 2, dev: 3 };
function externalReference(p) {
  if (!p.resolved || p.source === "file") return void 0;
  return [{ type: p.source === "git" ? "vcs" : "distribution", url: p.resolved }];
}
function buildSbom(inventory, options) {
  const packages = inventory.packages.filter((p) => !(options.omitDev && p.scope === "dev"));
  const refOf = (p) => (
    // Without a lock file the version is unknown, so the purl names the package only.
    p.source === "registry" ? npmPurl(p.name, p.version) : `${p.name}@${p.version || p.spec || ""}`
  );
  const byRef = /* @__PURE__ */ new Map();
  const refByPath = /* @__PURE__ */ new Map();
  for (const p of packages) {
    const ref = refOf(p);
    byRef.set(ref, [...byRef.get(ref) ?? [], p]);
    refByPath.set(p.path, ref);
  }
  const components = [];
  const dependencies = [];
  for (const [ref, copies] of byRef) {
    const first = [...copies].sort((a, b) => SCOPE_RANK[a.scope] - SCOPE_RANK[b.scope])[0];
    const hashes = sriToHashes(copies.find((c) => c.integrity)?.integrity);
    const license = licenses(copies.find((c) => c.license)?.license);
    const external = externalReference(first);
    const properties = [
      ...copies.map((c) => ({ name: "cdx:npm:package:path", value: c.path })),
      ...first.scope === "dev" ? [{ name: "cdx:npm:package:development", value: "true" }] : [],
      ...copies.some((c) => c.bundled) ? [{ name: "cdx:npm:package:bundled", value: "true" }] : []
    ];
    components.push({
      type: "library",
      "bom-ref": ref,
      ...splitName(first.name),
      ...first.version ? { version: first.version } : {},
      scope: SCOPES[first.scope],
      ...hashes.length ? { hashes } : {},
      ...license ? { licenses: license } : {},
      ...first.source === "registry" ? { purl: ref } : {},
      ...external ? { externalReferences: external } : {},
      properties
    });
    const targets = /* @__PURE__ */ new Set();
    for (const c of copies) for (const path of c.dependsOn) {
      const target = refByPath.get(path);
      if (target && target !== ref) targets.add(target);
    }
    dependencies.push({ ref, dependsOn: [...targets].sort() });
  }
  const project = inventory.project;
  let rootRef = project.name ? npmPurl(project.name, project.version) : "root";
  while (byRef.has(rootRef)) rootRef += "#root";
  const root = {
    type: "application",
    "bom-ref": rootRef,
    ...splitName(project.name ?? "root"),
    ...project.version ? { version: project.version } : {},
    ...project.name ? { purl: npmPurl(project.name, project.version) } : {}
  };
  const direct = [...new Set(packages.filter((p) => p.direct).map(refOf))].sort();
  const order = (a, b) => a["bom-ref"].localeCompare(b["bom-ref"]);
  return {
    $schema: `http://cyclonedx.org/schema/bom-${options.specVersion}.schema.json`,
    bomFormat: "CycloneDX",
    specVersion: options.specVersion,
    serialNumber: `urn:uuid:${options.serialNumber ?? randomUUID()}`,
    version: 1,
    metadata: {
      timestamp: options.now.toISOString(),
      tools: { components: [{ type: "application", name: options.tool.name, version: options.tool.version }] },
      component: root
    },
    components: components.sort(order),
    dependencies: [
      { ref: rootRef, dependsOn: direct },
      ...dependencies.sort((a, b) => a.ref.localeCompare(b.ref))
    ]
  };
}

// src/ignore.ts
function isExpired(rule, now) {
  return rule.until !== void 0 && now.toISOString().slice(0, 10) > rule.until;
}
function packageMatches(rule, name, version) {
  return rule.package === name && (rule.version === void 0 || rule.version === version);
}
function applyIgnores(vulnerabilities, registry, rules, now) {
  const notices = [];
  const active = [];
  for (const rule of rules) {
    if (isExpired(rule, now)) notices.push({ code: "ignore-expired", rule: rule.label, until: rule.until });
    else active.push(rule);
  }
  if (!active.length) return { vulnerabilities, registry, ignored: 0, notices };
  const used = /* @__PURE__ */ new Set();
  let ignored = 0;
  const covers = (predicate) => {
    const rule = active.find(predicate);
    if (!rule) return false;
    used.add(rule);
    ignored++;
    return true;
  };
  const vulnerable = [];
  for (const p of vulnerabilities.packages) {
    const kept = p.vulnerabilities.filter(
      (v) => !covers(
        (r) => r.id !== void 0 && (r.id === v.id || v.aliases.includes(r.id)) || r.signal === void 0 && packageMatches(r, p.name, p.version)
      )
    );
    if (kept.length) vulnerable.push({ ...p, vulnerabilities: kept });
  }
  const suspicious = [];
  for (const p of registry.packages) {
    const kept = p.signals.filter(
      (s) => !covers((r) => packageMatches(r, p.name, p.version) && (r.signal === void 0 || r.signal === s.kind))
    );
    if (kept.length) suspicious.push({ ...p, signals: kept });
  }
  for (const rule of active) if (!used.has(rule)) notices.push({ code: "ignore-unused", rule: rule.label });
  return {
    vulnerabilities: { ...vulnerabilities, packages: vulnerable },
    registry: { ...registry, packages: suspicious },
    ignored,
    notices
  };
}

// src/registry.ts
function packageUrlPath(name) {
  return encodeURIComponent(name).replace(/^%40/, "@");
}
function createRegistryClient(fetchFn = fetch, options = {}) {
  const baseUrl = options.baseUrl ?? "https://registry.npmjs.org";
  const timeoutMs = options.timeoutMs ?? 2e4;
  const maxBytes = options.maxBytes ?? 2 * 1024 * 1024;
  const attempts = options.attempts ?? 2;
  const retryDelayMs = options.retryDelayMs ?? 1e3;
  const headers = { accept: "application/json", "user-agent": options.userAgent ?? "tedarik-radari" };
  async function get(url) {
    let reason = "";
    for (let attempt = 1; attempt <= attempts; attempt++) {
      if (attempt > 1 && retryDelayMs > 0) await new Promise((r) => setTimeout(r, retryDelayMs));
      let response;
      try {
        response = await fetchFn(url, { headers, signal: AbortSignal.timeout(timeoutMs) });
      } catch (error) {
        reason = error instanceof Error ? error.message : String(error);
        continue;
      }
      if (response.status === 404) {
        await response.body?.cancel();
        return { kind: "not-found" };
      }
      if (!response.ok || !response.body) {
        await response.body?.cancel();
        reason = `HTTP ${response.status}`;
        if (response.status === 429 || response.status >= 500) continue;
        break;
      }
      const declared = Number(response.headers.get("content-length"));
      if (declared > maxBytes) {
        await response.body.cancel();
        return { kind: "too-large" };
      }
      const chunks = [];
      let size = 0;
      try {
        for await (const chunk of response.body) {
          size += chunk.byteLength;
          if (size > maxBytes) {
            await response.body.cancel().catch(() => {
            });
            return { kind: "too-large" };
          }
          chunks.push(chunk);
        }
        const doc = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        if (!isRecord(doc)) return { kind: "unreachable", reason: "the registry did not answer with a JSON object" };
        return { kind: "found", doc };
      } catch (error) {
        reason = error instanceof Error ? error.message : String(error);
      }
    }
    return { kind: "unreachable", reason };
  }
  return {
    packument: (name) => get(`${baseUrl}/${packageUrlPath(name)}`),
    version: (name, version) => get(`${baseUrl}/${packageUrlPath(name)}/${encodeURIComponent(version)}`)
  };
}

// src/score.ts
var SEVERITY_FAIL = {
  high: ["critical", "high"],
  medium: ["critical", "high", "moderate", "unknown"],
  low: ["critical", "high", "moderate", "unknown", "low"]
};
var SIGNAL_FAIL = {
  high: ["high"],
  medium: ["high", "medium"],
  low: ["high", "medium"]
};
function computeHealth(vulnerabilities, registry, config) {
  const w = config.weights;
  const entries = /* @__PURE__ */ new Map();
  const consider = (p, points2, cause) => {
    const key = `${p.name}@${p.version ?? p.spec ?? ""}`;
    const current = entries.get(key);
    if (current && current.points >= points2) return;
    entries.set(key, {
      name: p.name,
      ...p.version ? { version: p.version } : {},
      devOnly: p.devOnly,
      platformSpecific: p.platformSpecific,
      via: p.via,
      points: points2,
      cause
    });
  };
  let malware = false;
  for (const p of vulnerabilities.packages) {
    for (const v of p.vulnerabilities) {
      if (v.malicious) malware = true;
      consider(p, v.malicious ? 100 : w.vulnerabilities[v.severity], v.malicious ? { kind: "malware" } : { kind: "vulnerability", severity: v.severity });
    }
  }
  for (const p of registry.packages) {
    for (const s of p.signals) consider(p, w.signals[s.level], { kind: "signal", signal: s.kind, level: s.level });
  }
  const deductions = [];
  const siblings = /* @__PURE__ */ new Map();
  for (const e of entries.values()) {
    const points2 = e.devOnly ? e.points * w.devOnlyFactor : e.points;
    if (points2 <= 0) continue;
    if (e.platformSpecific) {
      const key = `${e.version}|${e.via.join(",")}|${JSON.stringify(e.cause)}`;
      const first = siblings.get(key);
      if (first) {
        first.members.push(e.name);
        continue;
      }
    }
    const d = {
      name: e.name,
      ...e.version ? { version: e.version } : {},
      points: points2,
      cause: e.cause,
      devOnly: e.devOnly,
      members: [e.name]
    };
    if (e.platformSpecific) siblings.set(`${e.version}|${e.via.join(",")}|${JSON.stringify(e.cause)}`, d);
    deductions.push(d);
  }
  deductions.sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));
  const total = deductions.reduce((sum, d) => sum + d.points, 0);
  const score = malware ? 0 : Math.max(0, Math.round(100 - total));
  const level = malware || score < config.levels.fair ? "poor" : score < config.levels.good ? "fair" : "good";
  return {
    score,
    level,
    malware,
    complete: vulnerabilities.status === "ok" && registry.status === "ok",
    deductions
  };
}
function failsAt(vulnerabilities, registry, failOn) {
  const vulns = vulnerabilities.packages.flatMap((p) => p.vulnerabilities);
  if (vulns.some((v) => v.malicious)) return true;
  if (failOn === "none") return false;
  const severities = SEVERITY_FAIL[failOn];
  const levels = SIGNAL_FAIL[failOn];
  return vulns.some((v) => severities.includes(v.severity)) || registry.packages.some((p) => p.signals.some((s) => levels.includes(s.level)));
}

// src/scan.ts
async function runScan(dir, options) {
  const config = await loadConfig(dir);
  const inventory = await loadInventory(dir);
  const clientOptions = {
    userAgent: options.userAgent,
    ...options.retryDelayMs !== void 0 ? { retryDelayMs: options.retryDelayMs } : {}
  };
  const [found, foundRegistry] = await Promise.all([
    scanVulnerabilities(inventory, createOsvClient(options.fetch, clientOptions)),
    scanRegistry(inventory, createRegistryClient(options.fetch, clientOptions), options.now)
  ]);
  const { vulnerabilities, registry, ignored, notices } = applyIgnores(found, foundRegistry, config.ignore, options.now);
  return {
    config,
    report: {
      inventory,
      vulnerabilities,
      registry,
      health: computeHealth(vulnerabilities, registry, config),
      ignored,
      notices: [...inventory.warnings, ...vulnerabilities.warnings, ...registry.warnings, ...notices],
      ...config.file ? { configFile: config.file } : {}
    }
  };
}

// src/cli.ts
var TOOL = { name: "tedarik-radari", version: "0.1.0" };
var USER_AGENT = `${TOOL.name}/${TOOL.version}`;
function isProjectError(error) {
  return error instanceof ConfigError || error instanceof InventoryError || error instanceof LockfileError || error instanceof SyntaxError;
}

// src/github.ts
var GitHubError = class extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
  status;
};
var toIssue = (raw) => ({
  number: raw.number,
  state: raw.state,
  title: raw.title,
  body: raw.body ?? "",
  url: raw.html_url
});
function createGitHubClient(fetch2, options) {
  const base = `${(options.apiUrl ?? "https://api.github.com").replace(/\/$/, "")}/repos/${options.repository}`;
  async function call(method, path, body, okStatuses = []) {
    const response = await fetch2(base + path, {
      method,
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${options.token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": options.userAgent,
        ...body ? { "Content-Type": "application/json" } : {}
      },
      ...body ? { body: JSON.stringify(body) } : {}
    });
    if (okStatuses.includes(response.status)) return void 0;
    if (!response.ok) {
      let detail = "";
      try {
        detail = (await response.json()).message ?? "";
      } catch {
      }
      throw new GitHubError(`GitHub ${method} ${path.split("?")[0]} answered ${response.status}${detail ? `: ${detail}` : ""}`, response.status);
    }
    return await response.json();
  }
  return {
    async ensureLabel(name, color, description) {
      await call("POST", "/labels", { name, color, description }, [422]);
    },
    async issuesWithLabel(label) {
      const raw = await call(
        "GET",
        `/issues?labels=${encodeURIComponent(label)}&state=all&sort=created&direction=desc&per_page=100`
      );
      return (raw ?? []).filter((i) => !i.pull_request).map(toIssue);
    },
    async createIssue(fields) {
      return toIssue(await call("POST", "/issues", fields));
    },
    async updateIssue(number, fields) {
      return toIssue(await call("PATCH", `/issues/${number}`, fields));
    },
    async comment(number, body) {
      await call("POST", `/issues/${number}/comments`, { body });
    }
  };
}

// src/monitor.ts
import { createHash } from "node:crypto";
var ISSUE_LABEL = "tedarik-radari";
var MAX_BODY = 65536;
var MAX_LISTED2 = 20;
var LEVEL_RANK = { good: 0, fair: 1, poor: 2 };
function findingsOf(report, t) {
  const findings = [];
  for (const p of report.vulnerabilities.packages) {
    const pkg = `${p.name}@${p.version}`;
    for (const v of p.vulnerabilities) {
      findings.push(
        v.malicious ? { key: `malware:${pkg}:${v.id}`, text: t.findingMalware(pkg, v.id) } : { key: `vuln:${pkg}:${v.id}`, text: t.findingVulnerability(pkg, v.id, t.severity[v.severity]) }
      );
    }
  }
  for (const p of report.registry.packages) {
    const pkg = `${p.name}@${p.version ?? p.spec ?? "?"}`;
    for (const s of p.signals) {
      if (s.level === "info") continue;
      findings.push({ key: `signal:${pkg}:${s.kind}`, text: t.findingSignal(pkg, t.signalKind[s.kind], t.level[s.level]) });
    }
  }
  return findings;
}
var fingerprint = (key) => createHash("sha256").update(key).digest("hex").slice(0, 12);
var STATE = /<!-- tedarik-radari-state v1 level=(good|fair|poor) findings=([0-9a-f,]*) -->/;
function readState(body) {
  const match = STATE.exec(body);
  if (!match) return void 0;
  return { level: match[1], findings: new Set(match[2] ? match[2].split(",") : []) };
}
function writeState(state) {
  return `<!-- tedarik-radari-state v1 level=${state.level} findings=${[...state.findings].sort().join(",")} -->`;
}
function issueBody(report, state, t, lang) {
  const marker = `

${writeState(state)}
`;
  let text = renderMarkdown(report, { lang });
  if (text.length + marker.length > MAX_BODY) text = renderMarkdown(report, { lang, allAdvisories: false });
  if (text.length + marker.length > MAX_BODY) {
    const note = `

> ${t.reportTruncated}`;
    text = text.slice(0, MAX_BODY - marker.length - note.length - 1) + "\u2026" + note;
  }
  return text + marker;
}
function commentText(lines, t, runUrl) {
  return [...lines, ...runUrl ? ["", t.seeRun(runUrl)] : []].join("\n");
}
function planIssue(input) {
  const { report, issue, t, lang } = input;
  const findings = findingsOf(report, t);
  const current = new Map(findings.map((f) => [fingerprint(f.key), f]));
  const previous = issue ? readState(issue.body) : void 0;
  const complete = report.health.complete;
  const kept = complete ? new Set(current.keys()) : /* @__PURE__ */ new Set([...previous?.findings ?? [], ...current.keys()]);
  const state = { level: report.health.level, findings: kept };
  const fresh = [...current].filter(([id]) => !previous?.findings.has(id)).map(([, f]) => f);
  const project = report.inventory.project.name ?? t.unnamedProject;
  const title = t.issueTitle(project, report.health.score, t.healthLevel[report.health.level]);
  const body = issueBody(report, state, t, lang);
  if (!issue) {
    return { plan: findings.length ? { kind: "create", title, body } : { kind: "none" }, newFindings: findings };
  }
  if (!findings.length && complete) {
    if (issue.state === "closed") return { plan: { kind: "none" }, newFindings: [] };
    return {
      plan: { kind: "update", number: issue.number, title, body, state: "closed", comment: commentText([t.allClear], t, input.runUrl) },
      newFindings: []
    };
  }
  if (issue.state === "closed" && !fresh.length) return { plan: { kind: "none" }, newFindings: [] };
  const lines = [];
  if (fresh.length) {
    lines.push(`**${t.newFindings(fresh.length)}**`, "");
    for (const f of fresh.slice(0, MAX_LISTED2)) lines.push(`- ${f.text.replace(/@/g, "&#64;")}`);
    if (fresh.length > MAX_LISTED2) lines.push(`- ${t.more(fresh.length - MAX_LISTED2)}`);
  }
  if (previous && LEVEL_RANK[report.health.level] > LEVEL_RANK[previous.level]) {
    if (lines.length) lines.push("");
    lines.push(t.levelDropped(t.healthLevel[previous.level], t.healthLevel[report.health.level]));
  }
  if (lines.length && !complete) lines.push("", t.incompleteRun);
  return {
    plan: {
      kind: "update",
      number: issue.number,
      title,
      body,
      ...issue.state === "closed" ? { state: "open" } : {},
      ...lines.length ? { comment: commentText(lines, t, input.runUrl) } : {}
    },
    newFindings: fresh
  };
}
function pickIssue(issues) {
  const ours = issues.filter((i) => readState(i.body));
  return ours.find((i) => i.state === "open") ?? ours[0];
}

// src/action.ts
var InputError = class extends Error {
};
var escape = (text) => text.replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A");
function reader(env) {
  const text = (name, fallback) => env[`INPUT_${name.toUpperCase()}`]?.trim() || fallback;
  const choice = (name, allowed, fallback) => {
    const value = text(name, fallback);
    if (!allowed.includes(value)) throw new InputError(`input "${name}" must be one of: ${allowed.join(", ")} (got "${value}")`);
    return value;
  };
  const flag = (name, fallback) => choice(name, ["true", "false"], fallback ? "true" : "false") === "true";
  return { text, choice, flag };
}
async function runAction(io) {
  const { env } = io;
  const error = (message) => io.log(`::error title=Tedarik Radar\u0131::${escape(message)}
`);
  const warning = (message) => io.log(`::warning title=Tedarik Radar\u0131::${escape(message)}
`);
  const outputs = {};
  let lang;
  let failOn;
  let wantSbom;
  let manageIssue;
  const input = reader(env);
  try {
    lang = input.choice("lang", LANGS, "en");
    failOn = env["INPUT_FAIL-ON"]?.trim() ? input.choice("fail-on", FAIL_ON, "none") : void 0;
    wantSbom = input.flag("sbom", false);
    manageIssue = input.flag("issue", true);
  } catch (e) {
    if (!(e instanceof InputError)) throw e;
    error(e.message);
    return 1;
  }
  const t = strings(lang);
  const workspace = env["GITHUB_WORKSPACE"] || io.cwd;
  const dir = resolve(workspace, input.text("path", "."));
  let scanned;
  try {
    scanned = await runScan(dir, {
      fetch: io.fetch,
      now: io.now,
      userAgent: USER_AGENT,
      ...io.retryDelayMs !== void 0 ? { retryDelayMs: io.retryDelayMs } : {}
    });
  } catch (e) {
    if (!isProjectError(e)) throw e;
    error(e.message);
    return 1;
  }
  const { report, config } = scanned;
  const { vulnerabilities, registry, health } = report;
  io.log(renderText(report, { lang }));
  if (env["GITHUB_STEP_SUMMARY"]) await appendFile(env["GITHUB_STEP_SUMMARY"], renderMarkdown(report, { lang }) + "\n");
  for (const check of [vulnerabilities, registry]) if (check.reason && check.status === "failed") warning(t.notice(check.reason));
  outputs["score"] = String(health.score);
  outputs["level"] = health.level;
  if (wantSbom) {
    const file = input.text("sbom-file", "tedarik-radari.cdx.json");
    const bom = buildSbom(report.inventory, { specVersion: "1.6", omitDev: false, tool: TOOL, now: io.now });
    await writeFile(resolve(workspace, file), JSON.stringify(bom, null, 2) + "\n");
    outputs["sbom-file"] = file;
  }
  let status = 0;
  if (manageIssue) {
    const token = input.text("token", "");
    const repository = env["GITHUB_REPOSITORY"];
    if (!token || !repository) {
      error('the "issue" input needs a token and GITHUB_REPOSITORY; pass token: ${{ github.token }} or set issue: false');
      status = 1;
    } else {
      try {
        const github = createGitHubClient(io.fetch, {
          token,
          repository,
          userAgent: USER_AGENT,
          ...env["GITHUB_API_URL"] ? { apiUrl: env["GITHUB_API_URL"] } : {}
        });
        const server = env["GITHUB_SERVER_URL"] ?? "https://github.com";
        const runUrl = env["GITHUB_RUN_ID"] ? `${server}/${repository}/actions/runs/${env["GITHUB_RUN_ID"]}` : void 0;
        await github.ensureLabel(ISSUE_LABEL, "b60205", "Findings of Tedarik Radar\u0131 (npm supply chain)");
        const issue = pickIssue(await github.issuesWithLabel(ISSUE_LABEL));
        const { plan, newFindings } = planIssue({ report, t, lang, ...issue ? { issue } : {}, ...runUrl ? { runUrl } : {} });
        outputs["new-findings"] = String(newFindings.length);
        if (plan.kind === "create") {
          const created = await github.createIssue({ title: plan.title, body: plan.body, labels: [ISSUE_LABEL] });
          outputs["issue"] = String(created.number);
          io.log(`Opened issue #${created.number}: ${created.url}
`);
        } else if (plan.kind === "update") {
          if (plan.comment && plan.state === "closed") await github.comment(plan.number, plan.comment);
          await github.updateIssue(plan.number, { title: plan.title, body: plan.body, ...plan.state ? { state: plan.state } : {} });
          if (plan.comment && plan.state !== "closed") await github.comment(plan.number, plan.comment);
          outputs["issue"] = String(plan.number);
          const what = plan.state === "closed" ? "Closed" : plan.state === "open" ? "Reopened" : "Updated";
          io.log(`${what} issue #${plan.number}${plan.comment ? " and commented" : ""}
`);
        } else if (issue) {
          outputs["issue"] = String(issue.number);
        }
      } catch (e) {
        if (!(e instanceof GitHubError)) throw e;
        const hint = e.status === 403 || e.status === 404 ? ' (does the workflow grant "permissions: issues: write"?)' : "";
        error(`${e.message}${hint}`);
        status = 1;
      }
    }
  }
  if (env["GITHUB_OUTPUT"]) {
    await appendFile(env["GITHUB_OUTPUT"], Object.entries(outputs).map(([k, v]) => `${k}=${v}
`).join(""));
  }
  if (failsAt(vulnerabilities, registry, failOn ?? config.failOn ?? "none")) {
    error(health.malware ? t.malwareFound : `findings at or above --fail-on ${failOn ?? config.failOn}`);
    return 1;
  }
  return status;
}

// src/action-entry.ts
process.exitCode = await runAction({
  env: process.env,
  fetch,
  now: /* @__PURE__ */ new Date(),
  log: (text) => process.stdout.write(text),
  cwd: process.cwd()
});
