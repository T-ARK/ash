function sp(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var Vl = { exports: {} }, ue = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Yc;
function op() {
  if (Yc) return ue;
  Yc = 1;
  var c = Symbol.for("react.element"), v = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), $ = Symbol.for("react.strict_mode"), p = Symbol.for("react.profiler"), f = Symbol.for("react.provider"), d = Symbol.for("react.context"), g = Symbol.for("react.forward_ref"), h = Symbol.for("react.suspense"), k = Symbol.for("react.memo"), m = Symbol.for("react.lazy"), _ = Symbol.iterator;
  function w(S) {
    return S === null || typeof S != "object" ? null : (S = _ && S[_] || S["@@iterator"], typeof S == "function" ? S : null);
  }
  var L = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, H = Object.assign, Q = {};
  function te(S, M, ne) {
    this.props = S, this.context = M, this.refs = Q, this.updater = ne || L;
  }
  te.prototype.isReactComponent = {}, te.prototype.setState = function(S, M) {
    if (typeof S != "object" && typeof S != "function" && S != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, S, M, "setState");
  }, te.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function De() {
  }
  De.prototype = te.prototype;
  function Oe(S, M, ne) {
    this.props = S, this.context = M, this.refs = Q, this.updater = ne || L;
  }
  var B = Oe.prototype = new De();
  B.constructor = Oe, H(B, te.prototype), B.isPureReactComponent = !0;
  var se = Array.isArray, oe = Object.prototype.hasOwnProperty, C = { current: null }, z = { key: !0, ref: !0, __self: !0, __source: !0 };
  function de(S, M, ne) {
    var le, me = {}, fe = null, ae = null;
    if (M != null) for (le in M.ref !== void 0 && (ae = M.ref), M.key !== void 0 && (fe = "" + M.key), M) oe.call(M, le) && !z.hasOwnProperty(le) && (me[le] = M[le]);
    var ye = arguments.length - 2;
    if (ye === 1) me.children = ne;
    else if (1 < ye) {
      for (var Ee = Array(ye), dt = 0; dt < ye; dt++) Ee[dt] = arguments[dt + 2];
      me.children = Ee;
    }
    if (S && S.defaultProps) for (le in ye = S.defaultProps, ye) me[le] === void 0 && (me[le] = ye[le]);
    return { $$typeof: c, type: S, key: fe, ref: ae, props: me, _owner: C.current };
  }
  function Ce(S, M) {
    return { $$typeof: c, type: S.type, key: M, ref: S.ref, props: S.props, _owner: S._owner };
  }
  function We(S) {
    return typeof S == "object" && S !== null && S.$$typeof === c;
  }
  function ct(S) {
    var M = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function(ne) {
      return M[ne];
    });
  }
  var pe = /\/+/g;
  function re(S, M) {
    return typeof S == "object" && S !== null && S.key != null ? ct("" + S.key) : M.toString(36);
  }
  function ce(S, M, ne, le, me) {
    var fe = typeof S;
    (fe === "undefined" || fe === "boolean") && (S = null);
    var ae = !1;
    if (S === null) ae = !0;
    else switch (fe) {
      case "string":
      case "number":
        ae = !0;
        break;
      case "object":
        switch (S.$$typeof) {
          case c:
          case v:
            ae = !0;
        }
    }
    if (ae) return ae = S, me = me(ae), S = le === "" ? "." + re(ae, 0) : le, se(me) ? (ne = "", S != null && (ne = S.replace(pe, "$&/") + "/"), ce(me, M, ne, "", function(dt) {
      return dt;
    })) : me != null && (We(me) && (me = Ce(me, ne + (!me.key || ae && ae.key === me.key ? "" : ("" + me.key).replace(pe, "$&/") + "/") + S)), M.push(me)), 1;
    if (ae = 0, le = le === "" ? "." : le + ":", se(S)) for (var ye = 0; ye < S.length; ye++) {
      fe = S[ye];
      var Ee = le + re(fe, ye);
      ae += ce(fe, M, ne, Ee, me);
    }
    else if (Ee = w(S), typeof Ee == "function") for (S = Ee.call(S), ye = 0; !(fe = S.next()).done; ) fe = fe.value, Ee = le + re(fe, ye++), ae += ce(fe, M, ne, Ee, me);
    else if (fe === "object") throw M = String(S), Error("Objects are not valid as a React child (found: " + (M === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : M) + "). If you meant to render a collection of children, use an array instead.");
    return ae;
  }
  function we(S, M, ne) {
    if (S == null) return S;
    var le = [], me = 0;
    return ce(S, le, "", "", function(fe) {
      return M.call(ne, fe, me++);
    }), le;
  }
  function ke(S) {
    if (S._status === -1) {
      var M = S._result;
      M = M(), M.then(function(ne) {
        (S._status === 0 || S._status === -1) && (S._status = 1, S._result = ne);
      }, function(ne) {
        (S._status === 0 || S._status === -1) && (S._status = 2, S._result = ne);
      }), S._status === -1 && (S._status = 0, S._result = M);
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var X = { current: null }, D = { transition: null }, Y = { ReactCurrentDispatcher: X, ReactCurrentBatchConfig: D, ReactCurrentOwner: C };
  function F() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return ue.Children = { map: we, forEach: function(S, M, ne) {
    we(S, function() {
      M.apply(this, arguments);
    }, ne);
  }, count: function(S) {
    var M = 0;
    return we(S, function() {
      M++;
    }), M;
  }, toArray: function(S) {
    return we(S, function(M) {
      return M;
    }) || [];
  }, only: function(S) {
    if (!We(S)) throw Error("React.Children.only expected to receive a single React element child.");
    return S;
  } }, ue.Component = te, ue.Fragment = s, ue.Profiler = p, ue.PureComponent = Oe, ue.StrictMode = $, ue.Suspense = h, ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Y, ue.act = F, ue.cloneElement = function(S, M, ne) {
    if (S == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + S + ".");
    var le = H({}, S.props), me = S.key, fe = S.ref, ae = S._owner;
    if (M != null) {
      if (M.ref !== void 0 && (fe = M.ref, ae = C.current), M.key !== void 0 && (me = "" + M.key), S.type && S.type.defaultProps) var ye = S.type.defaultProps;
      for (Ee in M) oe.call(M, Ee) && !z.hasOwnProperty(Ee) && (le[Ee] = M[Ee] === void 0 && ye !== void 0 ? ye[Ee] : M[Ee]);
    }
    var Ee = arguments.length - 2;
    if (Ee === 1) le.children = ne;
    else if (1 < Ee) {
      ye = Array(Ee);
      for (var dt = 0; dt < Ee; dt++) ye[dt] = arguments[dt + 2];
      le.children = ye;
    }
    return { $$typeof: c, type: S.type, key: me, ref: fe, props: le, _owner: ae };
  }, ue.createContext = function(S) {
    return S = { $$typeof: d, _currentValue: S, _currentValue2: S, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, S.Provider = { $$typeof: f, _context: S }, S.Consumer = S;
  }, ue.createElement = de, ue.createFactory = function(S) {
    var M = de.bind(null, S);
    return M.type = S, M;
  }, ue.createRef = function() {
    return { current: null };
  }, ue.forwardRef = function(S) {
    return { $$typeof: g, render: S };
  }, ue.isValidElement = We, ue.lazy = function(S) {
    return { $$typeof: m, _payload: { _status: -1, _result: S }, _init: ke };
  }, ue.memo = function(S, M) {
    return { $$typeof: k, type: S, compare: M === void 0 ? null : M };
  }, ue.startTransition = function(S) {
    var M = D.transition;
    D.transition = {};
    try {
      S();
    } finally {
      D.transition = M;
    }
  }, ue.unstable_act = F, ue.useCallback = function(S, M) {
    return X.current.useCallback(S, M);
  }, ue.useContext = function(S) {
    return X.current.useContext(S);
  }, ue.useDebugValue = function() {
  }, ue.useDeferredValue = function(S) {
    return X.current.useDeferredValue(S);
  }, ue.useEffect = function(S, M) {
    return X.current.useEffect(S, M);
  }, ue.useId = function() {
    return X.current.useId();
  }, ue.useImperativeHandle = function(S, M, ne) {
    return X.current.useImperativeHandle(S, M, ne);
  }, ue.useInsertionEffect = function(S, M) {
    return X.current.useInsertionEffect(S, M);
  }, ue.useLayoutEffect = function(S, M) {
    return X.current.useLayoutEffect(S, M);
  }, ue.useMemo = function(S, M) {
    return X.current.useMemo(S, M);
  }, ue.useReducer = function(S, M, ne) {
    return X.current.useReducer(S, M, ne);
  }, ue.useRef = function(S) {
    return X.current.useRef(S);
  }, ue.useState = function(S) {
    return X.current.useState(S);
  }, ue.useSyncExternalStore = function(S, M, ne) {
    return X.current.useSyncExternalStore(S, M, ne);
  }, ue.useTransition = function() {
    return X.current.useTransition();
  }, ue.version = "18.3.1", ue;
}
var Xc;
function sd() {
  return Xc || (Xc = 1, Vl.exports = op()), Vl.exports;
}
var Me = sd();
const E = /* @__PURE__ */ sp(Me);
var Qa = {}, Wl = { exports: {} }, st = {}, Ql = { exports: {} }, Kl = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Zc;
function cp() {
  return Zc || (Zc = 1, (function(c) {
    function v(D, Y) {
      var F = D.length;
      D.push(Y);
      e: for (; 0 < F; ) {
        var S = F - 1 >>> 1, M = D[S];
        if (0 < p(M, Y)) D[S] = Y, D[F] = M, F = S;
        else break e;
      }
    }
    function s(D) {
      return D.length === 0 ? null : D[0];
    }
    function $(D) {
      if (D.length === 0) return null;
      var Y = D[0], F = D.pop();
      if (F !== Y) {
        D[0] = F;
        e: for (var S = 0, M = D.length, ne = M >>> 1; S < ne; ) {
          var le = 2 * (S + 1) - 1, me = D[le], fe = le + 1, ae = D[fe];
          if (0 > p(me, F)) fe < M && 0 > p(ae, me) ? (D[S] = ae, D[fe] = F, S = fe) : (D[S] = me, D[le] = F, S = le);
          else if (fe < M && 0 > p(ae, F)) D[S] = ae, D[fe] = F, S = fe;
          else break e;
        }
      }
      return Y;
    }
    function p(D, Y) {
      var F = D.sortIndex - Y.sortIndex;
      return F !== 0 ? F : D.id - Y.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      c.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, g = d.now();
      c.unstable_now = function() {
        return d.now() - g;
      };
    }
    var h = [], k = [], m = 1, _ = null, w = 3, L = !1, H = !1, Q = !1, te = typeof setTimeout == "function" ? setTimeout : null, De = typeof clearTimeout == "function" ? clearTimeout : null, Oe = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function B(D) {
      for (var Y = s(k); Y !== null; ) {
        if (Y.callback === null) $(k);
        else if (Y.startTime <= D) $(k), Y.sortIndex = Y.expirationTime, v(h, Y);
        else break;
        Y = s(k);
      }
    }
    function se(D) {
      if (Q = !1, B(D), !H) if (s(h) !== null) H = !0, ke(oe);
      else {
        var Y = s(k);
        Y !== null && X(se, Y.startTime - D);
      }
    }
    function oe(D, Y) {
      H = !1, Q && (Q = !1, De(de), de = -1), L = !0;
      var F = w;
      try {
        for (B(Y), _ = s(h); _ !== null && (!(_.expirationTime > Y) || D && !ct()); ) {
          var S = _.callback;
          if (typeof S == "function") {
            _.callback = null, w = _.priorityLevel;
            var M = S(_.expirationTime <= Y);
            Y = c.unstable_now(), typeof M == "function" ? _.callback = M : _ === s(h) && $(h), B(Y);
          } else $(h);
          _ = s(h);
        }
        if (_ !== null) var ne = !0;
        else {
          var le = s(k);
          le !== null && X(se, le.startTime - Y), ne = !1;
        }
        return ne;
      } finally {
        _ = null, w = F, L = !1;
      }
    }
    var C = !1, z = null, de = -1, Ce = 5, We = -1;
    function ct() {
      return !(c.unstable_now() - We < Ce);
    }
    function pe() {
      if (z !== null) {
        var D = c.unstable_now();
        We = D;
        var Y = !0;
        try {
          Y = z(!0, D);
        } finally {
          Y ? re() : (C = !1, z = null);
        }
      } else C = !1;
    }
    var re;
    if (typeof Oe == "function") re = function() {
      Oe(pe);
    };
    else if (typeof MessageChannel < "u") {
      var ce = new MessageChannel(), we = ce.port2;
      ce.port1.onmessage = pe, re = function() {
        we.postMessage(null);
      };
    } else re = function() {
      te(pe, 0);
    };
    function ke(D) {
      z = D, C || (C = !0, re());
    }
    function X(D, Y) {
      de = te(function() {
        D(c.unstable_now());
      }, Y);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(D) {
      D.callback = null;
    }, c.unstable_continueExecution = function() {
      H || L || (H = !0, ke(oe));
    }, c.unstable_forceFrameRate = function(D) {
      0 > D || 125 < D ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Ce = 0 < D ? Math.floor(1e3 / D) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return w;
    }, c.unstable_getFirstCallbackNode = function() {
      return s(h);
    }, c.unstable_next = function(D) {
      switch (w) {
        case 1:
        case 2:
        case 3:
          var Y = 3;
          break;
        default:
          Y = w;
      }
      var F = w;
      w = Y;
      try {
        return D();
      } finally {
        w = F;
      }
    }, c.unstable_pauseExecution = function() {
    }, c.unstable_requestPaint = function() {
    }, c.unstable_runWithPriority = function(D, Y) {
      switch (D) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          D = 3;
      }
      var F = w;
      w = D;
      try {
        return Y();
      } finally {
        w = F;
      }
    }, c.unstable_scheduleCallback = function(D, Y, F) {
      var S = c.unstable_now();
      switch (typeof F == "object" && F !== null ? (F = F.delay, F = typeof F == "number" && 0 < F ? S + F : S) : F = S, D) {
        case 1:
          var M = -1;
          break;
        case 2:
          M = 250;
          break;
        case 5:
          M = 1073741823;
          break;
        case 4:
          M = 1e4;
          break;
        default:
          M = 5e3;
      }
      return M = F + M, D = { id: m++, callback: Y, priorityLevel: D, startTime: F, expirationTime: M, sortIndex: -1 }, F > S ? (D.sortIndex = F, v(k, D), s(h) === null && D === s(k) && (Q ? (De(de), de = -1) : Q = !0, X(se, F - S))) : (D.sortIndex = M, v(h, D), H || L || (H = !0, ke(oe))), D;
    }, c.unstable_shouldYield = ct, c.unstable_wrapCallback = function(D) {
      var Y = w;
      return function() {
        var F = w;
        w = Y;
        try {
          return D.apply(this, arguments);
        } finally {
          w = F;
        }
      };
    };
  })(Kl)), Kl;
}
var Jc;
function dp() {
  return Jc || (Jc = 1, Ql.exports = cp()), Ql.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ed;
function up() {
  if (ed) return st;
  ed = 1;
  var c = sd(), v = dp();
  function s(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var $ = /* @__PURE__ */ new Set(), p = {};
  function f(e, t) {
    d(e, t), d(e + "Capture", t);
  }
  function d(e, t) {
    for (p[e] = t, e = 0; e < t.length; e++) $.add(t[e]);
  }
  var g = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), h = Object.prototype.hasOwnProperty, k = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, m = {}, _ = {};
  function w(e) {
    return h.call(_, e) ? !0 : h.call(m, e) ? !1 : k.test(e) ? _[e] = !0 : (m[e] = !0, !1);
  }
  function L(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function H(e, t, n, r) {
    if (t === null || typeof t > "u" || L(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null) switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return !1;
  }
  function Q(e, t, n, r, a, i, l) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = a, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = l;
  }
  var te = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    te[e] = new Q(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    te[t] = new Q(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    te[e] = new Q(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    te[e] = new Q(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    te[e] = new Q(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    te[e] = new Q(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    te[e] = new Q(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    te[e] = new Q(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    te[e] = new Q(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var De = /[\-:]([a-z])/g;
  function Oe(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      De,
      Oe
    );
    te[t] = new Q(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(De, Oe);
    te[t] = new Q(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(De, Oe);
    te[t] = new Q(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    te[e] = new Q(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), te.xlinkHref = new Q("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    te[e] = new Q(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function B(e, t, n, r) {
    var a = te.hasOwnProperty(t) ? te[t] : null;
    (a !== null ? a.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (H(t, n, a, r) && (n = null), r || a === null ? w(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : a.mustUseProperty ? e[a.propertyName] = n === null ? a.type === 3 ? !1 : "" : n : (t = a.attributeName, r = a.attributeNamespace, n === null ? e.removeAttribute(t) : (a = a.type, n = a === 3 || a === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var se = c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, oe = Symbol.for("react.element"), C = Symbol.for("react.portal"), z = Symbol.for("react.fragment"), de = Symbol.for("react.strict_mode"), Ce = Symbol.for("react.profiler"), We = Symbol.for("react.provider"), ct = Symbol.for("react.context"), pe = Symbol.for("react.forward_ref"), re = Symbol.for("react.suspense"), ce = Symbol.for("react.suspense_list"), we = Symbol.for("react.memo"), ke = Symbol.for("react.lazy"), X = Symbol.for("react.offscreen"), D = Symbol.iterator;
  function Y(e) {
    return e === null || typeof e != "object" ? null : (e = D && e[D] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var F = Object.assign, S;
  function M(e) {
    if (S === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      S = t && t[1] || "";
    }
    return `
` + S + e;
  }
  var ne = !1;
  function le(e, t) {
    if (!e || ne) return "";
    ne = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (N) {
          var r = N;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (N) {
          r = N;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (N) {
          r = N;
        }
        e();
      }
    } catch (N) {
      if (N && r && typeof N.stack == "string") {
        for (var a = N.stack.split(`
`), i = r.stack.split(`
`), l = a.length - 1, u = i.length - 1; 1 <= l && 0 <= u && a[l] !== i[u]; ) u--;
        for (; 1 <= l && 0 <= u; l--, u--) if (a[l] !== i[u]) {
          if (l !== 1 || u !== 1)
            do
              if (l--, u--, 0 > u || a[l] !== i[u]) {
                var y = `
` + a[l].replace(" at new ", " at ");
                return e.displayName && y.includes("<anonymous>") && (y = y.replace("<anonymous>", e.displayName)), y;
              }
            while (1 <= l && 0 <= u);
          break;
        }
      }
    } finally {
      ne = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? M(e) : "";
  }
  function me(e) {
    switch (e.tag) {
      case 5:
        return M(e.type);
      case 16:
        return M("Lazy");
      case 13:
        return M("Suspense");
      case 19:
        return M("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = le(e.type, !1), e;
      case 11:
        return e = le(e.type.render, !1), e;
      case 1:
        return e = le(e.type, !0), e;
      default:
        return "";
    }
  }
  function fe(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case z:
        return "Fragment";
      case C:
        return "Portal";
      case Ce:
        return "Profiler";
      case de:
        return "StrictMode";
      case re:
        return "Suspense";
      case ce:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case ct:
        return (e.displayName || "Context") + ".Consumer";
      case We:
        return (e._context.displayName || "Context") + ".Provider";
      case pe:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case we:
        return t = e.displayName || null, t !== null ? t : fe(e.type) || "Memo";
      case ke:
        t = e._payload, e = e._init;
        try {
          return fe(e(t));
        } catch {
        }
    }
    return null;
  }
  function ae(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return fe(t);
      case 8:
        return t === de ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function ye(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Ee(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function dt(e) {
    var t = Ee(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var a = n.get, i = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return a.call(this);
      }, set: function(l) {
        r = "" + l, i.call(this, l);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(l) {
        r = "" + l;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function Or(e) {
    e._valueTracker || (e._valueTracker = dt(e));
  }
  function ts(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = Ee(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function Br(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Za(e, t) {
    var n = t.checked;
    return F({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function ns(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = ye(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function rs(e, t) {
    t = t.checked, t != null && B(e, "checked", t, !1);
  }
  function Ja(e, t) {
    rs(e, t);
    var n = ye(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? ei(e, t.type, n) : t.hasOwnProperty("defaultValue") && ei(e, t.type, ye(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function as(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function ei(e, t, n) {
    (t !== "number" || Br(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Zn = Array.isArray;
  function xn(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var a = 0; a < n.length; a++) t["$" + n[a]] = !0;
      for (n = 0; n < e.length; n++) a = t.hasOwnProperty("$" + e[n].value), e[n].selected !== a && (e[n].selected = a), a && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ye(n), t = null, a = 0; a < e.length; a++) {
        if (e[a].value === n) {
          e[a].selected = !0, r && (e[a].defaultSelected = !0);
          return;
        }
        t !== null || e[a].disabled || (t = e[a]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function ti(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(s(91));
    return F({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function is(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(s(92));
        if (Zn(n)) {
          if (1 < n.length) throw Error(s(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: ye(n) };
  }
  function ls(e, t) {
    var n = ye(t.value), r = ye(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function ss(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function os(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function ni(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? os(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var qr, cs = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, a) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, a);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (qr = qr || document.createElement("div"), qr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = qr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Jn(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var er = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, ud = ["Webkit", "ms", "Moz", "O"];
  Object.keys(er).forEach(function(e) {
    ud.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), er[t] = er[e];
    });
  });
  function ds(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || er.hasOwnProperty(e) && er[e] ? ("" + t).trim() : t + "px";
  }
  function us(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, a = ds(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, a) : e[n] = a;
    }
  }
  var pd = F({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function ri(e, t) {
    if (t) {
      if (pd[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(s(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(s(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(s(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(s(62));
    }
  }
  function ai(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var ii = null;
  function li(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var si = null, Cn = null, Pn = null;
  function ps(e) {
    if (e = _r(e)) {
      if (typeof si != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = oa(t), si(e.stateNode, e.type, t));
    }
  }
  function ms(e) {
    Cn ? Pn ? Pn.push(e) : Pn = [e] : Cn = e;
  }
  function fs() {
    if (Cn) {
      var e = Cn, t = Pn;
      if (Pn = Cn = null, ps(e), t) for (e = 0; e < t.length; e++) ps(t[e]);
    }
  }
  function vs(e, t) {
    return e(t);
  }
  function gs() {
  }
  var oi = !1;
  function hs(e, t, n) {
    if (oi) return e(t, n);
    oi = !0;
    try {
      return vs(e, t, n);
    } finally {
      oi = !1, (Cn !== null || Pn !== null) && (gs(), fs());
    }
  }
  function tr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = oa(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(s(231, t, typeof n));
    return n;
  }
  var ci = !1;
  if (g) try {
    var nr = {};
    Object.defineProperty(nr, "passive", { get: function() {
      ci = !0;
    } }), window.addEventListener("test", nr, nr), window.removeEventListener("test", nr, nr);
  } catch {
    ci = !1;
  }
  function md(e, t, n, r, a, i, l, u, y) {
    var N = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, N);
    } catch (R) {
      this.onError(R);
    }
  }
  var rr = !1, zr = null, Fr = !1, di = null, fd = { onError: function(e) {
    rr = !0, zr = e;
  } };
  function vd(e, t, n, r, a, i, l, u, y) {
    rr = !1, zr = null, md.apply(fd, arguments);
  }
  function gd(e, t, n, r, a, i, l, u, y) {
    if (vd.apply(this, arguments), rr) {
      if (rr) {
        var N = zr;
        rr = !1, zr = null;
      } else throw Error(s(198));
      Fr || (Fr = !0, di = N);
    }
  }
  function un(e) {
    var t = e, n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function ys(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function bs(e) {
    if (un(e) !== e) throw Error(s(188));
  }
  function hd(e) {
    var t = e.alternate;
    if (!t) {
      if (t = un(e), t === null) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var a = n.return;
      if (a === null) break;
      var i = a.alternate;
      if (i === null) {
        if (r = a.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (a.child === i.child) {
        for (i = a.child; i; ) {
          if (i === n) return bs(a), e;
          if (i === r) return bs(a), t;
          i = i.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== r.return) n = a, r = i;
      else {
        for (var l = !1, u = a.child; u; ) {
          if (u === n) {
            l = !0, n = a, r = i;
            break;
          }
          if (u === r) {
            l = !0, r = a, n = i;
            break;
          }
          u = u.sibling;
        }
        if (!l) {
          for (u = i.child; u; ) {
            if (u === n) {
              l = !0, n = i, r = a;
              break;
            }
            if (u === r) {
              l = !0, r = i, n = a;
              break;
            }
            u = u.sibling;
          }
          if (!l) throw Error(s(189));
        }
      }
      if (n.alternate !== r) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
    return n.stateNode.current === n ? e : t;
  }
  function ks(e) {
    return e = hd(e), e !== null ? ws(e) : null;
  }
  function ws(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = ws(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var _s = v.unstable_scheduleCallback, $s = v.unstable_cancelCallback, yd = v.unstable_shouldYield, bd = v.unstable_requestPaint, Ie = v.unstable_now, kd = v.unstable_getCurrentPriorityLevel, ui = v.unstable_ImmediatePriority, Ss = v.unstable_UserBlockingPriority, jr = v.unstable_NormalPriority, wd = v.unstable_LowPriority, Es = v.unstable_IdlePriority, Hr = null, Lt = null;
  function _d(e) {
    if (Lt && typeof Lt.onCommitFiberRoot == "function") try {
      Lt.onCommitFiberRoot(Hr, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var $t = Math.clz32 ? Math.clz32 : Ed, $d = Math.log, Sd = Math.LN2;
  function Ed(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - ($d(e) / Sd | 0) | 0;
  }
  var Ur = 64, Vr = 4194304;
  function ar(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function Wr(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, a = e.suspendedLanes, i = e.pingedLanes, l = n & 268435455;
    if (l !== 0) {
      var u = l & ~a;
      u !== 0 ? r = ar(u) : (i &= l, i !== 0 && (r = ar(i)));
    } else l = n & ~a, l !== 0 ? r = ar(l) : i !== 0 && (r = ar(i));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & a) === 0 && (a = r & -r, i = t & -t, a >= i || a === 16 && (i & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - $t(t), a = 1 << n, r |= e[n], t &= ~a;
    return r;
  }
  function xd(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Cd(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, a = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
      var l = 31 - $t(i), u = 1 << l, y = a[l];
      y === -1 ? ((u & n) === 0 || (u & r) !== 0) && (a[l] = xd(u, t)) : y <= t && (e.expiredLanes |= u), i &= ~u;
    }
  }
  function pi(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function xs() {
    var e = Ur;
    return Ur <<= 1, (Ur & 4194240) === 0 && (Ur = 64), e;
  }
  function mi(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function ir(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - $t(t), e[t] = n;
  }
  function Pd(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var a = 31 - $t(n), i = 1 << a;
      t[a] = 0, r[a] = -1, e[a] = -1, n &= ~i;
    }
  }
  function fi(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - $t(n), a = 1 << r;
      a & t | e[r] & t && (e[r] |= t), n &= ~a;
    }
  }
  var be = 0;
  function Cs(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Ps, vi, Ns, Ls, Ms, gi = !1, Qr = [], Ut = null, Vt = null, Wt = null, lr = /* @__PURE__ */ new Map(), sr = /* @__PURE__ */ new Map(), Qt = [], Nd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Ts(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ut = null;
        break;
      case "dragenter":
      case "dragleave":
        Vt = null;
        break;
      case "mouseover":
      case "mouseout":
        Wt = null;
        break;
      case "pointerover":
      case "pointerout":
        lr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        sr.delete(t.pointerId);
    }
  }
  function or(e, t, n, r, a, i) {
    return e === null || e.nativeEvent !== i ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: i, targetContainers: [a] }, t !== null && (t = _r(t), t !== null && vi(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, a !== null && t.indexOf(a) === -1 && t.push(a), e);
  }
  function Ld(e, t, n, r, a) {
    switch (t) {
      case "focusin":
        return Ut = or(Ut, e, t, n, r, a), !0;
      case "dragenter":
        return Vt = or(Vt, e, t, n, r, a), !0;
      case "mouseover":
        return Wt = or(Wt, e, t, n, r, a), !0;
      case "pointerover":
        var i = a.pointerId;
        return lr.set(i, or(lr.get(i) || null, e, t, n, r, a)), !0;
      case "gotpointercapture":
        return i = a.pointerId, sr.set(i, or(sr.get(i) || null, e, t, n, r, a)), !0;
    }
    return !1;
  }
  function Is(e) {
    var t = pn(e.target);
    if (t !== null) {
      var n = un(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = ys(n), t !== null) {
            e.blockedOn = t, Ms(e.priority, function() {
              Ns(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Kr(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = yi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        ii = r, n.target.dispatchEvent(r), ii = null;
      } else return t = _r(n), t !== null && vi(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Rs(e, t, n) {
    Kr(e) && n.delete(t);
  }
  function Md() {
    gi = !1, Ut !== null && Kr(Ut) && (Ut = null), Vt !== null && Kr(Vt) && (Vt = null), Wt !== null && Kr(Wt) && (Wt = null), lr.forEach(Rs), sr.forEach(Rs);
  }
  function cr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, gi || (gi = !0, v.unstable_scheduleCallback(v.unstable_NormalPriority, Md)));
  }
  function dr(e) {
    function t(a) {
      return cr(a, e);
    }
    if (0 < Qr.length) {
      cr(Qr[0], e);
      for (var n = 1; n < Qr.length; n++) {
        var r = Qr[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Ut !== null && cr(Ut, e), Vt !== null && cr(Vt, e), Wt !== null && cr(Wt, e), lr.forEach(t), sr.forEach(t), n = 0; n < Qt.length; n++) r = Qt[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Qt.length && (n = Qt[0], n.blockedOn === null); ) Is(n), n.blockedOn === null && Qt.shift();
  }
  var Nn = se.ReactCurrentBatchConfig, Gr = !0;
  function Td(e, t, n, r) {
    var a = be, i = Nn.transition;
    Nn.transition = null;
    try {
      be = 1, hi(e, t, n, r);
    } finally {
      be = a, Nn.transition = i;
    }
  }
  function Id(e, t, n, r) {
    var a = be, i = Nn.transition;
    Nn.transition = null;
    try {
      be = 4, hi(e, t, n, r);
    } finally {
      be = a, Nn.transition = i;
    }
  }
  function hi(e, t, n, r) {
    if (Gr) {
      var a = yi(e, t, n, r);
      if (a === null) Ai(e, t, r, Yr, n), Ts(e, r);
      else if (Ld(a, e, t, n, r)) r.stopPropagation();
      else if (Ts(e, r), t & 4 && -1 < Nd.indexOf(e)) {
        for (; a !== null; ) {
          var i = _r(a);
          if (i !== null && Ps(i), i = yi(e, t, n, r), i === null && Ai(e, t, r, Yr, n), i === a) break;
          a = i;
        }
        a !== null && r.stopPropagation();
      } else Ai(e, t, r, null, n);
    }
  }
  var Yr = null;
  function yi(e, t, n, r) {
    if (Yr = null, e = li(r), e = pn(e), e !== null) if (t = un(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = ys(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Yr = e, null;
  }
  function As(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (kd()) {
          case ui:
            return 1;
          case Ss:
            return 4;
          case jr:
          case wd:
            return 16;
          case Es:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Kt = null, bi = null, Xr = null;
  function Ds() {
    if (Xr) return Xr;
    var e, t = bi, n = t.length, r, a = "value" in Kt ? Kt.value : Kt.textContent, i = a.length;
    for (e = 0; e < n && t[e] === a[e]; e++) ;
    var l = n - e;
    for (r = 1; r <= l && t[n - r] === a[i - r]; r++) ;
    return Xr = a.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Zr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Jr() {
    return !0;
  }
  function Os() {
    return !1;
  }
  function ut(e) {
    function t(n, r, a, i, l) {
      this._reactName = n, this._targetInst = a, this.type = r, this.nativeEvent = i, this.target = l, this.currentTarget = null;
      for (var u in e) e.hasOwnProperty(u) && (n = e[u], this[u] = n ? n(i) : i[u]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Jr : Os, this.isPropagationStopped = Os, this;
    }
    return F(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Jr);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Jr);
    }, persist: function() {
    }, isPersistent: Jr }), t;
  }
  var Ln = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, ki = ut(Ln), ur = F({}, Ln, { view: 0, detail: 0 }), Rd = ut(ur), wi, _i, pr, ea = F({}, ur, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Si, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== pr && (pr && e.type === "mousemove" ? (wi = e.screenX - pr.screenX, _i = e.screenY - pr.screenY) : _i = wi = 0, pr = e), wi);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : _i;
  } }), Bs = ut(ea), Ad = F({}, ea, { dataTransfer: 0 }), Dd = ut(Ad), Od = F({}, ur, { relatedTarget: 0 }), $i = ut(Od), Bd = F({}, Ln, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), qd = ut(Bd), zd = F({}, Ln, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Fd = ut(zd), jd = F({}, Ln, { data: 0 }), qs = ut(jd), Hd = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Ud = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Vd = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Wd(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Vd[e]) ? !!t[e] : !1;
  }
  function Si() {
    return Wd;
  }
  var Qd = F({}, ur, { key: function(e) {
    if (e.key) {
      var t = Hd[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Zr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ud[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Si, charCode: function(e) {
    return e.type === "keypress" ? Zr(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Zr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Kd = ut(Qd), Gd = F({}, ea, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), zs = ut(Gd), Yd = F({}, ur, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Si }), Xd = ut(Yd), Zd = F({}, Ln, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Jd = ut(Zd), eu = F({}, ea, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), tu = ut(eu), nu = [9, 13, 27, 32], Ei = g && "CompositionEvent" in window, mr = null;
  g && "documentMode" in document && (mr = document.documentMode);
  var ru = g && "TextEvent" in window && !mr, Fs = g && (!Ei || mr && 8 < mr && 11 >= mr), js = " ", Hs = !1;
  function Us(e, t) {
    switch (e) {
      case "keyup":
        return nu.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Vs(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Mn = !1;
  function au(e, t) {
    switch (e) {
      case "compositionend":
        return Vs(t);
      case "keypress":
        return t.which !== 32 ? null : (Hs = !0, js);
      case "textInput":
        return e = t.data, e === js && Hs ? null : e;
      default:
        return null;
    }
  }
  function iu(e, t) {
    if (Mn) return e === "compositionend" || !Ei && Us(e, t) ? (e = Ds(), Xr = bi = Kt = null, Mn = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Fs && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var lu = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Ws(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!lu[e.type] : t === "textarea";
  }
  function Qs(e, t, n, r) {
    ms(r), t = ia(t, "onChange"), 0 < t.length && (n = new ki("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var fr = null, vr = null;
  function su(e) {
    po(e, 0);
  }
  function ta(e) {
    var t = Dn(e);
    if (ts(t)) return e;
  }
  function ou(e, t) {
    if (e === "change") return t;
  }
  var Ks = !1;
  if (g) {
    var xi;
    if (g) {
      var Ci = "oninput" in document;
      if (!Ci) {
        var Gs = document.createElement("div");
        Gs.setAttribute("oninput", "return;"), Ci = typeof Gs.oninput == "function";
      }
      xi = Ci;
    } else xi = !1;
    Ks = xi && (!document.documentMode || 9 < document.documentMode);
  }
  function Ys() {
    fr && (fr.detachEvent("onpropertychange", Xs), vr = fr = null);
  }
  function Xs(e) {
    if (e.propertyName === "value" && ta(vr)) {
      var t = [];
      Qs(t, vr, e, li(e)), hs(su, t);
    }
  }
  function cu(e, t, n) {
    e === "focusin" ? (Ys(), fr = t, vr = n, fr.attachEvent("onpropertychange", Xs)) : e === "focusout" && Ys();
  }
  function du(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return ta(vr);
  }
  function uu(e, t) {
    if (e === "click") return ta(t);
  }
  function pu(e, t) {
    if (e === "input" || e === "change") return ta(t);
  }
  function mu(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var St = typeof Object.is == "function" ? Object.is : mu;
  function gr(e, t) {
    if (St(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var a = n[r];
      if (!h.call(t, a) || !St(e[a], t[a])) return !1;
    }
    return !0;
  }
  function Zs(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Js(e, t) {
    var n = Zs(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Zs(n);
    }
  }
  function eo(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? eo(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function to() {
    for (var e = window, t = Br(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Br(e.document);
    }
    return t;
  }
  function Pi(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function fu(e) {
    var t = to(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && eo(n.ownerDocument.documentElement, n)) {
      if (r !== null && Pi(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var a = n.textContent.length, i = Math.min(r.start, a);
          r = r.end === void 0 ? i : Math.min(r.end, a), !e.extend && i > r && (a = r, r = i, i = a), a = Js(n, i);
          var l = Js(
            n,
            r
          );
          a && l && (e.rangeCount !== 1 || e.anchorNode !== a.node || e.anchorOffset !== a.offset || e.focusNode !== l.node || e.focusOffset !== l.offset) && (t = t.createRange(), t.setStart(a.node, a.offset), e.removeAllRanges(), i > r ? (e.addRange(t), e.extend(l.node, l.offset)) : (t.setEnd(l.node, l.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var vu = g && "documentMode" in document && 11 >= document.documentMode, Tn = null, Ni = null, hr = null, Li = !1;
  function no(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Li || Tn == null || Tn !== Br(r) || (r = Tn, "selectionStart" in r && Pi(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), hr && gr(hr, r) || (hr = r, r = ia(Ni, "onSelect"), 0 < r.length && (t = new ki("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Tn)));
  }
  function na(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var In = { animationend: na("Animation", "AnimationEnd"), animationiteration: na("Animation", "AnimationIteration"), animationstart: na("Animation", "AnimationStart"), transitionend: na("Transition", "TransitionEnd") }, Mi = {}, ro = {};
  g && (ro = document.createElement("div").style, "AnimationEvent" in window || (delete In.animationend.animation, delete In.animationiteration.animation, delete In.animationstart.animation), "TransitionEvent" in window || delete In.transitionend.transition);
  function ra(e) {
    if (Mi[e]) return Mi[e];
    if (!In[e]) return e;
    var t = In[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in ro) return Mi[e] = t[n];
    return e;
  }
  var ao = ra("animationend"), io = ra("animationiteration"), lo = ra("animationstart"), so = ra("transitionend"), oo = /* @__PURE__ */ new Map(), co = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Gt(e, t) {
    oo.set(e, t), f(t, [e]);
  }
  for (var Ti = 0; Ti < co.length; Ti++) {
    var Ii = co[Ti], gu = Ii.toLowerCase(), hu = Ii[0].toUpperCase() + Ii.slice(1);
    Gt(gu, "on" + hu);
  }
  Gt(ao, "onAnimationEnd"), Gt(io, "onAnimationIteration"), Gt(lo, "onAnimationStart"), Gt("dblclick", "onDoubleClick"), Gt("focusin", "onFocus"), Gt("focusout", "onBlur"), Gt(so, "onTransitionEnd"), d("onMouseEnter", ["mouseout", "mouseover"]), d("onMouseLeave", ["mouseout", "mouseover"]), d("onPointerEnter", ["pointerout", "pointerover"]), d("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var yr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), yu = new Set("cancel close invalid load scroll toggle".split(" ").concat(yr));
  function uo(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, gd(r, t, void 0, e), e.currentTarget = null;
  }
  function po(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], a = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t) for (var l = r.length - 1; 0 <= l; l--) {
          var u = r[l], y = u.instance, N = u.currentTarget;
          if (u = u.listener, y !== i && a.isPropagationStopped()) break e;
          uo(a, u, N), i = y;
        }
        else for (l = 0; l < r.length; l++) {
          if (u = r[l], y = u.instance, N = u.currentTarget, u = u.listener, y !== i && a.isPropagationStopped()) break e;
          uo(a, u, N), i = y;
        }
      }
    }
    if (Fr) throw e = di, Fr = !1, di = null, e;
  }
  function $e(e, t) {
    var n = t[Fi];
    n === void 0 && (n = t[Fi] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (mo(t, e, 2, !1), n.add(r));
  }
  function Ri(e, t, n) {
    var r = 0;
    t && (r |= 4), mo(n, e, r, t);
  }
  var aa = "_reactListening" + Math.random().toString(36).slice(2);
  function br(e) {
    if (!e[aa]) {
      e[aa] = !0, $.forEach(function(n) {
        n !== "selectionchange" && (yu.has(n) || Ri(n, !1, e), Ri(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[aa] || (t[aa] = !0, Ri("selectionchange", !1, t));
    }
  }
  function mo(e, t, n, r) {
    switch (As(t)) {
      case 1:
        var a = Td;
        break;
      case 4:
        a = Id;
        break;
      default:
        a = hi;
    }
    n = a.bind(null, t, n, e), a = void 0, !ci || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (a = !0), r ? a !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: a }) : e.addEventListener(t, n, !0) : a !== void 0 ? e.addEventListener(t, n, { passive: a }) : e.addEventListener(t, n, !1);
  }
  function Ai(e, t, n, r, a) {
    var i = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var l = r.tag;
      if (l === 3 || l === 4) {
        var u = r.stateNode.containerInfo;
        if (u === a || u.nodeType === 8 && u.parentNode === a) break;
        if (l === 4) for (l = r.return; l !== null; ) {
          var y = l.tag;
          if ((y === 3 || y === 4) && (y = l.stateNode.containerInfo, y === a || y.nodeType === 8 && y.parentNode === a)) return;
          l = l.return;
        }
        for (; u !== null; ) {
          if (l = pn(u), l === null) return;
          if (y = l.tag, y === 5 || y === 6) {
            r = i = l;
            continue e;
          }
          u = u.parentNode;
        }
      }
      r = r.return;
    }
    hs(function() {
      var N = i, R = li(n), A = [];
      e: {
        var I = oo.get(e);
        if (I !== void 0) {
          var j = ki, V = e;
          switch (e) {
            case "keypress":
              if (Zr(n) === 0) break e;
            case "keydown":
            case "keyup":
              j = Kd;
              break;
            case "focusin":
              V = "focus", j = $i;
              break;
            case "focusout":
              V = "blur", j = $i;
              break;
            case "beforeblur":
            case "afterblur":
              j = $i;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              j = Bs;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              j = Dd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              j = Xd;
              break;
            case ao:
            case io:
            case lo:
              j = qd;
              break;
            case so:
              j = Jd;
              break;
            case "scroll":
              j = Rd;
              break;
            case "wheel":
              j = tu;
              break;
            case "copy":
            case "cut":
            case "paste":
              j = Fd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              j = zs;
          }
          var W = (t & 4) !== 0, Re = !W && e === "scroll", x = W ? I !== null ? I + "Capture" : null : I;
          W = [];
          for (var b = N, P; b !== null; ) {
            P = b;
            var O = P.stateNode;
            if (P.tag === 5 && O !== null && (P = O, x !== null && (O = tr(b, x), O != null && W.push(kr(b, O, P)))), Re) break;
            b = b.return;
          }
          0 < W.length && (I = new j(I, V, null, n, R), A.push({ event: I, listeners: W }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (I = e === "mouseover" || e === "pointerover", j = e === "mouseout" || e === "pointerout", I && n !== ii && (V = n.relatedTarget || n.fromElement) && (pn(V) || V[At])) break e;
          if ((j || I) && (I = R.window === R ? R : (I = R.ownerDocument) ? I.defaultView || I.parentWindow : window, j ? (V = n.relatedTarget || n.toElement, j = N, V = V ? pn(V) : null, V !== null && (Re = un(V), V !== Re || V.tag !== 5 && V.tag !== 6) && (V = null)) : (j = null, V = N), j !== V)) {
            if (W = Bs, O = "onMouseLeave", x = "onMouseEnter", b = "mouse", (e === "pointerout" || e === "pointerover") && (W = zs, O = "onPointerLeave", x = "onPointerEnter", b = "pointer"), Re = j == null ? I : Dn(j), P = V == null ? I : Dn(V), I = new W(O, b + "leave", j, n, R), I.target = Re, I.relatedTarget = P, O = null, pn(R) === N && (W = new W(x, b + "enter", V, n, R), W.target = P, W.relatedTarget = Re, O = W), Re = O, j && V) t: {
              for (W = j, x = V, b = 0, P = W; P; P = Rn(P)) b++;
              for (P = 0, O = x; O; O = Rn(O)) P++;
              for (; 0 < b - P; ) W = Rn(W), b--;
              for (; 0 < P - b; ) x = Rn(x), P--;
              for (; b--; ) {
                if (W === x || x !== null && W === x.alternate) break t;
                W = Rn(W), x = Rn(x);
              }
              W = null;
            }
            else W = null;
            j !== null && fo(A, I, j, W, !1), V !== null && Re !== null && fo(A, Re, V, W, !0);
          }
        }
        e: {
          if (I = N ? Dn(N) : window, j = I.nodeName && I.nodeName.toLowerCase(), j === "select" || j === "input" && I.type === "file") var K = ou;
          else if (Ws(I)) if (Ks) K = pu;
          else {
            K = du;
            var Z = cu;
          }
          else (j = I.nodeName) && j.toLowerCase() === "input" && (I.type === "checkbox" || I.type === "radio") && (K = uu);
          if (K && (K = K(e, N))) {
            Qs(A, K, n, R);
            break e;
          }
          Z && Z(e, I, N), e === "focusout" && (Z = I._wrapperState) && Z.controlled && I.type === "number" && ei(I, "number", I.value);
        }
        switch (Z = N ? Dn(N) : window, e) {
          case "focusin":
            (Ws(Z) || Z.contentEditable === "true") && (Tn = Z, Ni = N, hr = null);
            break;
          case "focusout":
            hr = Ni = Tn = null;
            break;
          case "mousedown":
            Li = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Li = !1, no(A, n, R);
            break;
          case "selectionchange":
            if (vu) break;
          case "keydown":
          case "keyup":
            no(A, n, R);
        }
        var J;
        if (Ei) e: {
          switch (e) {
            case "compositionstart":
              var ie = "onCompositionStart";
              break e;
            case "compositionend":
              ie = "onCompositionEnd";
              break e;
            case "compositionupdate":
              ie = "onCompositionUpdate";
              break e;
          }
          ie = void 0;
        }
        else Mn ? Us(e, n) && (ie = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ie = "onCompositionStart");
        ie && (Fs && n.locale !== "ko" && (Mn || ie !== "onCompositionStart" ? ie === "onCompositionEnd" && Mn && (J = Ds()) : (Kt = R, bi = "value" in Kt ? Kt.value : Kt.textContent, Mn = !0)), Z = ia(N, ie), 0 < Z.length && (ie = new qs(ie, e, null, n, R), A.push({ event: ie, listeners: Z }), J ? ie.data = J : (J = Vs(n), J !== null && (ie.data = J)))), (J = ru ? au(e, n) : iu(e, n)) && (N = ia(N, "onBeforeInput"), 0 < N.length && (R = new qs("onBeforeInput", "beforeinput", null, n, R), A.push({ event: R, listeners: N }), R.data = J));
      }
      po(A, t);
    });
  }
  function kr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function ia(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var a = e, i = a.stateNode;
      a.tag === 5 && i !== null && (a = i, i = tr(e, n), i != null && r.unshift(kr(e, i, a)), i = tr(e, t), i != null && r.push(kr(e, i, a))), e = e.return;
    }
    return r;
  }
  function Rn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function fo(e, t, n, r, a) {
    for (var i = t._reactName, l = []; n !== null && n !== r; ) {
      var u = n, y = u.alternate, N = u.stateNode;
      if (y !== null && y === r) break;
      u.tag === 5 && N !== null && (u = N, a ? (y = tr(n, i), y != null && l.unshift(kr(n, y, u))) : a || (y = tr(n, i), y != null && l.push(kr(n, y, u)))), n = n.return;
    }
    l.length !== 0 && e.push({ event: t, listeners: l });
  }
  var bu = /\r\n?/g, ku = /\u0000|\uFFFD/g;
  function vo(e) {
    return (typeof e == "string" ? e : "" + e).replace(bu, `
`).replace(ku, "");
  }
  function la(e, t, n) {
    if (t = vo(t), vo(e) !== t && n) throw Error(s(425));
  }
  function sa() {
  }
  var Di = null, Oi = null;
  function Bi(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var qi = typeof setTimeout == "function" ? setTimeout : void 0, wu = typeof clearTimeout == "function" ? clearTimeout : void 0, go = typeof Promise == "function" ? Promise : void 0, _u = typeof queueMicrotask == "function" ? queueMicrotask : typeof go < "u" ? function(e) {
    return go.resolve(null).then(e).catch($u);
  } : qi;
  function $u(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function zi(e, t) {
    var n = t, r = 0;
    do {
      var a = n.nextSibling;
      if (e.removeChild(n), a && a.nodeType === 8) if (n = a.data, n === "/$") {
        if (r === 0) {
          e.removeChild(a), dr(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = a;
    } while (n);
    dr(t);
  }
  function Yt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function ho(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var An = Math.random().toString(36).slice(2), Mt = "__reactFiber$" + An, wr = "__reactProps$" + An, At = "__reactContainer$" + An, Fi = "__reactEvents$" + An, Su = "__reactListeners$" + An, Eu = "__reactHandles$" + An;
  function pn(e) {
    var t = e[Mt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[At] || n[Mt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = ho(e); e !== null; ) {
          if (n = e[Mt]) return n;
          e = ho(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function _r(e) {
    return e = e[Mt] || e[At], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Dn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(s(33));
  }
  function oa(e) {
    return e[wr] || null;
  }
  var ji = [], On = -1;
  function Xt(e) {
    return { current: e };
  }
  function Se(e) {
    0 > On || (e.current = ji[On], ji[On] = null, On--);
  }
  function _e(e, t) {
    On++, ji[On] = e.current, e.current = t;
  }
  var Zt = {}, Ge = Xt(Zt), nt = Xt(!1), mn = Zt;
  function Bn(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Zt;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var a = {}, i;
    for (i in n) a[i] = t[i];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = a), a;
  }
  function rt(e) {
    return e = e.childContextTypes, e != null;
  }
  function ca() {
    Se(nt), Se(Ge);
  }
  function yo(e, t, n) {
    if (Ge.current !== Zt) throw Error(s(168));
    _e(Ge, t), _e(nt, n);
  }
  function bo(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var a in r) if (!(a in t)) throw Error(s(108, ae(e) || "Unknown", a));
    return F({}, n, r);
  }
  function da(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Zt, mn = Ge.current, _e(Ge, e), _e(nt, nt.current), !0;
  }
  function ko(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(s(169));
    n ? (e = bo(e, t, mn), r.__reactInternalMemoizedMergedChildContext = e, Se(nt), Se(Ge), _e(Ge, e)) : Se(nt), _e(nt, n);
  }
  var Dt = null, ua = !1, Hi = !1;
  function wo(e) {
    Dt === null ? Dt = [e] : Dt.push(e);
  }
  function xu(e) {
    ua = !0, wo(e);
  }
  function Jt() {
    if (!Hi && Dt !== null) {
      Hi = !0;
      var e = 0, t = be;
      try {
        var n = Dt;
        for (be = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        Dt = null, ua = !1;
      } catch (a) {
        throw Dt !== null && (Dt = Dt.slice(e + 1)), _s(ui, Jt), a;
      } finally {
        be = t, Hi = !1;
      }
    }
    return null;
  }
  var qn = [], zn = 0, pa = null, ma = 0, ht = [], yt = 0, fn = null, Ot = 1, Bt = "";
  function vn(e, t) {
    qn[zn++] = ma, qn[zn++] = pa, pa = e, ma = t;
  }
  function _o(e, t, n) {
    ht[yt++] = Ot, ht[yt++] = Bt, ht[yt++] = fn, fn = e;
    var r = Ot;
    e = Bt;
    var a = 32 - $t(r) - 1;
    r &= ~(1 << a), n += 1;
    var i = 32 - $t(t) + a;
    if (30 < i) {
      var l = a - a % 5;
      i = (r & (1 << l) - 1).toString(32), r >>= l, a -= l, Ot = 1 << 32 - $t(t) + a | n << a | r, Bt = i + e;
    } else Ot = 1 << i | n << a | r, Bt = e;
  }
  function Ui(e) {
    e.return !== null && (vn(e, 1), _o(e, 1, 0));
  }
  function Vi(e) {
    for (; e === pa; ) pa = qn[--zn], qn[zn] = null, ma = qn[--zn], qn[zn] = null;
    for (; e === fn; ) fn = ht[--yt], ht[yt] = null, Bt = ht[--yt], ht[yt] = null, Ot = ht[--yt], ht[yt] = null;
  }
  var pt = null, mt = null, xe = !1, Et = null;
  function $o(e, t) {
    var n = _t(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function So(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, pt = e, mt = Yt(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, pt = e, mt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = fn !== null ? { id: Ot, overflow: Bt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = _t(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, pt = e, mt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Wi(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Qi(e) {
    if (xe) {
      var t = mt;
      if (t) {
        var n = t;
        if (!So(e, t)) {
          if (Wi(e)) throw Error(s(418));
          t = Yt(n.nextSibling);
          var r = pt;
          t && So(e, t) ? $o(r, n) : (e.flags = e.flags & -4097 | 2, xe = !1, pt = e);
        }
      } else {
        if (Wi(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, xe = !1, pt = e;
      }
    }
  }
  function Eo(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    pt = e;
  }
  function fa(e) {
    if (e !== pt) return !1;
    if (!xe) return Eo(e), xe = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Bi(e.type, e.memoizedProps)), t && (t = mt)) {
      if (Wi(e)) throw xo(), Error(s(418));
      for (; t; ) $o(e, t), t = Yt(t.nextSibling);
    }
    if (Eo(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                mt = Yt(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        mt = null;
      }
    } else mt = pt ? Yt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function xo() {
    for (var e = mt; e; ) e = Yt(e.nextSibling);
  }
  function Fn() {
    mt = pt = null, xe = !1;
  }
  function Ki(e) {
    Et === null ? Et = [e] : Et.push(e);
  }
  var Cu = se.ReactCurrentBatchConfig;
  function $r(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(s(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(s(147, e));
        var a = r, i = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(l) {
          var u = a.refs;
          l === null ? delete u[i] : u[i] = l;
        }, t._stringRef = i, t);
      }
      if (typeof e != "string") throw Error(s(284));
      if (!n._owner) throw Error(s(290, e));
    }
    return e;
  }
  function va(e, t) {
    throw e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Co(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Po(e) {
    function t(x, b) {
      if (e) {
        var P = x.deletions;
        P === null ? (x.deletions = [b], x.flags |= 16) : P.push(b);
      }
    }
    function n(x, b) {
      if (!e) return null;
      for (; b !== null; ) t(x, b), b = b.sibling;
      return null;
    }
    function r(x, b) {
      for (x = /* @__PURE__ */ new Map(); b !== null; ) b.key !== null ? x.set(b.key, b) : x.set(b.index, b), b = b.sibling;
      return x;
    }
    function a(x, b) {
      return x = on(x, b), x.index = 0, x.sibling = null, x;
    }
    function i(x, b, P) {
      return x.index = P, e ? (P = x.alternate, P !== null ? (P = P.index, P < b ? (x.flags |= 2, b) : P) : (x.flags |= 2, b)) : (x.flags |= 1048576, b);
    }
    function l(x) {
      return e && x.alternate === null && (x.flags |= 2), x;
    }
    function u(x, b, P, O) {
      return b === null || b.tag !== 6 ? (b = ql(P, x.mode, O), b.return = x, b) : (b = a(b, P), b.return = x, b);
    }
    function y(x, b, P, O) {
      var K = P.type;
      return K === z ? R(x, b, P.props.children, O, P.key) : b !== null && (b.elementType === K || typeof K == "object" && K !== null && K.$$typeof === ke && Co(K) === b.type) ? (O = a(b, P.props), O.ref = $r(x, b, P), O.return = x, O) : (O = qa(P.type, P.key, P.props, null, x.mode, O), O.ref = $r(x, b, P), O.return = x, O);
    }
    function N(x, b, P, O) {
      return b === null || b.tag !== 4 || b.stateNode.containerInfo !== P.containerInfo || b.stateNode.implementation !== P.implementation ? (b = zl(P, x.mode, O), b.return = x, b) : (b = a(b, P.children || []), b.return = x, b);
    }
    function R(x, b, P, O, K) {
      return b === null || b.tag !== 7 ? (b = $n(P, x.mode, O, K), b.return = x, b) : (b = a(b, P), b.return = x, b);
    }
    function A(x, b, P) {
      if (typeof b == "string" && b !== "" || typeof b == "number") return b = ql("" + b, x.mode, P), b.return = x, b;
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case oe:
            return P = qa(b.type, b.key, b.props, null, x.mode, P), P.ref = $r(x, null, b), P.return = x, P;
          case C:
            return b = zl(b, x.mode, P), b.return = x, b;
          case ke:
            var O = b._init;
            return A(x, O(b._payload), P);
        }
        if (Zn(b) || Y(b)) return b = $n(b, x.mode, P, null), b.return = x, b;
        va(x, b);
      }
      return null;
    }
    function I(x, b, P, O) {
      var K = b !== null ? b.key : null;
      if (typeof P == "string" && P !== "" || typeof P == "number") return K !== null ? null : u(x, b, "" + P, O);
      if (typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case oe:
            return P.key === K ? y(x, b, P, O) : null;
          case C:
            return P.key === K ? N(x, b, P, O) : null;
          case ke:
            return K = P._init, I(
              x,
              b,
              K(P._payload),
              O
            );
        }
        if (Zn(P) || Y(P)) return K !== null ? null : R(x, b, P, O, null);
        va(x, P);
      }
      return null;
    }
    function j(x, b, P, O, K) {
      if (typeof O == "string" && O !== "" || typeof O == "number") return x = x.get(P) || null, u(b, x, "" + O, K);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case oe:
            return x = x.get(O.key === null ? P : O.key) || null, y(b, x, O, K);
          case C:
            return x = x.get(O.key === null ? P : O.key) || null, N(b, x, O, K);
          case ke:
            var Z = O._init;
            return j(x, b, P, Z(O._payload), K);
        }
        if (Zn(O) || Y(O)) return x = x.get(P) || null, R(b, x, O, K, null);
        va(b, O);
      }
      return null;
    }
    function V(x, b, P, O) {
      for (var K = null, Z = null, J = b, ie = b = 0, Ue = null; J !== null && ie < P.length; ie++) {
        J.index > ie ? (Ue = J, J = null) : Ue = J.sibling;
        var ge = I(x, J, P[ie], O);
        if (ge === null) {
          J === null && (J = Ue);
          break;
        }
        e && J && ge.alternate === null && t(x, J), b = i(ge, b, ie), Z === null ? K = ge : Z.sibling = ge, Z = ge, J = Ue;
      }
      if (ie === P.length) return n(x, J), xe && vn(x, ie), K;
      if (J === null) {
        for (; ie < P.length; ie++) J = A(x, P[ie], O), J !== null && (b = i(J, b, ie), Z === null ? K = J : Z.sibling = J, Z = J);
        return xe && vn(x, ie), K;
      }
      for (J = r(x, J); ie < P.length; ie++) Ue = j(J, x, ie, P[ie], O), Ue !== null && (e && Ue.alternate !== null && J.delete(Ue.key === null ? ie : Ue.key), b = i(Ue, b, ie), Z === null ? K = Ue : Z.sibling = Ue, Z = Ue);
      return e && J.forEach(function(cn) {
        return t(x, cn);
      }), xe && vn(x, ie), K;
    }
    function W(x, b, P, O) {
      var K = Y(P);
      if (typeof K != "function") throw Error(s(150));
      if (P = K.call(P), P == null) throw Error(s(151));
      for (var Z = K = null, J = b, ie = b = 0, Ue = null, ge = P.next(); J !== null && !ge.done; ie++, ge = P.next()) {
        J.index > ie ? (Ue = J, J = null) : Ue = J.sibling;
        var cn = I(x, J, ge.value, O);
        if (cn === null) {
          J === null && (J = Ue);
          break;
        }
        e && J && cn.alternate === null && t(x, J), b = i(cn, b, ie), Z === null ? K = cn : Z.sibling = cn, Z = cn, J = Ue;
      }
      if (ge.done) return n(
        x,
        J
      ), xe && vn(x, ie), K;
      if (J === null) {
        for (; !ge.done; ie++, ge = P.next()) ge = A(x, ge.value, O), ge !== null && (b = i(ge, b, ie), Z === null ? K = ge : Z.sibling = ge, Z = ge);
        return xe && vn(x, ie), K;
      }
      for (J = r(x, J); !ge.done; ie++, ge = P.next()) ge = j(J, x, ie, ge.value, O), ge !== null && (e && ge.alternate !== null && J.delete(ge.key === null ? ie : ge.key), b = i(ge, b, ie), Z === null ? K = ge : Z.sibling = ge, Z = ge);
      return e && J.forEach(function(lp) {
        return t(x, lp);
      }), xe && vn(x, ie), K;
    }
    function Re(x, b, P, O) {
      if (typeof P == "object" && P !== null && P.type === z && P.key === null && (P = P.props.children), typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case oe:
            e: {
              for (var K = P.key, Z = b; Z !== null; ) {
                if (Z.key === K) {
                  if (K = P.type, K === z) {
                    if (Z.tag === 7) {
                      n(x, Z.sibling), b = a(Z, P.props.children), b.return = x, x = b;
                      break e;
                    }
                  } else if (Z.elementType === K || typeof K == "object" && K !== null && K.$$typeof === ke && Co(K) === Z.type) {
                    n(x, Z.sibling), b = a(Z, P.props), b.ref = $r(x, Z, P), b.return = x, x = b;
                    break e;
                  }
                  n(x, Z);
                  break;
                } else t(x, Z);
                Z = Z.sibling;
              }
              P.type === z ? (b = $n(P.props.children, x.mode, O, P.key), b.return = x, x = b) : (O = qa(P.type, P.key, P.props, null, x.mode, O), O.ref = $r(x, b, P), O.return = x, x = O);
            }
            return l(x);
          case C:
            e: {
              for (Z = P.key; b !== null; ) {
                if (b.key === Z) if (b.tag === 4 && b.stateNode.containerInfo === P.containerInfo && b.stateNode.implementation === P.implementation) {
                  n(x, b.sibling), b = a(b, P.children || []), b.return = x, x = b;
                  break e;
                } else {
                  n(x, b);
                  break;
                }
                else t(x, b);
                b = b.sibling;
              }
              b = zl(P, x.mode, O), b.return = x, x = b;
            }
            return l(x);
          case ke:
            return Z = P._init, Re(x, b, Z(P._payload), O);
        }
        if (Zn(P)) return V(x, b, P, O);
        if (Y(P)) return W(x, b, P, O);
        va(x, P);
      }
      return typeof P == "string" && P !== "" || typeof P == "number" ? (P = "" + P, b !== null && b.tag === 6 ? (n(x, b.sibling), b = a(b, P), b.return = x, x = b) : (n(x, b), b = ql(P, x.mode, O), b.return = x, x = b), l(x)) : n(x, b);
    }
    return Re;
  }
  var jn = Po(!0), No = Po(!1), ga = Xt(null), ha = null, Hn = null, Gi = null;
  function Yi() {
    Gi = Hn = ha = null;
  }
  function Xi(e) {
    var t = ga.current;
    Se(ga), e._currentValue = t;
  }
  function Zi(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Un(e, t) {
    ha = e, Gi = Hn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (at = !0), e.firstContext = null);
  }
  function bt(e) {
    var t = e._currentValue;
    if (Gi !== e) if (e = { context: e, memoizedValue: t, next: null }, Hn === null) {
      if (ha === null) throw Error(s(308));
      Hn = e, ha.dependencies = { lanes: 0, firstContext: e };
    } else Hn = Hn.next = e;
    return t;
  }
  var gn = null;
  function Ji(e) {
    gn === null ? gn = [e] : gn.push(e);
  }
  function Lo(e, t, n, r) {
    var a = t.interleaved;
    return a === null ? (n.next = n, Ji(t)) : (n.next = a.next, a.next = n), t.interleaved = n, qt(e, r);
  }
  function qt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var en = !1;
  function el(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Mo(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function zt(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function tn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (ve & 2) !== 0) {
      var a = r.pending;
      return a === null ? t.next = t : (t.next = a.next, a.next = t), r.pending = t, qt(e, n);
    }
    return a = r.interleaved, a === null ? (t.next = t, Ji(r)) : (t.next = a.next, a.next = t), r.interleaved = t, qt(e, n);
  }
  function ya(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, fi(e, n);
    }
  }
  function To(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var a = null, i = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var l = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          i === null ? a = i = l : i = i.next = l, n = n.next;
        } while (n !== null);
        i === null ? a = i = t : i = i.next = t;
      } else a = i = t;
      n = { baseState: r.baseState, firstBaseUpdate: a, lastBaseUpdate: i, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function ba(e, t, n, r) {
    var a = e.updateQueue;
    en = !1;
    var i = a.firstBaseUpdate, l = a.lastBaseUpdate, u = a.shared.pending;
    if (u !== null) {
      a.shared.pending = null;
      var y = u, N = y.next;
      y.next = null, l === null ? i = N : l.next = N, l = y;
      var R = e.alternate;
      R !== null && (R = R.updateQueue, u = R.lastBaseUpdate, u !== l && (u === null ? R.firstBaseUpdate = N : u.next = N, R.lastBaseUpdate = y));
    }
    if (i !== null) {
      var A = a.baseState;
      l = 0, R = N = y = null, u = i;
      do {
        var I = u.lane, j = u.eventTime;
        if ((r & I) === I) {
          R !== null && (R = R.next = {
            eventTime: j,
            lane: 0,
            tag: u.tag,
            payload: u.payload,
            callback: u.callback,
            next: null
          });
          e: {
            var V = e, W = u;
            switch (I = t, j = n, W.tag) {
              case 1:
                if (V = W.payload, typeof V == "function") {
                  A = V.call(j, A, I);
                  break e;
                }
                A = V;
                break e;
              case 3:
                V.flags = V.flags & -65537 | 128;
              case 0:
                if (V = W.payload, I = typeof V == "function" ? V.call(j, A, I) : V, I == null) break e;
                A = F({}, A, I);
                break e;
              case 2:
                en = !0;
            }
          }
          u.callback !== null && u.lane !== 0 && (e.flags |= 64, I = a.effects, I === null ? a.effects = [u] : I.push(u));
        } else j = { eventTime: j, lane: I, tag: u.tag, payload: u.payload, callback: u.callback, next: null }, R === null ? (N = R = j, y = A) : R = R.next = j, l |= I;
        if (u = u.next, u === null) {
          if (u = a.shared.pending, u === null) break;
          I = u, u = I.next, I.next = null, a.lastBaseUpdate = I, a.shared.pending = null;
        }
      } while (!0);
      if (R === null && (y = A), a.baseState = y, a.firstBaseUpdate = N, a.lastBaseUpdate = R, t = a.shared.interleaved, t !== null) {
        a = t;
        do
          l |= a.lane, a = a.next;
        while (a !== t);
      } else i === null && (a.shared.lanes = 0);
      bn |= l, e.lanes = l, e.memoizedState = A;
    }
  }
  function Io(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], a = r.callback;
      if (a !== null) {
        if (r.callback = null, r = n, typeof a != "function") throw Error(s(191, a));
        a.call(r);
      }
    }
  }
  var Sr = {}, Tt = Xt(Sr), Er = Xt(Sr), xr = Xt(Sr);
  function hn(e) {
    if (e === Sr) throw Error(s(174));
    return e;
  }
  function tl(e, t) {
    switch (_e(xr, t), _e(Er, e), _e(Tt, Sr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : ni(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = ni(t, e);
    }
    Se(Tt), _e(Tt, t);
  }
  function Vn() {
    Se(Tt), Se(Er), Se(xr);
  }
  function Ro(e) {
    hn(xr.current);
    var t = hn(Tt.current), n = ni(t, e.type);
    t !== n && (_e(Er, e), _e(Tt, n));
  }
  function nl(e) {
    Er.current === e && (Se(Tt), Se(Er));
  }
  var Pe = Xt(0);
  function ka(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var rl = [];
  function al() {
    for (var e = 0; e < rl.length; e++) rl[e]._workInProgressVersionPrimary = null;
    rl.length = 0;
  }
  var wa = se.ReactCurrentDispatcher, il = se.ReactCurrentBatchConfig, yn = 0, Ne = null, qe = null, je = null, _a = !1, Cr = !1, Pr = 0, Pu = 0;
  function Ye() {
    throw Error(s(321));
  }
  function ll(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!St(e[n], t[n])) return !1;
    return !0;
  }
  function sl(e, t, n, r, a, i) {
    if (yn = i, Ne = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, wa.current = e === null || e.memoizedState === null ? Tu : Iu, e = n(r, a), Cr) {
      i = 0;
      do {
        if (Cr = !1, Pr = 0, 25 <= i) throw Error(s(301));
        i += 1, je = qe = null, t.updateQueue = null, wa.current = Ru, e = n(r, a);
      } while (Cr);
    }
    if (wa.current = Ea, t = qe !== null && qe.next !== null, yn = 0, je = qe = Ne = null, _a = !1, t) throw Error(s(300));
    return e;
  }
  function ol() {
    var e = Pr !== 0;
    return Pr = 0, e;
  }
  function It() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return je === null ? Ne.memoizedState = je = e : je = je.next = e, je;
  }
  function kt() {
    if (qe === null) {
      var e = Ne.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = qe.next;
    var t = je === null ? Ne.memoizedState : je.next;
    if (t !== null) je = t, qe = e;
    else {
      if (e === null) throw Error(s(310));
      qe = e, e = { memoizedState: qe.memoizedState, baseState: qe.baseState, baseQueue: qe.baseQueue, queue: qe.queue, next: null }, je === null ? Ne.memoizedState = je = e : je = je.next = e;
    }
    return je;
  }
  function Nr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function cl(e) {
    var t = kt(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = qe, a = r.baseQueue, i = n.pending;
    if (i !== null) {
      if (a !== null) {
        var l = a.next;
        a.next = i.next, i.next = l;
      }
      r.baseQueue = a = i, n.pending = null;
    }
    if (a !== null) {
      i = a.next, r = r.baseState;
      var u = l = null, y = null, N = i;
      do {
        var R = N.lane;
        if ((yn & R) === R) y !== null && (y = y.next = { lane: 0, action: N.action, hasEagerState: N.hasEagerState, eagerState: N.eagerState, next: null }), r = N.hasEagerState ? N.eagerState : e(r, N.action);
        else {
          var A = {
            lane: R,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null
          };
          y === null ? (u = y = A, l = r) : y = y.next = A, Ne.lanes |= R, bn |= R;
        }
        N = N.next;
      } while (N !== null && N !== i);
      y === null ? l = r : y.next = u, St(r, t.memoizedState) || (at = !0), t.memoizedState = r, t.baseState = l, t.baseQueue = y, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      a = e;
      do
        i = a.lane, Ne.lanes |= i, bn |= i, a = a.next;
      while (a !== e);
    } else a === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function dl(e) {
    var t = kt(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, a = n.pending, i = t.memoizedState;
    if (a !== null) {
      n.pending = null;
      var l = a = a.next;
      do
        i = e(i, l.action), l = l.next;
      while (l !== a);
      St(i, t.memoizedState) || (at = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
    }
    return [i, r];
  }
  function Ao() {
  }
  function Do(e, t) {
    var n = Ne, r = kt(), a = t(), i = !St(r.memoizedState, a);
    if (i && (r.memoizedState = a, at = !0), r = r.queue, ul(qo.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || je !== null && je.memoizedState.tag & 1) {
      if (n.flags |= 2048, Lr(9, Bo.bind(null, n, r, a, t), void 0, null), He === null) throw Error(s(349));
      (yn & 30) !== 0 || Oo(n, t, a);
    }
    return a;
  }
  function Oo(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Ne.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Ne.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Bo(e, t, n, r) {
    t.value = n, t.getSnapshot = r, zo(t) && Fo(e);
  }
  function qo(e, t, n) {
    return n(function() {
      zo(t) && Fo(e);
    });
  }
  function zo(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !St(e, n);
    } catch {
      return !0;
    }
  }
  function Fo(e) {
    var t = qt(e, 1);
    t !== null && Nt(t, e, 1, -1);
  }
  function jo(e) {
    var t = It();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Nr, lastRenderedState: e }, t.queue = e, e = e.dispatch = Mu.bind(null, Ne, e), [t.memoizedState, e];
  }
  function Lr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Ne.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Ne.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Ho() {
    return kt().memoizedState;
  }
  function $a(e, t, n, r) {
    var a = It();
    Ne.flags |= e, a.memoizedState = Lr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function Sa(e, t, n, r) {
    var a = kt();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (qe !== null) {
      var l = qe.memoizedState;
      if (i = l.destroy, r !== null && ll(r, l.deps)) {
        a.memoizedState = Lr(t, n, i, r);
        return;
      }
    }
    Ne.flags |= e, a.memoizedState = Lr(1 | t, n, i, r);
  }
  function Uo(e, t) {
    return $a(8390656, 8, e, t);
  }
  function ul(e, t) {
    return Sa(2048, 8, e, t);
  }
  function Vo(e, t) {
    return Sa(4, 2, e, t);
  }
  function Wo(e, t) {
    return Sa(4, 4, e, t);
  }
  function Qo(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Ko(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Sa(4, 4, Qo.bind(null, t, e), n);
  }
  function pl() {
  }
  function Go(e, t) {
    var n = kt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && ll(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Yo(e, t) {
    var n = kt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && ll(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Xo(e, t, n) {
    return (yn & 21) === 0 ? (e.baseState && (e.baseState = !1, at = !0), e.memoizedState = n) : (St(n, t) || (n = xs(), Ne.lanes |= n, bn |= n, e.baseState = !0), t);
  }
  function Nu(e, t) {
    var n = be;
    be = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = il.transition;
    il.transition = {};
    try {
      e(!1), t();
    } finally {
      be = n, il.transition = r;
    }
  }
  function Zo() {
    return kt().memoizedState;
  }
  function Lu(e, t, n) {
    var r = ln(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Jo(e)) ec(t, n);
    else if (n = Lo(e, t, n, r), n !== null) {
      var a = tt();
      Nt(n, e, r, a), tc(n, t, r);
    }
  }
  function Mu(e, t, n) {
    var r = ln(e), a = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Jo(e)) ec(t, a);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
        var l = t.lastRenderedState, u = i(l, n);
        if (a.hasEagerState = !0, a.eagerState = u, St(u, l)) {
          var y = t.interleaved;
          y === null ? (a.next = a, Ji(t)) : (a.next = y.next, y.next = a), t.interleaved = a;
          return;
        }
      } catch {
      } finally {
      }
      n = Lo(e, t, a, r), n !== null && (a = tt(), Nt(n, e, r, a), tc(n, t, r));
    }
  }
  function Jo(e) {
    var t = e.alternate;
    return e === Ne || t !== null && t === Ne;
  }
  function ec(e, t) {
    Cr = _a = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function tc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, fi(e, n);
    }
  }
  var Ea = { readContext: bt, useCallback: Ye, useContext: Ye, useEffect: Ye, useImperativeHandle: Ye, useInsertionEffect: Ye, useLayoutEffect: Ye, useMemo: Ye, useReducer: Ye, useRef: Ye, useState: Ye, useDebugValue: Ye, useDeferredValue: Ye, useTransition: Ye, useMutableSource: Ye, useSyncExternalStore: Ye, useId: Ye, unstable_isNewReconciler: !1 }, Tu = { readContext: bt, useCallback: function(e, t) {
    return It().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: bt, useEffect: Uo, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, $a(
      4194308,
      4,
      Qo.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return $a(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return $a(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = It();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = It();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Lu.bind(null, Ne, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = It();
    return e = { current: e }, t.memoizedState = e;
  }, useState: jo, useDebugValue: pl, useDeferredValue: function(e) {
    return It().memoizedState = e;
  }, useTransition: function() {
    var e = jo(!1), t = e[0];
    return e = Nu.bind(null, e[1]), It().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = Ne, a = It();
    if (xe) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else {
      if (n = t(), He === null) throw Error(s(349));
      (yn & 30) !== 0 || Oo(r, t, n);
    }
    a.memoizedState = n;
    var i = { value: n, getSnapshot: t };
    return a.queue = i, Uo(qo.bind(
      null,
      r,
      i,
      e
    ), [e]), r.flags |= 2048, Lr(9, Bo.bind(null, r, i, n, t), void 0, null), n;
  }, useId: function() {
    var e = It(), t = He.identifierPrefix;
    if (xe) {
      var n = Bt, r = Ot;
      n = (r & ~(1 << 32 - $t(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Pr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Pu++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Iu = {
    readContext: bt,
    useCallback: Go,
    useContext: bt,
    useEffect: ul,
    useImperativeHandle: Ko,
    useInsertionEffect: Vo,
    useLayoutEffect: Wo,
    useMemo: Yo,
    useReducer: cl,
    useRef: Ho,
    useState: function() {
      return cl(Nr);
    },
    useDebugValue: pl,
    useDeferredValue: function(e) {
      var t = kt();
      return Xo(t, qe.memoizedState, e);
    },
    useTransition: function() {
      var e = cl(Nr)[0], t = kt().memoizedState;
      return [e, t];
    },
    useMutableSource: Ao,
    useSyncExternalStore: Do,
    useId: Zo,
    unstable_isNewReconciler: !1
  }, Ru = { readContext: bt, useCallback: Go, useContext: bt, useEffect: ul, useImperativeHandle: Ko, useInsertionEffect: Vo, useLayoutEffect: Wo, useMemo: Yo, useReducer: dl, useRef: Ho, useState: function() {
    return dl(Nr);
  }, useDebugValue: pl, useDeferredValue: function(e) {
    var t = kt();
    return qe === null ? t.memoizedState = e : Xo(t, qe.memoizedState, e);
  }, useTransition: function() {
    var e = dl(Nr)[0], t = kt().memoizedState;
    return [e, t];
  }, useMutableSource: Ao, useSyncExternalStore: Do, useId: Zo, unstable_isNewReconciler: !1 };
  function xt(e, t) {
    if (e && e.defaultProps) {
      t = F({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function ml(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : F({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var xa = { isMounted: function(e) {
    return (e = e._reactInternals) ? un(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = tt(), a = ln(e), i = zt(r, a);
    i.payload = t, n != null && (i.callback = n), t = tn(e, i, a), t !== null && (Nt(t, e, a, r), ya(t, e, a));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = tt(), a = ln(e), i = zt(r, a);
    i.tag = 1, i.payload = t, n != null && (i.callback = n), t = tn(e, i, a), t !== null && (Nt(t, e, a, r), ya(t, e, a));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = tt(), r = ln(e), a = zt(n, r);
    a.tag = 2, t != null && (a.callback = t), t = tn(e, a, r), t !== null && (Nt(t, e, r, n), ya(t, e, r));
  } };
  function nc(e, t, n, r, a, i, l) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, l) : t.prototype && t.prototype.isPureReactComponent ? !gr(n, r) || !gr(a, i) : !0;
  }
  function rc(e, t, n) {
    var r = !1, a = Zt, i = t.contextType;
    return typeof i == "object" && i !== null ? i = bt(i) : (a = rt(t) ? mn : Ge.current, r = t.contextTypes, i = (r = r != null) ? Bn(e, a) : Zt), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = xa, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = a, e.__reactInternalMemoizedMaskedChildContext = i), t;
  }
  function ac(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && xa.enqueueReplaceState(t, t.state, null);
  }
  function fl(e, t, n, r) {
    var a = e.stateNode;
    a.props = n, a.state = e.memoizedState, a.refs = {}, el(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? a.context = bt(i) : (i = rt(t) ? mn : Ge.current, a.context = Bn(e, i)), a.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (ml(e, t, i, n), a.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (t = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), t !== a.state && xa.enqueueReplaceState(a, a.state, null), ba(e, n, a, r), a.state = e.memoizedState), typeof a.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Wn(e, t) {
    try {
      var n = "", r = t;
      do
        n += me(r), r = r.return;
      while (r);
      var a = n;
    } catch (i) {
      a = `
Error generating stack: ` + i.message + `
` + i.stack;
    }
    return { value: e, source: t, stack: a, digest: null };
  }
  function vl(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function gl(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Au = typeof WeakMap == "function" ? WeakMap : Map;
  function ic(e, t, n) {
    n = zt(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Ia || (Ia = !0, Ml = r), gl(e, t);
    }, n;
  }
  function lc(e, t, n) {
    n = zt(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var a = t.value;
      n.payload = function() {
        return r(a);
      }, n.callback = function() {
        gl(e, t);
      };
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
      gl(e, t), typeof r != "function" && (rn === null ? rn = /* @__PURE__ */ new Set([this]) : rn.add(this));
      var l = t.stack;
      this.componentDidCatch(t.value, { componentStack: l !== null ? l : "" });
    }), n;
  }
  function sc(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Au();
      var a = /* @__PURE__ */ new Set();
      r.set(t, a);
    } else a = r.get(t), a === void 0 && (a = /* @__PURE__ */ new Set(), r.set(t, a));
    a.has(n) || (a.add(n), e = Gu.bind(null, e, t, n), t.then(e, e));
  }
  function oc(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function cc(e, t, n, r, a) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = zt(-1, 1), t.tag = 2, tn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = a, e);
  }
  var Du = se.ReactCurrentOwner, at = !1;
  function et(e, t, n, r) {
    t.child = e === null ? No(t, null, n, r) : jn(t, e.child, n, r);
  }
  function dc(e, t, n, r, a) {
    n = n.render;
    var i = t.ref;
    return Un(t, a), r = sl(e, t, n, r, i, a), n = ol(), e !== null && !at ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, Ft(e, t, a)) : (xe && n && Ui(t), t.flags |= 1, et(e, t, r, a), t.child);
  }
  function uc(e, t, n, r, a) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" && !Bl(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, pc(e, t, i, r, a)) : (e = qa(n.type, null, r, t, t.mode, a), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, (e.lanes & a) === 0) {
      var l = i.memoizedProps;
      if (n = n.compare, n = n !== null ? n : gr, n(l, r) && e.ref === t.ref) return Ft(e, t, a);
    }
    return t.flags |= 1, e = on(i, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function pc(e, t, n, r, a) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (gr(i, r) && e.ref === t.ref) if (at = !1, t.pendingProps = r = i, (e.lanes & a) !== 0) (e.flags & 131072) !== 0 && (at = !0);
      else return t.lanes = e.lanes, Ft(e, t, a);
    }
    return hl(e, t, n, r, a);
  }
  function mc(e, t, n) {
    var r = t.pendingProps, a = r.children, i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, _e(Kn, ft), ft |= n;
    else {
      if ((n & 1073741824) === 0) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, _e(Kn, ft), ft |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, _e(Kn, ft), ft |= r;
    }
    else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, _e(Kn, ft), ft |= r;
    return et(e, t, a, n), t.child;
  }
  function fc(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function hl(e, t, n, r, a) {
    var i = rt(n) ? mn : Ge.current;
    return i = Bn(t, i), Un(t, a), n = sl(e, t, n, r, i, a), r = ol(), e !== null && !at ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, Ft(e, t, a)) : (xe && r && Ui(t), t.flags |= 1, et(e, t, n, a), t.child);
  }
  function vc(e, t, n, r, a) {
    if (rt(n)) {
      var i = !0;
      da(t);
    } else i = !1;
    if (Un(t, a), t.stateNode === null) Pa(e, t), rc(t, n, r), fl(t, n, r, a), r = !0;
    else if (e === null) {
      var l = t.stateNode, u = t.memoizedProps;
      l.props = u;
      var y = l.context, N = n.contextType;
      typeof N == "object" && N !== null ? N = bt(N) : (N = rt(n) ? mn : Ge.current, N = Bn(t, N));
      var R = n.getDerivedStateFromProps, A = typeof R == "function" || typeof l.getSnapshotBeforeUpdate == "function";
      A || typeof l.UNSAFE_componentWillReceiveProps != "function" && typeof l.componentWillReceiveProps != "function" || (u !== r || y !== N) && ac(t, l, r, N), en = !1;
      var I = t.memoizedState;
      l.state = I, ba(t, r, l, a), y = t.memoizedState, u !== r || I !== y || nt.current || en ? (typeof R == "function" && (ml(t, n, R, r), y = t.memoizedState), (u = en || nc(t, n, u, r, I, y, N)) ? (A || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount()), typeof l.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof l.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = y), l.props = r, l.state = y, l.context = N, r = u) : (typeof l.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      l = t.stateNode, Mo(e, t), u = t.memoizedProps, N = t.type === t.elementType ? u : xt(t.type, u), l.props = N, A = t.pendingProps, I = l.context, y = n.contextType, typeof y == "object" && y !== null ? y = bt(y) : (y = rt(n) ? mn : Ge.current, y = Bn(t, y));
      var j = n.getDerivedStateFromProps;
      (R = typeof j == "function" || typeof l.getSnapshotBeforeUpdate == "function") || typeof l.UNSAFE_componentWillReceiveProps != "function" && typeof l.componentWillReceiveProps != "function" || (u !== A || I !== y) && ac(t, l, r, y), en = !1, I = t.memoizedState, l.state = I, ba(t, r, l, a);
      var V = t.memoizedState;
      u !== A || I !== V || nt.current || en ? (typeof j == "function" && (ml(t, n, j, r), V = t.memoizedState), (N = en || nc(t, n, N, r, I, V, y) || !1) ? (R || typeof l.UNSAFE_componentWillUpdate != "function" && typeof l.componentWillUpdate != "function" || (typeof l.componentWillUpdate == "function" && l.componentWillUpdate(r, V, y), typeof l.UNSAFE_componentWillUpdate == "function" && l.UNSAFE_componentWillUpdate(r, V, y)), typeof l.componentDidUpdate == "function" && (t.flags |= 4), typeof l.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof l.componentDidUpdate != "function" || u === e.memoizedProps && I === e.memoizedState || (t.flags |= 4), typeof l.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && I === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = V), l.props = r, l.state = V, l.context = y, r = N) : (typeof l.componentDidUpdate != "function" || u === e.memoizedProps && I === e.memoizedState || (t.flags |= 4), typeof l.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && I === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return yl(e, t, n, r, i, a);
  }
  function yl(e, t, n, r, a, i) {
    fc(e, t);
    var l = (t.flags & 128) !== 0;
    if (!r && !l) return a && ko(t, n, !1), Ft(e, t, i);
    r = t.stateNode, Du.current = t;
    var u = l && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && l ? (t.child = jn(t, e.child, null, i), t.child = jn(t, null, u, i)) : et(e, t, u, i), t.memoizedState = r.state, a && ko(t, n, !0), t.child;
  }
  function gc(e) {
    var t = e.stateNode;
    t.pendingContext ? yo(e, t.pendingContext, t.pendingContext !== t.context) : t.context && yo(e, t.context, !1), tl(e, t.containerInfo);
  }
  function hc(e, t, n, r, a) {
    return Fn(), Ki(a), t.flags |= 256, et(e, t, n, r), t.child;
  }
  var bl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function kl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function yc(e, t, n) {
    var r = t.pendingProps, a = Pe.current, i = !1, l = (t.flags & 128) !== 0, u;
    if ((u = l) || (u = e !== null && e.memoizedState === null ? !1 : (a & 2) !== 0), u ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (a |= 1), _e(Pe, a & 1), e === null)
      return Qi(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (l = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, l = { mode: "hidden", children: l }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = l) : i = za(l, r, 0, null), e = $n(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = kl(n), t.memoizedState = bl, e) : wl(t, l));
    if (a = e.memoizedState, a !== null && (u = a.dehydrated, u !== null)) return Ou(e, t, l, r, u, a, n);
    if (i) {
      i = r.fallback, l = t.mode, a = e.child, u = a.sibling;
      var y = { mode: "hidden", children: r.children };
      return (l & 1) === 0 && t.child !== a ? (r = t.child, r.childLanes = 0, r.pendingProps = y, t.deletions = null) : (r = on(a, y), r.subtreeFlags = a.subtreeFlags & 14680064), u !== null ? i = on(u, i) : (i = $n(i, l, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, l = e.child.memoizedState, l = l === null ? kl(n) : { baseLanes: l.baseLanes | n, cachePool: null, transitions: l.transitions }, i.memoizedState = l, i.childLanes = e.childLanes & ~n, t.memoizedState = bl, r;
    }
    return i = e.child, e = i.sibling, r = on(i, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function wl(e, t) {
    return t = za({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Ca(e, t, n, r) {
    return r !== null && Ki(r), jn(t, e.child, null, n), e = wl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Ou(e, t, n, r, a, i, l) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = vl(Error(s(422))), Ca(e, t, l, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, a = t.mode, r = za({ mode: "visible", children: r.children }, a, 0, null), i = $n(i, a, l, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, (t.mode & 1) !== 0 && jn(t, e.child, null, l), t.child.memoizedState = kl(l), t.memoizedState = bl, i);
    if ((t.mode & 1) === 0) return Ca(e, t, l, null);
    if (a.data === "$!") {
      if (r = a.nextSibling && a.nextSibling.dataset, r) var u = r.dgst;
      return r = u, i = Error(s(419)), r = vl(i, r, void 0), Ca(e, t, l, r);
    }
    if (u = (l & e.childLanes) !== 0, at || u) {
      if (r = He, r !== null) {
        switch (l & -l) {
          case 4:
            a = 2;
            break;
          case 16:
            a = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            a = 32;
            break;
          case 536870912:
            a = 268435456;
            break;
          default:
            a = 0;
        }
        a = (a & (r.suspendedLanes | l)) !== 0 ? 0 : a, a !== 0 && a !== i.retryLane && (i.retryLane = a, qt(e, a), Nt(r, e, a, -1));
      }
      return Ol(), r = vl(Error(s(421))), Ca(e, t, l, r);
    }
    return a.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Yu.bind(null, e), a._reactRetry = t, null) : (e = i.treeContext, mt = Yt(a.nextSibling), pt = t, xe = !0, Et = null, e !== null && (ht[yt++] = Ot, ht[yt++] = Bt, ht[yt++] = fn, Ot = e.id, Bt = e.overflow, fn = t), t = wl(t, r.children), t.flags |= 4096, t);
  }
  function bc(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Zi(e.return, t, n);
  }
  function _l(e, t, n, r, a) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: a } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = a);
  }
  function kc(e, t, n) {
    var r = t.pendingProps, a = r.revealOrder, i = r.tail;
    if (et(e, t, r.children, n), r = Pe.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && bc(e, n, t);
        else if (e.tag === 19) bc(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      r &= 1;
    }
    if (_e(Pe, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (a) {
      case "forwards":
        for (n = t.child, a = null; n !== null; ) e = n.alternate, e !== null && ka(e) === null && (a = n), n = n.sibling;
        n = a, n === null ? (a = t.child, t.child = null) : (a = n.sibling, n.sibling = null), _l(t, !1, a, n, i);
        break;
      case "backwards":
        for (n = null, a = t.child, t.child = null; a !== null; ) {
          if (e = a.alternate, e !== null && ka(e) === null) {
            t.child = a;
            break;
          }
          e = a.sibling, a.sibling = n, n = a, a = e;
        }
        _l(t, !0, n, null, i);
        break;
      case "together":
        _l(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Pa(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Ft(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), bn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, n = on(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = on(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Bu(e, t, n) {
    switch (t.tag) {
      case 3:
        gc(t), Fn();
        break;
      case 5:
        Ro(t);
        break;
      case 1:
        rt(t.type) && da(t);
        break;
      case 4:
        tl(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, a = t.memoizedProps.value;
        _e(ga, r._currentValue), r._currentValue = a;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (_e(Pe, Pe.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? yc(e, t, n) : (_e(Pe, Pe.current & 1), e = Ft(e, t, n), e !== null ? e.sibling : null);
        _e(Pe, Pe.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return kc(e, t, n);
          t.flags |= 128;
        }
        if (a = t.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), _e(Pe, Pe.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, mc(e, t, n);
    }
    return Ft(e, t, n);
  }
  var wc, $l, _c, $c;
  wc = function(e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
  }, $l = function() {
  }, _c = function(e, t, n, r) {
    var a = e.memoizedProps;
    if (a !== r) {
      e = t.stateNode, hn(Tt.current);
      var i = null;
      switch (n) {
        case "input":
          a = Za(e, a), r = Za(e, r), i = [];
          break;
        case "select":
          a = F({}, a, { value: void 0 }), r = F({}, r, { value: void 0 }), i = [];
          break;
        case "textarea":
          a = ti(e, a), r = ti(e, r), i = [];
          break;
        default:
          typeof a.onClick != "function" && typeof r.onClick == "function" && (e.onclick = sa);
      }
      ri(n, r);
      var l;
      n = null;
      for (N in a) if (!r.hasOwnProperty(N) && a.hasOwnProperty(N) && a[N] != null) if (N === "style") {
        var u = a[N];
        for (l in u) u.hasOwnProperty(l) && (n || (n = {}), n[l] = "");
      } else N !== "dangerouslySetInnerHTML" && N !== "children" && N !== "suppressContentEditableWarning" && N !== "suppressHydrationWarning" && N !== "autoFocus" && (p.hasOwnProperty(N) ? i || (i = []) : (i = i || []).push(N, null));
      for (N in r) {
        var y = r[N];
        if (u = a != null ? a[N] : void 0, r.hasOwnProperty(N) && y !== u && (y != null || u != null)) if (N === "style") if (u) {
          for (l in u) !u.hasOwnProperty(l) || y && y.hasOwnProperty(l) || (n || (n = {}), n[l] = "");
          for (l in y) y.hasOwnProperty(l) && u[l] !== y[l] && (n || (n = {}), n[l] = y[l]);
        } else n || (i || (i = []), i.push(
          N,
          n
        )), n = y;
        else N === "dangerouslySetInnerHTML" ? (y = y ? y.__html : void 0, u = u ? u.__html : void 0, y != null && u !== y && (i = i || []).push(N, y)) : N === "children" ? typeof y != "string" && typeof y != "number" || (i = i || []).push(N, "" + y) : N !== "suppressContentEditableWarning" && N !== "suppressHydrationWarning" && (p.hasOwnProperty(N) ? (y != null && N === "onScroll" && $e("scroll", e), i || u === y || (i = [])) : (i = i || []).push(N, y));
      }
      n && (i = i || []).push("style", n);
      var N = i;
      (t.updateQueue = N) && (t.flags |= 4);
    }
  }, $c = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Mr(e, t) {
    if (!xe) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
  }
  function Xe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var a = e.child; a !== null; ) n |= a.lanes | a.childLanes, r |= a.subtreeFlags & 14680064, r |= a.flags & 14680064, a.return = e, a = a.sibling;
    else for (a = e.child; a !== null; ) n |= a.lanes | a.childLanes, r |= a.subtreeFlags, r |= a.flags, a.return = e, a = a.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function qu(e, t, n) {
    var r = t.pendingProps;
    switch (Vi(t), t.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Xe(t), null;
      case 1:
        return rt(t.type) && ca(), Xe(t), null;
      case 3:
        return r = t.stateNode, Vn(), Se(nt), Se(Ge), al(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (fa(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Et !== null && (Rl(Et), Et = null))), $l(e, t), Xe(t), null;
      case 5:
        nl(t);
        var a = hn(xr.current);
        if (n = t.type, e !== null && t.stateNode != null) _c(e, t, n, r, a), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(s(166));
            return Xe(t), null;
          }
          if (e = hn(Tt.current), fa(t)) {
            r = t.stateNode, n = t.type;
            var i = t.memoizedProps;
            switch (r[Mt] = t, r[wr] = i, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                $e("cancel", r), $e("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                $e("load", r);
                break;
              case "video":
              case "audio":
                for (a = 0; a < yr.length; a++) $e(yr[a], r);
                break;
              case "source":
                $e("error", r);
                break;
              case "img":
              case "image":
              case "link":
                $e(
                  "error",
                  r
                ), $e("load", r);
                break;
              case "details":
                $e("toggle", r);
                break;
              case "input":
                ns(r, i), $e("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!i.multiple }, $e("invalid", r);
                break;
              case "textarea":
                is(r, i), $e("invalid", r);
            }
            ri(n, i), a = null;
            for (var l in i) if (i.hasOwnProperty(l)) {
              var u = i[l];
              l === "children" ? typeof u == "string" ? r.textContent !== u && (i.suppressHydrationWarning !== !0 && la(r.textContent, u, e), a = ["children", u]) : typeof u == "number" && r.textContent !== "" + u && (i.suppressHydrationWarning !== !0 && la(
                r.textContent,
                u,
                e
              ), a = ["children", "" + u]) : p.hasOwnProperty(l) && u != null && l === "onScroll" && $e("scroll", r);
            }
            switch (n) {
              case "input":
                Or(r), as(r, i, !0);
                break;
              case "textarea":
                Or(r), ss(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = sa);
            }
            r = a, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            l = a.nodeType === 9 ? a : a.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = os(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = l.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = l.createElement(n, { is: r.is }) : (e = l.createElement(n), n === "select" && (l = e, r.multiple ? l.multiple = !0 : r.size && (l.size = r.size))) : e = l.createElementNS(e, n), e[Mt] = t, e[wr] = r, wc(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (l = ai(n, r), n) {
                case "dialog":
                  $e("cancel", e), $e("close", e), a = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  $e("load", e), a = r;
                  break;
                case "video":
                case "audio":
                  for (a = 0; a < yr.length; a++) $e(yr[a], e);
                  a = r;
                  break;
                case "source":
                  $e("error", e), a = r;
                  break;
                case "img":
                case "image":
                case "link":
                  $e(
                    "error",
                    e
                  ), $e("load", e), a = r;
                  break;
                case "details":
                  $e("toggle", e), a = r;
                  break;
                case "input":
                  ns(e, r), a = Za(e, r), $e("invalid", e);
                  break;
                case "option":
                  a = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, a = F({}, r, { value: void 0 }), $e("invalid", e);
                  break;
                case "textarea":
                  is(e, r), a = ti(e, r), $e("invalid", e);
                  break;
                default:
                  a = r;
              }
              ri(n, a), u = a;
              for (i in u) if (u.hasOwnProperty(i)) {
                var y = u[i];
                i === "style" ? us(e, y) : i === "dangerouslySetInnerHTML" ? (y = y ? y.__html : void 0, y != null && cs(e, y)) : i === "children" ? typeof y == "string" ? (n !== "textarea" || y !== "") && Jn(e, y) : typeof y == "number" && Jn(e, "" + y) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (p.hasOwnProperty(i) ? y != null && i === "onScroll" && $e("scroll", e) : y != null && B(e, i, y, l));
              }
              switch (n) {
                case "input":
                  Or(e), as(e, r, !1);
                  break;
                case "textarea":
                  Or(e), ss(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + ye(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, i = r.value, i != null ? xn(e, !!r.multiple, i, !1) : r.defaultValue != null && xn(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof a.onClick == "function" && (e.onclick = sa);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return Xe(t), null;
      case 6:
        if (e && t.stateNode != null) $c(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(s(166));
          if (n = hn(xr.current), hn(Tt.current), fa(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Mt] = t, (i = r.nodeValue !== n) && (e = pt, e !== null)) switch (e.tag) {
              case 3:
                la(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && la(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            i && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Mt] = t, t.stateNode = r;
        }
        return Xe(t), null;
      case 13:
        if (Se(Pe), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (xe && mt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) xo(), Fn(), t.flags |= 98560, i = !1;
          else if (i = fa(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(s(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(s(317));
              i[Mt] = t;
            } else Fn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Xe(t), i = !1;
          } else Et !== null && (Rl(Et), Et = null), i = !0;
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Pe.current & 1) !== 0 ? ze === 0 && (ze = 3) : Ol())), t.updateQueue !== null && (t.flags |= 4), Xe(t), null);
      case 4:
        return Vn(), $l(e, t), e === null && br(t.stateNode.containerInfo), Xe(t), null;
      case 10:
        return Xi(t.type._context), Xe(t), null;
      case 17:
        return rt(t.type) && ca(), Xe(t), null;
      case 19:
        if (Se(Pe), i = t.memoizedState, i === null) return Xe(t), null;
        if (r = (t.flags & 128) !== 0, l = i.rendering, l === null) if (r) Mr(i, !1);
        else {
          if (ze !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (l = ka(e), l !== null) {
              for (t.flags |= 128, Mr(i, !1), r = l.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) i = n, e = r, i.flags &= 14680066, l = i.alternate, l === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = l.childLanes, i.lanes = l.lanes, i.child = l.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = l.memoizedProps, i.memoizedState = l.memoizedState, i.updateQueue = l.updateQueue, i.type = l.type, e = l.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return _e(Pe, Pe.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          i.tail !== null && Ie() > Gn && (t.flags |= 128, r = !0, Mr(i, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = ka(l), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Mr(i, !0), i.tail === null && i.tailMode === "hidden" && !l.alternate && !xe) return Xe(t), null;
          } else 2 * Ie() - i.renderingStartTime > Gn && n !== 1073741824 && (t.flags |= 128, r = !0, Mr(i, !1), t.lanes = 4194304);
          i.isBackwards ? (l.sibling = t.child, t.child = l) : (n = i.last, n !== null ? n.sibling = l : t.child = l, i.last = l);
        }
        return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = Ie(), t.sibling = null, n = Pe.current, _e(Pe, r ? n & 1 | 2 : n & 1), t) : (Xe(t), null);
      case 22:
      case 23:
        return Dl(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (ft & 1073741824) !== 0 && (Xe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Xe(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function zu(e, t) {
    switch (Vi(t), t.tag) {
      case 1:
        return rt(t.type) && ca(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Vn(), Se(nt), Se(Ge), al(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return nl(t), null;
      case 13:
        if (Se(Pe), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          Fn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Se(Pe), null;
      case 4:
        return Vn(), null;
      case 10:
        return Xi(t.type._context), null;
      case 22:
      case 23:
        return Dl(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Na = !1, Ze = !1, Fu = typeof WeakSet == "function" ? WeakSet : Set, U = null;
  function Qn(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Le(e, t, r);
    }
    else n.current = null;
  }
  function Sl(e, t, n) {
    try {
      n();
    } catch (r) {
      Le(e, t, r);
    }
  }
  var Sc = !1;
  function ju(e, t) {
    if (Di = Gr, e = to(), Pi(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var a = r.anchorOffset, i = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, i.nodeType;
          } catch {
            n = null;
            break e;
          }
          var l = 0, u = -1, y = -1, N = 0, R = 0, A = e, I = null;
          t: for (; ; ) {
            for (var j; A !== n || a !== 0 && A.nodeType !== 3 || (u = l + a), A !== i || r !== 0 && A.nodeType !== 3 || (y = l + r), A.nodeType === 3 && (l += A.nodeValue.length), (j = A.firstChild) !== null; )
              I = A, A = j;
            for (; ; ) {
              if (A === e) break t;
              if (I === n && ++N === a && (u = l), I === i && ++R === r && (y = l), (j = A.nextSibling) !== null) break;
              A = I, I = A.parentNode;
            }
            A = j;
          }
          n = u === -1 || y === -1 ? null : { start: u, end: y };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Oi = { focusedElem: e, selectionRange: n }, Gr = !1, U = t; U !== null; ) if (t = U, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, U = e;
    else for (; U !== null; ) {
      t = U;
      try {
        var V = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (V !== null) {
              var W = V.memoizedProps, Re = V.memoizedState, x = t.stateNode, b = x.getSnapshotBeforeUpdate(t.elementType === t.type ? W : xt(t.type, W), Re);
              x.__reactInternalSnapshotBeforeUpdate = b;
            }
            break;
          case 3:
            var P = t.stateNode.containerInfo;
            P.nodeType === 1 ? P.textContent = "" : P.nodeType === 9 && P.documentElement && P.removeChild(P.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(s(163));
        }
      } catch (O) {
        Le(t, t.return, O);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, U = e;
        break;
      }
      U = t.return;
    }
    return V = Sc, Sc = !1, V;
  }
  function Tr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var a = r = r.next;
      do {
        if ((a.tag & e) === e) {
          var i = a.destroy;
          a.destroy = void 0, i !== void 0 && Sl(t, n, i);
        }
        a = a.next;
      } while (a !== r);
    }
  }
  function La(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function El(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function Ec(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Ec(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Mt], delete t[wr], delete t[Fi], delete t[Su], delete t[Eu])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function xc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Cc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || xc(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function xl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = sa));
    else if (r !== 4 && (e = e.child, e !== null)) for (xl(e, t, n), e = e.sibling; e !== null; ) xl(e, t, n), e = e.sibling;
  }
  function Cl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (Cl(e, t, n), e = e.sibling; e !== null; ) Cl(e, t, n), e = e.sibling;
  }
  var Qe = null, Ct = !1;
  function nn(e, t, n) {
    for (n = n.child; n !== null; ) Pc(e, t, n), n = n.sibling;
  }
  function Pc(e, t, n) {
    if (Lt && typeof Lt.onCommitFiberUnmount == "function") try {
      Lt.onCommitFiberUnmount(Hr, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Ze || Qn(n, t);
      case 6:
        var r = Qe, a = Ct;
        Qe = null, nn(e, t, n), Qe = r, Ct = a, Qe !== null && (Ct ? (e = Qe, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Qe.removeChild(n.stateNode));
        break;
      case 18:
        Qe !== null && (Ct ? (e = Qe, n = n.stateNode, e.nodeType === 8 ? zi(e.parentNode, n) : e.nodeType === 1 && zi(e, n), dr(e)) : zi(Qe, n.stateNode));
        break;
      case 4:
        r = Qe, a = Ct, Qe = n.stateNode.containerInfo, Ct = !0, nn(e, t, n), Qe = r, Ct = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Ze && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          a = r = r.next;
          do {
            var i = a, l = i.destroy;
            i = i.tag, l !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && Sl(n, t, l), a = a.next;
          } while (a !== r);
        }
        nn(e, t, n);
        break;
      case 1:
        if (!Ze && (Qn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (u) {
          Le(n, t, u);
        }
        nn(e, t, n);
        break;
      case 21:
        nn(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Ze = (r = Ze) || n.memoizedState !== null, nn(e, t, n), Ze = r) : nn(e, t, n);
        break;
      default:
        nn(e, t, n);
    }
  }
  function Nc(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Fu()), t.forEach(function(r) {
        var a = Xu.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(a, a));
      });
    }
  }
  function Pt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var a = n[r];
      try {
        var i = e, l = t, u = l;
        e: for (; u !== null; ) {
          switch (u.tag) {
            case 5:
              Qe = u.stateNode, Ct = !1;
              break e;
            case 3:
              Qe = u.stateNode.containerInfo, Ct = !0;
              break e;
            case 4:
              Qe = u.stateNode.containerInfo, Ct = !0;
              break e;
          }
          u = u.return;
        }
        if (Qe === null) throw Error(s(160));
        Pc(i, l, a), Qe = null, Ct = !1;
        var y = a.alternate;
        y !== null && (y.return = null), a.return = null;
      } catch (N) {
        Le(a, t, N);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Lc(t, e), t = t.sibling;
  }
  function Lc(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Pt(t, e), Rt(e), r & 4) {
          try {
            Tr(3, e, e.return), La(3, e);
          } catch (W) {
            Le(e, e.return, W);
          }
          try {
            Tr(5, e, e.return);
          } catch (W) {
            Le(e, e.return, W);
          }
        }
        break;
      case 1:
        Pt(t, e), Rt(e), r & 512 && n !== null && Qn(n, n.return);
        break;
      case 5:
        if (Pt(t, e), Rt(e), r & 512 && n !== null && Qn(n, n.return), e.flags & 32) {
          var a = e.stateNode;
          try {
            Jn(a, "");
          } catch (W) {
            Le(e, e.return, W);
          }
        }
        if (r & 4 && (a = e.stateNode, a != null)) {
          var i = e.memoizedProps, l = n !== null ? n.memoizedProps : i, u = e.type, y = e.updateQueue;
          if (e.updateQueue = null, y !== null) try {
            u === "input" && i.type === "radio" && i.name != null && rs(a, i), ai(u, l);
            var N = ai(u, i);
            for (l = 0; l < y.length; l += 2) {
              var R = y[l], A = y[l + 1];
              R === "style" ? us(a, A) : R === "dangerouslySetInnerHTML" ? cs(a, A) : R === "children" ? Jn(a, A) : B(a, R, A, N);
            }
            switch (u) {
              case "input":
                Ja(a, i);
                break;
              case "textarea":
                ls(a, i);
                break;
              case "select":
                var I = a._wrapperState.wasMultiple;
                a._wrapperState.wasMultiple = !!i.multiple;
                var j = i.value;
                j != null ? xn(a, !!i.multiple, j, !1) : I !== !!i.multiple && (i.defaultValue != null ? xn(
                  a,
                  !!i.multiple,
                  i.defaultValue,
                  !0
                ) : xn(a, !!i.multiple, i.multiple ? [] : "", !1));
            }
            a[wr] = i;
          } catch (W) {
            Le(e, e.return, W);
          }
        }
        break;
      case 6:
        if (Pt(t, e), Rt(e), r & 4) {
          if (e.stateNode === null) throw Error(s(162));
          a = e.stateNode, i = e.memoizedProps;
          try {
            a.nodeValue = i;
          } catch (W) {
            Le(e, e.return, W);
          }
        }
        break;
      case 3:
        if (Pt(t, e), Rt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          dr(t.containerInfo);
        } catch (W) {
          Le(e, e.return, W);
        }
        break;
      case 4:
        Pt(t, e), Rt(e);
        break;
      case 13:
        Pt(t, e), Rt(e), a = e.child, a.flags & 8192 && (i = a.memoizedState !== null, a.stateNode.isHidden = i, !i || a.alternate !== null && a.alternate.memoizedState !== null || (Ll = Ie())), r & 4 && Nc(e);
        break;
      case 22:
        if (R = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ze = (N = Ze) || R, Pt(t, e), Ze = N) : Pt(t, e), Rt(e), r & 8192) {
          if (N = e.memoizedState !== null, (e.stateNode.isHidden = N) && !R && (e.mode & 1) !== 0) for (U = e, R = e.child; R !== null; ) {
            for (A = U = R; U !== null; ) {
              switch (I = U, j = I.child, I.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Tr(4, I, I.return);
                  break;
                case 1:
                  Qn(I, I.return);
                  var V = I.stateNode;
                  if (typeof V.componentWillUnmount == "function") {
                    r = I, n = I.return;
                    try {
                      t = r, V.props = t.memoizedProps, V.state = t.memoizedState, V.componentWillUnmount();
                    } catch (W) {
                      Le(r, n, W);
                    }
                  }
                  break;
                case 5:
                  Qn(I, I.return);
                  break;
                case 22:
                  if (I.memoizedState !== null) {
                    Ic(A);
                    continue;
                  }
              }
              j !== null ? (j.return = I, U = j) : Ic(A);
            }
            R = R.sibling;
          }
          e: for (R = null, A = e; ; ) {
            if (A.tag === 5) {
              if (R === null) {
                R = A;
                try {
                  a = A.stateNode, N ? (i = a.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (u = A.stateNode, y = A.memoizedProps.style, l = y != null && y.hasOwnProperty("display") ? y.display : null, u.style.display = ds("display", l));
                } catch (W) {
                  Le(e, e.return, W);
                }
              }
            } else if (A.tag === 6) {
              if (R === null) try {
                A.stateNode.nodeValue = N ? "" : A.memoizedProps;
              } catch (W) {
                Le(e, e.return, W);
              }
            } else if ((A.tag !== 22 && A.tag !== 23 || A.memoizedState === null || A === e) && A.child !== null) {
              A.child.return = A, A = A.child;
              continue;
            }
            if (A === e) break e;
            for (; A.sibling === null; ) {
              if (A.return === null || A.return === e) break e;
              R === A && (R = null), A = A.return;
            }
            R === A && (R = null), A.sibling.return = A.return, A = A.sibling;
          }
        }
        break;
      case 19:
        Pt(t, e), Rt(e), r & 4 && Nc(e);
        break;
      case 21:
        break;
      default:
        Pt(
          t,
          e
        ), Rt(e);
    }
  }
  function Rt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (xc(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(s(160));
        }
        switch (r.tag) {
          case 5:
            var a = r.stateNode;
            r.flags & 32 && (Jn(a, ""), r.flags &= -33);
            var i = Cc(e);
            Cl(e, i, a);
            break;
          case 3:
          case 4:
            var l = r.stateNode.containerInfo, u = Cc(e);
            xl(e, u, l);
            break;
          default:
            throw Error(s(161));
        }
      } catch (y) {
        Le(e, e.return, y);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Hu(e, t, n) {
    U = e, Mc(e);
  }
  function Mc(e, t, n) {
    for (var r = (e.mode & 1) !== 0; U !== null; ) {
      var a = U, i = a.child;
      if (a.tag === 22 && r) {
        var l = a.memoizedState !== null || Na;
        if (!l) {
          var u = a.alternate, y = u !== null && u.memoizedState !== null || Ze;
          u = Na;
          var N = Ze;
          if (Na = l, (Ze = y) && !N) for (U = a; U !== null; ) l = U, y = l.child, l.tag === 22 && l.memoizedState !== null ? Rc(a) : y !== null ? (y.return = l, U = y) : Rc(a);
          for (; i !== null; ) U = i, Mc(i), i = i.sibling;
          U = a, Na = u, Ze = N;
        }
        Tc(e);
      } else (a.subtreeFlags & 8772) !== 0 && i !== null ? (i.return = a, U = i) : Tc(e);
    }
  }
  function Tc(e) {
    for (; U !== null; ) {
      var t = U;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Ze || La(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Ze) if (n === null) r.componentDidMount();
              else {
                var a = t.elementType === t.type ? n.memoizedProps : xt(t.type, n.memoizedProps);
                r.componentDidUpdate(a, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var i = t.updateQueue;
              i !== null && Io(t, i, r);
              break;
            case 3:
              var l = t.updateQueue;
              if (l !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                Io(t, l, n);
              }
              break;
            case 5:
              var u = t.stateNode;
              if (n === null && t.flags & 4) {
                n = u;
                var y = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    y.autoFocus && n.focus();
                    break;
                  case "img":
                    y.src && (n.src = y.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var N = t.alternate;
                if (N !== null) {
                  var R = N.memoizedState;
                  if (R !== null) {
                    var A = R.dehydrated;
                    A !== null && dr(A);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(s(163));
          }
          Ze || t.flags & 512 && El(t);
        } catch (I) {
          Le(t, t.return, I);
        }
      }
      if (t === e) {
        U = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, U = n;
        break;
      }
      U = t.return;
    }
  }
  function Ic(e) {
    for (; U !== null; ) {
      var t = U;
      if (t === e) {
        U = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, U = n;
        break;
      }
      U = t.return;
    }
  }
  function Rc(e) {
    for (; U !== null; ) {
      var t = U;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              La(4, t);
            } catch (y) {
              Le(t, n, y);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var a = t.return;
              try {
                r.componentDidMount();
              } catch (y) {
                Le(t, a, y);
              }
            }
            var i = t.return;
            try {
              El(t);
            } catch (y) {
              Le(t, i, y);
            }
            break;
          case 5:
            var l = t.return;
            try {
              El(t);
            } catch (y) {
              Le(t, l, y);
            }
        }
      } catch (y) {
        Le(t, t.return, y);
      }
      if (t === e) {
        U = null;
        break;
      }
      var u = t.sibling;
      if (u !== null) {
        u.return = t.return, U = u;
        break;
      }
      U = t.return;
    }
  }
  var Uu = Math.ceil, Ma = se.ReactCurrentDispatcher, Pl = se.ReactCurrentOwner, wt = se.ReactCurrentBatchConfig, ve = 0, He = null, Be = null, Ke = 0, ft = 0, Kn = Xt(0), ze = 0, Ir = null, bn = 0, Ta = 0, Nl = 0, Rr = null, it = null, Ll = 0, Gn = 1 / 0, jt = null, Ia = !1, Ml = null, rn = null, Ra = !1, an = null, Aa = 0, Ar = 0, Tl = null, Da = -1, Oa = 0;
  function tt() {
    return (ve & 6) !== 0 ? Ie() : Da !== -1 ? Da : Da = Ie();
  }
  function ln(e) {
    return (e.mode & 1) === 0 ? 1 : (ve & 2) !== 0 && Ke !== 0 ? Ke & -Ke : Cu.transition !== null ? (Oa === 0 && (Oa = xs()), Oa) : (e = be, e !== 0 || (e = window.event, e = e === void 0 ? 16 : As(e.type)), e);
  }
  function Nt(e, t, n, r) {
    if (50 < Ar) throw Ar = 0, Tl = null, Error(s(185));
    ir(e, n, r), ((ve & 2) === 0 || e !== He) && (e === He && ((ve & 2) === 0 && (Ta |= n), ze === 4 && sn(e, Ke)), lt(e, r), n === 1 && ve === 0 && (t.mode & 1) === 0 && (Gn = Ie() + 500, ua && Jt()));
  }
  function lt(e, t) {
    var n = e.callbackNode;
    Cd(e, t);
    var r = Wr(e, e === He ? Ke : 0);
    if (r === 0) n !== null && $s(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && $s(n), t === 1) e.tag === 0 ? xu(Dc.bind(null, e)) : wo(Dc.bind(null, e)), _u(function() {
        (ve & 6) === 0 && Jt();
      }), n = null;
      else {
        switch (Cs(r)) {
          case 1:
            n = ui;
            break;
          case 4:
            n = Ss;
            break;
          case 16:
            n = jr;
            break;
          case 536870912:
            n = Es;
            break;
          default:
            n = jr;
        }
        n = Uc(n, Ac.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Ac(e, t) {
    if (Da = -1, Oa = 0, (ve & 6) !== 0) throw Error(s(327));
    var n = e.callbackNode;
    if (Yn() && e.callbackNode !== n) return null;
    var r = Wr(e, e === He ? Ke : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Ba(e, r);
    else {
      t = r;
      var a = ve;
      ve |= 2;
      var i = Bc();
      (He !== e || Ke !== t) && (jt = null, Gn = Ie() + 500, wn(e, t));
      do
        try {
          Qu();
          break;
        } catch (u) {
          Oc(e, u);
        }
      while (!0);
      Yi(), Ma.current = i, ve = a, Be !== null ? t = 0 : (He = null, Ke = 0, t = ze);
    }
    if (t !== 0) {
      if (t === 2 && (a = pi(e), a !== 0 && (r = a, t = Il(e, a))), t === 1) throw n = Ir, wn(e, 0), sn(e, r), lt(e, Ie()), n;
      if (t === 6) sn(e, r);
      else {
        if (a = e.current.alternate, (r & 30) === 0 && !Vu(a) && (t = Ba(e, r), t === 2 && (i = pi(e), i !== 0 && (r = i, t = Il(e, i))), t === 1)) throw n = Ir, wn(e, 0), sn(e, r), lt(e, Ie()), n;
        switch (e.finishedWork = a, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            _n(e, it, jt);
            break;
          case 3:
            if (sn(e, r), (r & 130023424) === r && (t = Ll + 500 - Ie(), 10 < t)) {
              if (Wr(e, 0) !== 0) break;
              if (a = e.suspendedLanes, (a & r) !== r) {
                tt(), e.pingedLanes |= e.suspendedLanes & a;
                break;
              }
              e.timeoutHandle = qi(_n.bind(null, e, it, jt), t);
              break;
            }
            _n(e, it, jt);
            break;
          case 4:
            if (sn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, a = -1; 0 < r; ) {
              var l = 31 - $t(r);
              i = 1 << l, l = t[l], l > a && (a = l), r &= ~i;
            }
            if (r = a, r = Ie() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Uu(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = qi(_n.bind(null, e, it, jt), r);
              break;
            }
            _n(e, it, jt);
            break;
          case 5:
            _n(e, it, jt);
            break;
          default:
            throw Error(s(329));
        }
      }
    }
    return lt(e, Ie()), e.callbackNode === n ? Ac.bind(null, e) : null;
  }
  function Il(e, t) {
    var n = Rr;
    return e.current.memoizedState.isDehydrated && (wn(e, t).flags |= 256), e = Ba(e, t), e !== 2 && (t = it, it = n, t !== null && Rl(t)), e;
  }
  function Rl(e) {
    it === null ? it = e : it.push.apply(it, e);
  }
  function Vu(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var a = n[r], i = a.getSnapshot;
          a = a.value;
          try {
            if (!St(i(), a)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function sn(e, t) {
    for (t &= ~Nl, t &= ~Ta, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - $t(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Dc(e) {
    if ((ve & 6) !== 0) throw Error(s(327));
    Yn();
    var t = Wr(e, 0);
    if ((t & 1) === 0) return lt(e, Ie()), null;
    var n = Ba(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = pi(e);
      r !== 0 && (t = r, n = Il(e, r));
    }
    if (n === 1) throw n = Ir, wn(e, 0), sn(e, t), lt(e, Ie()), n;
    if (n === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, _n(e, it, jt), lt(e, Ie()), null;
  }
  function Al(e, t) {
    var n = ve;
    ve |= 1;
    try {
      return e(t);
    } finally {
      ve = n, ve === 0 && (Gn = Ie() + 500, ua && Jt());
    }
  }
  function kn(e) {
    an !== null && an.tag === 0 && (ve & 6) === 0 && Yn();
    var t = ve;
    ve |= 1;
    var n = wt.transition, r = be;
    try {
      if (wt.transition = null, be = 1, e) return e();
    } finally {
      be = r, wt.transition = n, ve = t, (ve & 6) === 0 && Jt();
    }
  }
  function Dl() {
    ft = Kn.current, Se(Kn);
  }
  function wn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, wu(n)), Be !== null) for (n = Be.return; n !== null; ) {
      var r = n;
      switch (Vi(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && ca();
          break;
        case 3:
          Vn(), Se(nt), Se(Ge), al();
          break;
        case 5:
          nl(r);
          break;
        case 4:
          Vn();
          break;
        case 13:
          Se(Pe);
          break;
        case 19:
          Se(Pe);
          break;
        case 10:
          Xi(r.type._context);
          break;
        case 22:
        case 23:
          Dl();
      }
      n = n.return;
    }
    if (He = e, Be = e = on(e.current, null), Ke = ft = t, ze = 0, Ir = null, Nl = Ta = bn = 0, it = Rr = null, gn !== null) {
      for (t = 0; t < gn.length; t++) if (n = gn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var a = r.next, i = n.pending;
        if (i !== null) {
          var l = i.next;
          i.next = a, r.next = l;
        }
        n.pending = r;
      }
      gn = null;
    }
    return e;
  }
  function Oc(e, t) {
    do {
      var n = Be;
      try {
        if (Yi(), wa.current = Ea, _a) {
          for (var r = Ne.memoizedState; r !== null; ) {
            var a = r.queue;
            a !== null && (a.pending = null), r = r.next;
          }
          _a = !1;
        }
        if (yn = 0, je = qe = Ne = null, Cr = !1, Pr = 0, Pl.current = null, n === null || n.return === null) {
          ze = 1, Ir = t, Be = null;
          break;
        }
        e: {
          var i = e, l = n.return, u = n, y = t;
          if (t = Ke, u.flags |= 32768, y !== null && typeof y == "object" && typeof y.then == "function") {
            var N = y, R = u, A = R.tag;
            if ((R.mode & 1) === 0 && (A === 0 || A === 11 || A === 15)) {
              var I = R.alternate;
              I ? (R.updateQueue = I.updateQueue, R.memoizedState = I.memoizedState, R.lanes = I.lanes) : (R.updateQueue = null, R.memoizedState = null);
            }
            var j = oc(l);
            if (j !== null) {
              j.flags &= -257, cc(j, l, u, i, t), j.mode & 1 && sc(i, N, t), t = j, y = N;
              var V = t.updateQueue;
              if (V === null) {
                var W = /* @__PURE__ */ new Set();
                W.add(y), t.updateQueue = W;
              } else V.add(y);
              break e;
            } else {
              if ((t & 1) === 0) {
                sc(i, N, t), Ol();
                break e;
              }
              y = Error(s(426));
            }
          } else if (xe && u.mode & 1) {
            var Re = oc(l);
            if (Re !== null) {
              (Re.flags & 65536) === 0 && (Re.flags |= 256), cc(Re, l, u, i, t), Ki(Wn(y, u));
              break e;
            }
          }
          i = y = Wn(y, u), ze !== 4 && (ze = 2), Rr === null ? Rr = [i] : Rr.push(i), i = l;
          do {
            switch (i.tag) {
              case 3:
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var x = ic(i, y, t);
                To(i, x);
                break e;
              case 1:
                u = y;
                var b = i.type, P = i.stateNode;
                if ((i.flags & 128) === 0 && (typeof b.getDerivedStateFromError == "function" || P !== null && typeof P.componentDidCatch == "function" && (rn === null || !rn.has(P)))) {
                  i.flags |= 65536, t &= -t, i.lanes |= t;
                  var O = lc(i, u, t);
                  To(i, O);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        zc(n);
      } catch (K) {
        t = K, Be === n && n !== null && (Be = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Bc() {
    var e = Ma.current;
    return Ma.current = Ea, e === null ? Ea : e;
  }
  function Ol() {
    (ze === 0 || ze === 3 || ze === 2) && (ze = 4), He === null || (bn & 268435455) === 0 && (Ta & 268435455) === 0 || sn(He, Ke);
  }
  function Ba(e, t) {
    var n = ve;
    ve |= 2;
    var r = Bc();
    (He !== e || Ke !== t) && (jt = null, wn(e, t));
    do
      try {
        Wu();
        break;
      } catch (a) {
        Oc(e, a);
      }
    while (!0);
    if (Yi(), ve = n, Ma.current = r, Be !== null) throw Error(s(261));
    return He = null, Ke = 0, ze;
  }
  function Wu() {
    for (; Be !== null; ) qc(Be);
  }
  function Qu() {
    for (; Be !== null && !yd(); ) qc(Be);
  }
  function qc(e) {
    var t = Hc(e.alternate, e, ft);
    e.memoizedProps = e.pendingProps, t === null ? zc(e) : Be = t, Pl.current = null;
  }
  function zc(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = qu(n, t, ft), n !== null) {
          Be = n;
          return;
        }
      } else {
        if (n = zu(n, t), n !== null) {
          n.flags &= 32767, Be = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          ze = 6, Be = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Be = t;
        return;
      }
      Be = t = e;
    } while (t !== null);
    ze === 0 && (ze = 5);
  }
  function _n(e, t, n) {
    var r = be, a = wt.transition;
    try {
      wt.transition = null, be = 1, Ku(e, t, n, r);
    } finally {
      wt.transition = a, be = r;
    }
    return null;
  }
  function Ku(e, t, n, r) {
    do
      Yn();
    while (an !== null);
    if ((ve & 6) !== 0) throw Error(s(327));
    n = e.finishedWork;
    var a = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(s(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (Pd(e, i), e === He && (Be = He = null, Ke = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Ra || (Ra = !0, Uc(jr, function() {
      return Yn(), null;
    })), i = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || i) {
      i = wt.transition, wt.transition = null;
      var l = be;
      be = 1;
      var u = ve;
      ve |= 4, Pl.current = null, ju(e, n), Lc(n, e), fu(Oi), Gr = !!Di, Oi = Di = null, e.current = n, Hu(n), bd(), ve = u, be = l, wt.transition = i;
    } else e.current = n;
    if (Ra && (Ra = !1, an = e, Aa = a), i = e.pendingLanes, i === 0 && (rn = null), _d(n.stateNode), lt(e, Ie()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) a = t[n], r(a.value, { componentStack: a.stack, digest: a.digest });
    if (Ia) throw Ia = !1, e = Ml, Ml = null, e;
    return (Aa & 1) !== 0 && e.tag !== 0 && Yn(), i = e.pendingLanes, (i & 1) !== 0 ? e === Tl ? Ar++ : (Ar = 0, Tl = e) : Ar = 0, Jt(), null;
  }
  function Yn() {
    if (an !== null) {
      var e = Cs(Aa), t = wt.transition, n = be;
      try {
        if (wt.transition = null, be = 16 > e ? 16 : e, an === null) var r = !1;
        else {
          if (e = an, an = null, Aa = 0, (ve & 6) !== 0) throw Error(s(331));
          var a = ve;
          for (ve |= 4, U = e.current; U !== null; ) {
            var i = U, l = i.child;
            if ((U.flags & 16) !== 0) {
              var u = i.deletions;
              if (u !== null) {
                for (var y = 0; y < u.length; y++) {
                  var N = u[y];
                  for (U = N; U !== null; ) {
                    var R = U;
                    switch (R.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Tr(8, R, i);
                    }
                    var A = R.child;
                    if (A !== null) A.return = R, U = A;
                    else for (; U !== null; ) {
                      R = U;
                      var I = R.sibling, j = R.return;
                      if (Ec(R), R === N) {
                        U = null;
                        break;
                      }
                      if (I !== null) {
                        I.return = j, U = I;
                        break;
                      }
                      U = j;
                    }
                  }
                }
                var V = i.alternate;
                if (V !== null) {
                  var W = V.child;
                  if (W !== null) {
                    V.child = null;
                    do {
                      var Re = W.sibling;
                      W.sibling = null, W = Re;
                    } while (W !== null);
                  }
                }
                U = i;
              }
            }
            if ((i.subtreeFlags & 2064) !== 0 && l !== null) l.return = i, U = l;
            else e: for (; U !== null; ) {
              if (i = U, (i.flags & 2048) !== 0) switch (i.tag) {
                case 0:
                case 11:
                case 15:
                  Tr(9, i, i.return);
              }
              var x = i.sibling;
              if (x !== null) {
                x.return = i.return, U = x;
                break e;
              }
              U = i.return;
            }
          }
          var b = e.current;
          for (U = b; U !== null; ) {
            l = U;
            var P = l.child;
            if ((l.subtreeFlags & 2064) !== 0 && P !== null) P.return = l, U = P;
            else e: for (l = b; U !== null; ) {
              if (u = U, (u.flags & 2048) !== 0) try {
                switch (u.tag) {
                  case 0:
                  case 11:
                  case 15:
                    La(9, u);
                }
              } catch (K) {
                Le(u, u.return, K);
              }
              if (u === l) {
                U = null;
                break e;
              }
              var O = u.sibling;
              if (O !== null) {
                O.return = u.return, U = O;
                break e;
              }
              U = u.return;
            }
          }
          if (ve = a, Jt(), Lt && typeof Lt.onPostCommitFiberRoot == "function") try {
            Lt.onPostCommitFiberRoot(Hr, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        be = n, wt.transition = t;
      }
    }
    return !1;
  }
  function Fc(e, t, n) {
    t = Wn(n, t), t = ic(e, t, 1), e = tn(e, t, 1), t = tt(), e !== null && (ir(e, 1, t), lt(e, t));
  }
  function Le(e, t, n) {
    if (e.tag === 3) Fc(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Fc(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (rn === null || !rn.has(r))) {
          e = Wn(n, e), e = lc(t, e, 1), t = tn(t, e, 1), e = tt(), t !== null && (ir(t, 1, e), lt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Gu(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = tt(), e.pingedLanes |= e.suspendedLanes & n, He === e && (Ke & n) === n && (ze === 4 || ze === 3 && (Ke & 130023424) === Ke && 500 > Ie() - Ll ? wn(e, 0) : Nl |= n), lt(e, t);
  }
  function jc(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Vr, Vr <<= 1, (Vr & 130023424) === 0 && (Vr = 4194304)));
    var n = tt();
    e = qt(e, t), e !== null && (ir(e, t, n), lt(e, n));
  }
  function Yu(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), jc(e, n);
  }
  function Xu(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, a = e.memoizedState;
        a !== null && (n = a.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(s(314));
    }
    r !== null && r.delete(t), jc(e, n);
  }
  var Hc;
  Hc = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || nt.current) at = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return at = !1, Bu(e, t, n);
      at = (e.flags & 131072) !== 0;
    }
    else at = !1, xe && (t.flags & 1048576) !== 0 && _o(t, ma, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Pa(e, t), e = t.pendingProps;
        var a = Bn(t, Ge.current);
        Un(t, n), a = sl(null, t, r, e, a, n);
        var i = ol();
        return t.flags |= 1, typeof a == "object" && a !== null && typeof a.render == "function" && a.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, rt(r) ? (i = !0, da(t)) : i = !1, t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, el(t), a.updater = xa, t.stateNode = a, a._reactInternals = t, fl(t, r, e, n), t = yl(null, t, r, !0, i, n)) : (t.tag = 0, xe && i && Ui(t), et(null, t, a, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Pa(e, t), e = t.pendingProps, a = r._init, r = a(r._payload), t.type = r, a = t.tag = Ju(r), e = xt(r, e), a) {
            case 0:
              t = hl(null, t, r, e, n);
              break e;
            case 1:
              t = vc(null, t, r, e, n);
              break e;
            case 11:
              t = dc(null, t, r, e, n);
              break e;
            case 14:
              t = uc(null, t, r, xt(r.type, e), n);
              break e;
          }
          throw Error(s(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : xt(r, a), hl(e, t, r, a, n);
      case 1:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : xt(r, a), vc(e, t, r, a, n);
      case 3:
        e: {
          if (gc(t), e === null) throw Error(s(387));
          r = t.pendingProps, i = t.memoizedState, a = i.element, Mo(e, t), ba(t, r, null, n);
          var l = t.memoizedState;
          if (r = l.element, i.isDehydrated) if (i = { element: r, isDehydrated: !1, cache: l.cache, pendingSuspenseBoundaries: l.pendingSuspenseBoundaries, transitions: l.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
            a = Wn(Error(s(423)), t), t = hc(e, t, r, n, a);
            break e;
          } else if (r !== a) {
            a = Wn(Error(s(424)), t), t = hc(e, t, r, n, a);
            break e;
          } else for (mt = Yt(t.stateNode.containerInfo.firstChild), pt = t, xe = !0, Et = null, n = No(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Fn(), r === a) {
              t = Ft(e, t, n);
              break e;
            }
            et(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Ro(t), e === null && Qi(t), r = t.type, a = t.pendingProps, i = e !== null ? e.memoizedProps : null, l = a.children, Bi(r, a) ? l = null : i !== null && Bi(r, i) && (t.flags |= 32), fc(e, t), et(e, t, l, n), t.child;
      case 6:
        return e === null && Qi(t), null;
      case 13:
        return yc(e, t, n);
      case 4:
        return tl(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = jn(t, null, r, n) : et(e, t, r, n), t.child;
      case 11:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : xt(r, a), dc(e, t, r, a, n);
      case 7:
        return et(e, t, t.pendingProps, n), t.child;
      case 8:
        return et(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return et(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, a = t.pendingProps, i = t.memoizedProps, l = a.value, _e(ga, r._currentValue), r._currentValue = l, i !== null) if (St(i.value, l)) {
            if (i.children === a.children && !nt.current) {
              t = Ft(e, t, n);
              break e;
            }
          } else for (i = t.child, i !== null && (i.return = t); i !== null; ) {
            var u = i.dependencies;
            if (u !== null) {
              l = i.child;
              for (var y = u.firstContext; y !== null; ) {
                if (y.context === r) {
                  if (i.tag === 1) {
                    y = zt(-1, n & -n), y.tag = 2;
                    var N = i.updateQueue;
                    if (N !== null) {
                      N = N.shared;
                      var R = N.pending;
                      R === null ? y.next = y : (y.next = R.next, R.next = y), N.pending = y;
                    }
                  }
                  i.lanes |= n, y = i.alternate, y !== null && (y.lanes |= n), Zi(
                    i.return,
                    n,
                    t
                  ), u.lanes |= n;
                  break;
                }
                y = y.next;
              }
            } else if (i.tag === 10) l = i.type === t.type ? null : i.child;
            else if (i.tag === 18) {
              if (l = i.return, l === null) throw Error(s(341));
              l.lanes |= n, u = l.alternate, u !== null && (u.lanes |= n), Zi(l, n, t), l = i.sibling;
            } else l = i.child;
            if (l !== null) l.return = i;
            else for (l = i; l !== null; ) {
              if (l === t) {
                l = null;
                break;
              }
              if (i = l.sibling, i !== null) {
                i.return = l.return, l = i;
                break;
              }
              l = l.return;
            }
            i = l;
          }
          et(e, t, a.children, n), t = t.child;
        }
        return t;
      case 9:
        return a = t.type, r = t.pendingProps.children, Un(t, n), a = bt(a), r = r(a), t.flags |= 1, et(e, t, r, n), t.child;
      case 14:
        return r = t.type, a = xt(r, t.pendingProps), a = xt(r.type, a), uc(e, t, r, a, n);
      case 15:
        return pc(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : xt(r, a), Pa(e, t), t.tag = 1, rt(r) ? (e = !0, da(t)) : e = !1, Un(t, n), rc(t, r, a), fl(t, r, a, n), yl(null, t, r, !0, e, n);
      case 19:
        return kc(e, t, n);
      case 22:
        return mc(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function Uc(e, t) {
    return _s(e, t);
  }
  function Zu(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function _t(e, t, n, r) {
    return new Zu(e, t, n, r);
  }
  function Bl(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Ju(e) {
    if (typeof e == "function") return Bl(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === pe) return 11;
      if (e === we) return 14;
    }
    return 2;
  }
  function on(e, t) {
    var n = e.alternate;
    return n === null ? (n = _t(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function qa(e, t, n, r, a, i) {
    var l = 2;
    if (r = e, typeof e == "function") Bl(e) && (l = 1);
    else if (typeof e == "string") l = 5;
    else e: switch (e) {
      case z:
        return $n(n.children, a, i, t);
      case de:
        l = 8, a |= 8;
        break;
      case Ce:
        return e = _t(12, n, t, a | 2), e.elementType = Ce, e.lanes = i, e;
      case re:
        return e = _t(13, n, t, a), e.elementType = re, e.lanes = i, e;
      case ce:
        return e = _t(19, n, t, a), e.elementType = ce, e.lanes = i, e;
      case X:
        return za(n, a, i, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case We:
            l = 10;
            break e;
          case ct:
            l = 9;
            break e;
          case pe:
            l = 11;
            break e;
          case we:
            l = 14;
            break e;
          case ke:
            l = 16, r = null;
            break e;
        }
        throw Error(s(130, e == null ? e : typeof e, ""));
    }
    return t = _t(l, n, t, a), t.elementType = e, t.type = r, t.lanes = i, t;
  }
  function $n(e, t, n, r) {
    return e = _t(7, e, r, t), e.lanes = n, e;
  }
  function za(e, t, n, r) {
    return e = _t(22, e, r, t), e.elementType = X, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function ql(e, t, n) {
    return e = _t(6, e, null, t), e.lanes = n, e;
  }
  function zl(e, t, n) {
    return t = _t(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function ep(e, t, n, r, a) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = mi(0), this.expirationTimes = mi(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = mi(0), this.identifierPrefix = r, this.onRecoverableError = a, this.mutableSourceEagerHydrationData = null;
  }
  function Fl(e, t, n, r, a, i, l, u, y) {
    return e = new ep(e, t, n, u, y), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = _t(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, el(i), e;
  }
  function tp(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: C, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Vc(e) {
    if (!e) return Zt;
    e = e._reactInternals;
    e: {
      if (un(e) !== e || e.tag !== 1) throw Error(s(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (rt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(s(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (rt(n)) return bo(e, n, t);
    }
    return t;
  }
  function Wc(e, t, n, r, a, i, l, u, y) {
    return e = Fl(n, r, !0, e, a, i, l, u, y), e.context = Vc(null), n = e.current, r = tt(), a = ln(n), i = zt(r, a), i.callback = t ?? null, tn(n, i, a), e.current.lanes = a, ir(e, a, r), lt(e, r), e;
  }
  function Fa(e, t, n, r) {
    var a = t.current, i = tt(), l = ln(a);
    return n = Vc(n), t.context === null ? t.context = n : t.pendingContext = n, t = zt(i, l), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = tn(a, t, l), e !== null && (Nt(e, a, l, i), ya(e, a, l)), l;
  }
  function ja(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Qc(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function jl(e, t) {
    Qc(e, t), (e = e.alternate) && Qc(e, t);
  }
  function np() {
    return null;
  }
  var Kc = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Hl(e) {
    this._internalRoot = e;
  }
  Ha.prototype.render = Hl.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    Fa(e, t, null, null);
  }, Ha.prototype.unmount = Hl.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      kn(function() {
        Fa(null, e, null, null);
      }), t[At] = null;
    }
  };
  function Ha(e) {
    this._internalRoot = e;
  }
  Ha.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Ls();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Qt.length && t !== 0 && t < Qt[n].priority; n++) ;
      Qt.splice(n, 0, e), n === 0 && Is(e);
    }
  };
  function Ul(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Ua(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Gc() {
  }
  function rp(e, t, n, r, a) {
    if (a) {
      if (typeof r == "function") {
        var i = r;
        r = function() {
          var N = ja(l);
          i.call(N);
        };
      }
      var l = Wc(t, r, e, 0, null, !1, !1, "", Gc);
      return e._reactRootContainer = l, e[At] = l.current, br(e.nodeType === 8 ? e.parentNode : e), kn(), l;
    }
    for (; a = e.lastChild; ) e.removeChild(a);
    if (typeof r == "function") {
      var u = r;
      r = function() {
        var N = ja(y);
        u.call(N);
      };
    }
    var y = Fl(e, 0, !1, null, null, !1, !1, "", Gc);
    return e._reactRootContainer = y, e[At] = y.current, br(e.nodeType === 8 ? e.parentNode : e), kn(function() {
      Fa(t, y, n, r);
    }), y;
  }
  function Va(e, t, n, r, a) {
    var i = n._reactRootContainer;
    if (i) {
      var l = i;
      if (typeof a == "function") {
        var u = a;
        a = function() {
          var y = ja(l);
          u.call(y);
        };
      }
      Fa(t, l, e, a);
    } else l = rp(n, t, e, a, r);
    return ja(l);
  }
  Ps = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = ar(t.pendingLanes);
          n !== 0 && (fi(t, n | 1), lt(t, Ie()), (ve & 6) === 0 && (Gn = Ie() + 500, Jt()));
        }
        break;
      case 13:
        kn(function() {
          var r = qt(e, 1);
          if (r !== null) {
            var a = tt();
            Nt(r, e, 1, a);
          }
        }), jl(e, 1);
    }
  }, vi = function(e) {
    if (e.tag === 13) {
      var t = qt(e, 134217728);
      if (t !== null) {
        var n = tt();
        Nt(t, e, 134217728, n);
      }
      jl(e, 134217728);
    }
  }, Ns = function(e) {
    if (e.tag === 13) {
      var t = ln(e), n = qt(e, t);
      if (n !== null) {
        var r = tt();
        Nt(n, e, t, r);
      }
      jl(e, t);
    }
  }, Ls = function() {
    return be;
  }, Ms = function(e, t) {
    var n = be;
    try {
      return be = e, t();
    } finally {
      be = n;
    }
  }, si = function(e, t, n) {
    switch (t) {
      case "input":
        if (Ja(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var a = oa(r);
              if (!a) throw Error(s(90));
              ts(r), Ja(r, a);
            }
          }
        }
        break;
      case "textarea":
        ls(e, n);
        break;
      case "select":
        t = n.value, t != null && xn(e, !!n.multiple, t, !1);
    }
  }, vs = Al, gs = kn;
  var ap = { usingClientEntryPoint: !1, Events: [_r, Dn, oa, ms, fs, Al] }, Dr = { findFiberByHostInstance: pn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, ip = { bundleType: Dr.bundleType, version: Dr.version, rendererPackageName: Dr.rendererPackageName, rendererConfig: Dr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: se.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = ks(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Dr.findFiberByHostInstance || np, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Wa = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Wa.isDisabled && Wa.supportsFiber) try {
      Hr = Wa.inject(ip), Lt = Wa;
    } catch {
    }
  }
  return st.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ap, st.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Ul(t)) throw Error(s(200));
    return tp(e, t, null, n);
  }, st.createRoot = function(e, t) {
    if (!Ul(e)) throw Error(s(299));
    var n = !1, r = "", a = Kc;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (a = t.onRecoverableError)), t = Fl(e, 1, !1, null, null, n, !1, r, a), e[At] = t.current, br(e.nodeType === 8 ? e.parentNode : e), new Hl(t);
  }, st.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = ks(t), e = e === null ? null : e.stateNode, e;
  }, st.flushSync = function(e) {
    return kn(e);
  }, st.hydrate = function(e, t, n) {
    if (!Ua(t)) throw Error(s(200));
    return Va(null, e, t, !0, n);
  }, st.hydrateRoot = function(e, t, n) {
    if (!Ul(e)) throw Error(s(405));
    var r = n != null && n.hydratedSources || null, a = !1, i = "", l = Kc;
    if (n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (l = n.onRecoverableError)), t = Wc(t, null, e, 1, n ?? null, a, !1, i, l), e[At] = t.current, br(e), r) for (e = 0; e < r.length; e++) n = r[e], a = n._getVersion, a = a(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, a] : t.mutableSourceEagerHydrationData.push(
      n,
      a
    );
    return new Ha(t);
  }, st.render = function(e, t, n) {
    if (!Ua(t)) throw Error(s(200));
    return Va(null, e, t, !1, n);
  }, st.unmountComponentAtNode = function(e) {
    if (!Ua(e)) throw Error(s(40));
    return e._reactRootContainer ? (kn(function() {
      Va(null, null, e, !1, function() {
        e._reactRootContainer = null, e[At] = null;
      });
    }), !0) : !1;
  }, st.unstable_batchedUpdates = Al, st.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Ua(n)) throw Error(s(200));
    if (e == null || e._reactInternals === void 0) throw Error(s(38));
    return Va(e, t, n, !1, r);
  }, st.version = "18.3.1-next-f1338f8080-20240426", st;
}
var td;
function pp() {
  if (td) return Wl.exports;
  td = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (v) {
        console.error(v);
      }
  }
  return c(), Wl.exports = up(), Wl.exports;
}
var nd;
function mp() {
  if (nd) return Qa;
  nd = 1;
  var c = pp();
  return Qa.createRoot = c.createRoot, Qa.hydrateRoot = c.hydrateRoot, Qa;
}
var fp = mp();
const G = {
  user: null,
  profiles: {},
  verifications: [],
  unreadNotifications: 0,
  publicSettings: {
    platform_title: "AutoSphere Lifecycle Prototype",
    inspection_fee_car: 1499,
    inspection_fee_bike: 699,
    parts_commission_rate: 0.05,
    inspection_commission_rate: 0.15
  }
};
async function q(c, v = {}) {
  const s = {
    credentials: "same-origin",
    headers: {},
    ...v
  };
  s.body && !(s.body instanceof FormData) && (s.headers["Content-Type"] = "application/json", typeof s.body != "string" && (s.body = JSON.stringify(s.body)));
  const $ = await fetch(c, s), p = $.headers.get("content-type") || "";
  let f = null;
  if (p.includes("application/json") ? f = await $.json() : $.ok || (f = { detail: await $.text() }), !$.ok) {
    const d = vp(f, $.status), g = new Error(d);
    throw g.status = $.status, g.data = f, g;
  }
  return f;
}
function vp(c, v) {
  return c ? typeof c.detail == "string" ? c.detail : Array.isArray(c.detail) ? c.detail.map((s) => {
    const $ = Array.isArray(s.loc) ? s.loc.slice(1).join(".") : "";
    return $ ? `${$}: ${s.msg}` : s.msg;
  }).join(" | ") : `Request failed (HTTP ${v})` : `Request failed (HTTP ${v})`;
}
async function En(c, v, s = null, $ = null) {
  const p = new FormData();
  return p.append("file", c), p.append("visibility", v), s && p.append("access_scope_type", s), $ && p.append("access_scope_id", String($)), q("/api/files/upload", { method: "POST", body: p });
}
async function dn() {
  try {
    const c = await q("/api/orders/settings/public");
    G.publicSettings = c;
  } catch {
  }
  try {
    const c = await q("/api/auth/me");
    G.user = c.user, G.profiles = c.profiles || {}, G.verifications = c.verifications || [], G.unreadNotifications = c.unread_notifications || 0;
  } catch {
    G.user = null, G.profiles = {}, G.verifications = [], G.unreadNotifications = 0;
  }
}
function Ae(...c) {
  return !G.user || !Array.isArray(G.user.roles) ? !1 : c.some((v) => G.user.roles.includes(v));
}
const gp = {
  identity_verified: "Identity verified",
  vehicle_documents_reviewed: "Vehicle documents reviewed",
  ownership_evidence_reviewed: "Ownership evidence reviewed",
  business_verified: "Business verified",
  address_reviewed: "Address reviewed",
  authorized_dealer: "Authorized dealer"
}, od = "autosphere_favorites_v1", cd = "autosphere_bike_compare_v1", Xn = 3;
function Yl() {
  try {
    const c = localStorage.getItem(od), v = c ? JSON.parse(c) : [];
    return Array.isArray(v) ? v.map(Number) : [];
  } catch {
    return [];
  }
}
function dd(c) {
  const v = Number(c), s = new Set(Yl());
  let $ = !1;
  s.has(v) ? s.delete(v) : (s.add(v), $ = !0);
  try {
    localStorage.setItem(od, JSON.stringify([...s]));
  } catch {
  }
  return $;
}
function gt() {
  try {
    const c = localStorage.getItem(cd), v = c ? JSON.parse(c) : [];
    return Array.isArray(v) ? [...new Set(v.map(Number).filter((s) => Number.isFinite(s) && s > 0))].slice(0, Xn) : [];
  } catch {
    return [];
  }
}
function Ht(c) {
  const v = [...new Set(c.map(Number).filter((s) => Number.isFinite(s) && s > 0))].slice(0, Xn);
  try {
    localStorage.setItem(cd, JSON.stringify(v));
  } catch {
  }
  return window.dispatchEvent(new CustomEvent("autosphere:compare-change", { detail: { ids: v } })), v;
}
function Ga(c) {
  const v = Number(c), s = gt();
  return s.includes(v) ? { selected: !1, limitHit: !1, ids: Ht(s.filter((f) => f !== v)) } : s.length >= Xn ? { selected: !1, limitHit: !0, ids: s } : { selected: !0, limitHit: !1, ids: Ht([...s, v]) };
}
function hp() {
  return Ht([]);
}
function o(c) {
  return c == null ? "" : String(c).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function Gl(c, v = "") {
  const s = String(c ?? ""), $ = String(v || "").trim();
  if (!$) return o(s);
  const p = s.toLowerCase().indexOf($.toLowerCase());
  if (p === -1) return o(s);
  const f = s.slice(0, p), d = s.slice(p, p + $.length), g = s.slice(p + $.length);
  return `${o(f)}<mark class="hs-mark">${o(d)}</mark>${o(g)}`;
}
function ee(c) {
  return c == null || Number.isNaN(Number(c)) ? "—" : "₹" + Number(c).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}
function Je(c) {
  return c == null ? "—" : Number(c).toLocaleString("en-IN") + " km";
}
function vt(c) {
  return c ? String(c).slice(0, 10) : "—";
}
function he(c, v = "info", s = "•") {
  return `<span class="badge badge-${o(v)}"><span aria-hidden="true">${o(s)}</span> ${o(c)}</span>`;
}
function Te(c) {
  const v = String(c || "").toLowerCase();
  return v === "confirmed_fit" ? he(v.replaceAll("_", " "), "accent", "✓") : ["approved", "completed", "confirmed_simulated", "simulated_paid", "simulated_settled", "buy", "good", "valid", "accepted", "resolved"].includes(v) ? he(v.replaceAll("_", " "), "success", "✓") : ["pending_review", "pending", "due_soon", "negotiate", "fair", "attention", "possible_match", "quoted", "countered", "in_progress", "assigned", "partner_accepted", "scheduled", "submitted", "reopened"].includes(v) ? he(v.replaceAll("_", " "), "warn", "◐") : ["rejected", "avoid", "overdue", "expired", "expiring_soon", "critical", "cancelled", "partner_rejected", "blocked", "revoked", "attention_required", "revision_required"].includes(v) ? he(v.replaceAll("_", " "), "danger", "!") : he(v.replaceAll("_", " "), "info", "•");
}
function Xl(c = []) {
  return !c || c.length === 0 ? he("No verified badges yet", "warn", "○") : c.map((v) => he(gp[v] || v.replaceAll("_", " "), "accent", "✓")).join(" ");
}
function Sn() {
  return `
    <svg width="160" height="86" viewBox="0 0 120 72" fill="none" aria-hidden="true">
      <circle cx="28" cy="50" r="14" stroke="var(--muted)" stroke-width="3.2"/>
      <circle cx="92" cy="50" r="14" stroke="var(--muted)" stroke-width="3.2"/>
      <path d="M28 50L48 28H72L92 50M54 28L46 18H36M72 28L78 18H88" stroke="var(--accent)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
}
function Zl(c, v = {}) {
  var L, H, Q;
  const { highlightQuery: s = "", extraClass: $ = "" } = v, p = c.vehicle, f = c.gallery && c.gallery.length ? `<img src="${o(c.gallery[0].url)}" alt="${o(p.year + " " + p.make + " " + p.model)}" loading="lazy" />` : Sn(), g = Yl().includes(Number(c.id)), h = gt().includes(Number(c.id)), k = ((L = c.seller) == null ? void 0 : L.verified_badges) || [], m = k.length ? `${k.length} verified check${k.length > 1 ? "s" : ""}` : ((H = c.seller) == null ? void 0 : H.seller_type) === "dealer" ? "Dealer listing" : "Private owner", _ = c.approved_inspection ? `<span class="badge-360 is-ppi" title="Approved PPI Report">✓ PPI ${o(c.approved_inspection.recommendation)}</span>` : "", w = c.is_demo ? '<span class="badge-360 is-demo">DEMO</span>' : "";
  return `
    <article class="other-card ${o($)}" data-listing-id="${c.id}">
      <div class="other-photo">${f}</div>
      <div class="other-body essai-carte">
        <div class="essai-tete">
          <div class="essai-titre">
            <h3>
              <a class="card-link" href="/listings/${c.id}" data-link>
                ${Gl(`${p.make} ${p.model}`, s)}
              </a>
            </h3>
            <p class="essai-lieu">
              <span>${Gl(p.city || "India", s)}${p.variant ? ` · ${Gl(p.variant, s)}` : ""}</span>
              ${_}
              ${w}
            </p>
          </div>
          <div class="card-actions">
            <button
              type="button"
              class="card-act card-compare-btn"
              data-compare-id="${c.id}"
              aria-pressed="${h ? "true" : "false"}"
              title="${h ? "Remove from comparison" : "Add motorcycle to comparison"}"
            >
              ${h ? "✓ Compare" : "+ Compare"}
            </button>
            <button
              type="button"
              class="card-act card-signet"
              data-fav-id="${c.id}"
              aria-label="Save to favorites"
              aria-pressed="${g ? "true" : "false"}"
              title="${g ? "Saved" : "Save motorcycle"}"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3.2l2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6-4.4-4.3 6.1-.9z"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="other-infos">
          <dl>
            <div><dd>${o(p.year)}</dd><dt>Year</dt></div>
            <div><dd>${Je(p.odometer_km)}</dd><dt>Odometer</dt></div>
            <div><dd>${o(p.engine_spec || p.fuel_type)} · ${o(p.transmission)}</dd><dt>Engine</dt></div>
            <div><dd>${o(m)}</dd><dt>Verification</dt></div>
          </dl>

          <div class="essai-pied">
            <div>
              <p class="other-price">${ee(c.asking_price)}</p>
              <span class="small-text muted">${c.negotiable ? "Negotiable" : "Fixed price"} · ${o(((Q = c.seller) == null ? void 0 : Q.display_name) || "Seller")}</span>
            </div>
            <a class="card-contact" href="/listings/${c.id}" data-link>Inspect →</a>
          </div>
        </div>
      </div>
    </article>`;
}
function Ya(c = document) {
  const v = gt();
  c.querySelectorAll("[data-compare-id]").forEach((s) => {
    const $ = v.includes(Number(s.dataset.compareId));
    s.setAttribute("aria-pressed", $ ? "true" : "false"), s.textContent = $ ? "✓ Compare" : "+ Compare", s.title = $ ? "Remove from comparison" : "Add motorcycle to comparison";
  });
}
function Jl(c) {
  c && (Ya(c), c.querySelectorAll("[data-compare-id]").forEach((v) => {
    v.addEventListener("click", (s) => {
      if (s.preventDefault(), s.stopPropagation(), Ga(v.dataset.compareId).limitHit) {
        T(`Compare up to ${Xn} motorcycles at once. Remove one first.`, "error");
        return;
      }
      Ya(document);
    });
  }));
}
function es(c) {
  c && c.querySelectorAll("[data-fav-id]").forEach((v) => {
    v.addEventListener("click", (s) => {
      s.preventDefault(), s.stopPropagation();
      const $ = dd(v.dataset.favId);
      v.setAttribute("aria-pressed", $ ? "true" : "false"), v.title = $ ? "Saved" : "Save motorcycle", T($ ? "Added to saved motorcycles." : "Removed from saved motorcycles.", "info");
    });
  });
}
function yp(c = "bike", v = "") {
  const s = [
    { id: "engine", label: "Engine", x: 65, y: 55, w: 72, h: 42 },
    { id: "filters_fluids", label: "Filters & Fluids", x: 148, y: 55, w: 86, h: 42 },
    { id: "transmission", label: "Chain & Gearbox", x: 245, y: 55, w: 94, h: 42 },
    { id: "brakes", label: "Brakes", x: 65, y: 112, w: 78, h: 42 },
    { id: "suspension", label: "Suspension", x: 155, y: 112, w: 86, h: 42 },
    { id: "electrical", label: "Electrical", x: 252, y: 112, w: 78, h: 42 },
    { id: "body", label: "Fairing & Body", x: 344, y: 82, w: 92, h: 46 }
  ], $ = "Interactive Motorcycle System Explorer", p = s.map((f) => {
    const d = v === f.id;
    return `
        <g class="diagram-zone ${d ? "active" : ""}" data-zone="${f.id}" tabindex="0" role="button" aria-label="Filter ${f.label} parts">
          <rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" rx="5"
                fill="${d ? "var(--accent)" : "var(--surface)"}"
                stroke="${d ? "var(--accent)" : "var(--border-strong)"}" stroke-width="${d ? "2" : "1.2"}"/>
          <text x="${f.x + f.w / 2}" y="${f.y + f.h / 2 + 4}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${d ? "#ffffff" : "var(--ink)"}">${f.label}</text>
        </g>`;
  }).join("");
  return `
    <div class="diagram-box">
      <div class="flex-between" style="margin-bottom:10px;">
        <strong style="color:var(--heading-ink);">${o($)}</strong>
        <button type="button" class="btn btn-ghost btn-sm" data-zone="">Clear zone filter</button>
      </div>
      <svg viewBox="0 0 460 180" width="100%" style="max-height:205px;display:block;background:var(--bg);border-radius:6px;border:1px solid var(--border);" role="img" aria-label="${o($)}">
        <rect x="20" y="25" width="420" height="140" rx="16" fill="var(--surface-alt)" stroke="var(--border-strong)" stroke-dasharray="5 4"/>
        <text x="230" y="42" text-anchor="middle" font-size="10.5" letter-spacing="1.2" fill="var(--muted)">2-WHEELER SYSTEM ZONES (CLICK TO FILTER)</text>
        ${p}
      </svg>
    </div>`;
}
function bp(c = {}) {
  const v = Object.entries(c);
  if (!v.length)
    return '<p class="small-text muted">No expense records logged yet to chart.</p>';
  const s = Math.max(...v.map(([, f]) => Number(f)), 1), $ = v.map(([f, d], g) => {
    const h = g * 32 + 12, k = Math.max(10, Math.round(Number(d) / s * 210));
    return `
        <text x="4" y="${h + 14}" font-size="11" fill="var(--muted)" font-weight="500">${o(f.toUpperCase())}</text>
        <rect x="108" y="${h}" width="${k}" height="18" rx="3" fill="var(--accent)"/>
        <text x="${116 + k}" y="${h + 13}" font-size="11" fill="var(--ink)" font-weight="500">${o(ee(d))}</text>`;
  }).join("");
  return `<svg viewBox="0 0 420 ${v.length * 32 + 18}" width="100%" role="img" aria-label="Ownership expense breakdown chart">${$}</svg>`;
}
function T(c, v = "info") {
  const s = document.getElementById("toast-region");
  if (!s) return;
  const $ = document.createElement("div");
  $.className = `toast ${v}`, $.textContent = c, s.appendChild($), setTimeout(() => {
    $.remove();
  }, 4200);
}
function Ve(c, v, s = null) {
  const $ = document.getElementById("modal-root"), p = document.getElementById("modal-title"), f = document.getElementById("modal-body");
  !$ || !p || !f || (p.textContent = c, f.innerHTML = v, $.classList.remove("hidden"), s && s(f));
}
function Fe() {
  const c = document.getElementById("modal-root");
  c && c.classList.add("hidden");
}
function ot(c, v, s = "") {
  return `
    <div class="state-box">
      <h3 class="h3">${o(c)}</h3>
      <p class="muted">${o(v)}</p>
      ${s}
    </div>`;
}
function Xa(c) {
  return `
    <div class="alert alert-danger">
      <h2 class="h3">Permission Denied</h2>
      <p>Your account does not currently have access to this workspace (requires: <strong>${o(c)}</strong>).</p>
      <a href="/account" data-link class="btn btn-secondary btn-sm">Go to Account</a>
    </div>`;
}
function rd(c) {
  try {
    const v = JSON.parse(c || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
async function Ka(c, v) {
  if (!G.user) {
    let g = "";
    try {
      const h = await q("/api/auth/demo-accounts");
      h.enabled && h.accounts.length && (g = `
          <div class="card section-block">
            <div class="flex-between">
              <h2 class="h3">Seeded Demo Prototype Accounts (Click Email to Pre-fill)</h2>
              ${he("DEMO METADATA ONLY", "demo", "◈")}
            </div>
            <p class="small-text muted">Passwords are never embedded in source code; use the local password configured when running <code>scripts/seed_demo.py</code>.</p>
            <div class="flex-row" style="margin-top:8px;">
              ${h.accounts.map(
        (k) => `<button type="button" class="btn btn-secondary btn-sm demo-fill-btn" data-email="${o(k.email)}">
                    ${o(k.full_name)} (${o(k.roles.join(", "))})
                  </button>`
      ).join("")}
            </div>
          </div>`);
    } catch {
      g = "";
    }
    c.innerHTML = `
      <div class="page-header-editorial">
        <div>
          <span class="eyebrow-label"><span class="status-dot"></span> Identity &amp; Role Access</span>
          <h1 class="h1" style="margin-top:10px;">Account Sign In or Registration</h1>
          <p class="muted">Access your garage, inspection bookings, reverse auctions, messages, and role dashboards.</p>
        </div>
      </div>
      ${g}
      <div class="grid grid-2">
        <form id="login-form" class="card form-grid">
          <h2 class="h2 full">Sign In</h2>
          <div class="field full"><label for="login-email">Email</label><input id="login-email" name="email" type="email" required /></div>
          <div class="field full"><label for="login-pass">Password</label><input id="login-pass" name="password" type="password" required /></div>
          <div class="field full"><button type="submit" class="btn btn-primary">Sign In</button></div>
        </form>

        <form id="register-form" class="card form-grid">
          <h2 class="h2 full">Create Account</h2>
          <div class="field"><label>Full Name</label><input name="full_name" required /></div>
          <div class="field"><label>Email</label><input name="email" type="email" required /></div>
          <div class="field"><label>Password (min 8 chars)</label><input name="password" type="password" minlength="8" required /></div>
          <div class="field">
            <label>Account Role</label>
            <select name="role">
              <option value="customer">Customer (Buyer / Owner)</option>
              <option value="individual_seller">Individual Vehicle Seller</option>
              <option value="dealer">Registered Vehicle Dealer</option>
              <option value="parts_seller">Spare Parts Seller</option>
              <option value="garage_partner">Garage / Mechanic Partner</option>
            </select>
          </div>
          <div class="field"><label>City</label><input name="city" placeholder="e.g. Pune" /></div>
          <div class="field"><label>State</label><input name="state" placeholder="e.g. Maharashtra" /></div>
          <div class="field full"><label>Phone (stored masked only)</label><input name="phone" placeholder="Optional" /></div>
          <div class="field full"><button type="submit" class="btn btn-primary">Register Account</button></div>
        </form>
      </div>
    `, c.querySelectorAll(".demo-fill-btn").forEach((h) => {
      h.addEventListener("click", () => {
        document.getElementById("login-email").value = h.dataset.email, document.getElementById("login-pass").focus();
      });
    }), document.getElementById("login-form").addEventListener("submit", async (h) => {
      h.preventDefault();
      const k = new FormData(h.target);
      try {
        await q("/api/auth/login", {
          method: "POST",
          body: { email: k.get("email"), password: k.get("password") }
        }), await dn(), v(), T("Signed in successfully!", "success"), window.appNavigate("/account");
      } catch (m) {
        T(m.message, "error");
      }
    }), document.getElementById("register-form").addEventListener("submit", async (h) => {
      h.preventDefault();
      const k = new FormData(h.target);
      try {
        await q("/api/auth/register", {
          method: "POST",
          body: {
            full_name: k.get("full_name"),
            email: k.get("email"),
            password: k.get("password"),
            role: k.get("role"),
            city: k.get("city") || null,
            state: k.get("state") || null,
            phone: k.get("phone") || null
          }
        }), await dn(), v(), T("Account created and signed in!", "success"), window.appNavigate("/account");
      } catch (m) {
        T(m.message, "error");
      }
    });
    return;
  }
  const s = G.user, $ = G.profiles.garage_partner, p = G.profiles.dealer;
  let f = [], d = [];
  try {
    const [g, h] = await Promise.all([
      q("/api/orders"),
      q("/api/auth/notifications")
    ]);
    f = g.orders || [], d = h.notifications || [];
  } catch {
  }
  c.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Member Profile &amp; Trust</span>
        <h1 class="h1" style="margin-top:10px;">${o(s.full_name)}</h1>
        <p class="muted">${o(s.email)} • Roles: ${s.roles.map((g) => he(g, "info", "•")).join(" ")}</p>
        <div class="flex-row" style="margin-top:10px;">${Xl(s.verified_badges)}</div>
      </div>
      <button type="button" id="btn-logout" class="btn btn-secondary">Sign Out</button>
    </div>

    <div class="grid grid-2 section-block">
      <form id="profile-form" class="card form-grid">
        <h2 class="h2 full">Profile &amp; Partner Capabilities</h2>
        <div class="field"><label>Full Name</label><input name="full_name" value="${o(s.full_name)}" required /></div>
        <div class="field"><label>City</label><input name="city" value="${o(s.city || "")}" /></div>
        <div class="field"><label>State</label><input name="state" value="${o(s.state || "")}" /></div>
        <div class="field"><label>Update Phone (masked)</label><input name="phone" placeholder="Leave blank to keep ${o(s.phone_masked || "unset")}" /></div>
        ${p ? `
          <div class="field"><label>Business Name</label><input name="business_name" value="${o(p.business_name)}" /></div>
          <div class="field"><label>GSTIN Reference</label><input name="gstin_ref" value="${o(p.gstin_ref || "")}" /></div>
        ` : ""}
        ${$ ? `
          <div class="field"><label>Workshop Name</label><input name="workshop_name" value="${o($.workshop_name)}" /></div>
          <div class="field">
            <label>Availability</label>
            <select name="availability_status">
              <option value="available" ${$.availability_status === "available" ? "selected" : ""}>Available</option>
              <option value="busy" ${$.availability_status === "busy" ? "selected" : ""}>Busy</option>
              <option value="unavailable" ${$.availability_status === "unavailable" ? "selected" : ""}>Unavailable</option>
            </select>
          </div>
          <div class="field"><label>Capabilities (comma-separated)</label><input name="capabilities" value="${o(rd($.capabilities_json).join(", "))}" /></div>
          <div class="field"><label>Service Areas (comma-separated)</label><input name="service_areas" value="${o(rd($.service_areas_json).join(", "))}" /></div>
        ` : ""}
        <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Update Profile</button></div>
      </form>

      <form id="verif-form" class="card form-grid">
        <h2 class="h2 full">Submit Verification Request</h2>
        <p class="small-text muted full">Badges reflect specific checked criteria — never vague "100% verified".</p>
        <div class="field full">
          <label>Verification Badge Type</label>
          <select name="badge_type">
            <option value="identity_verified">Identity verified</option>
            <option value="vehicle_documents_reviewed">Vehicle documents reviewed</option>
            <option value="ownership_evidence_reviewed">Ownership evidence reviewed</option>
            <option value="business_verified">Business verified</option>
            <option value="address_reviewed">Address reviewed</option>
            <option value="authorized_dealer">Authorized dealer</option>
          </select>
        </div>
        <div class="field full"><label>Evidence Summary</label><textarea name="evidence_note" required placeholder="Describe submitted ID, GSTIN, or authorization reference"></textarea></div>
        <div class="field full"><label>Private Evidence File (optional, admin-only access)</label><input id="verif-file" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp" /></div>
        <div class="field full"><button type="submit" class="btn btn-secondary btn-sm">Submit for Admin Review</button></div>
        <div class="field full">
          <h3 class="h3">Your Verification Submissions</h3>
          ${G.verifications.map((g) => `<div class="small-text">${o(g.badge_type)} — ${Te(g.status)} ${g.review_notes ? `(${o(g.review_notes)})` : ""}</div>`).join("") || '<p class="small-text muted">None submitted yet.</p>'}
        </div>
      </form>
    </div>

    <div class="grid grid-2">
      <div class="card">
        <h2 class="h3">Simulated Orders &amp; Hybrid Payment Records</h2>
        <p class="small-text muted">All orders and payment entries below are academic prototype simulations.</p>
        ${f.length ? `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Order</th><th>Type</th><th>Total</th><th>Status</th><th>Simulated Ref</th></tr></thead>
              <tbody>
                ${f.map(
    (g) => `
                  <tr>
                    <td>#${g.id} • ${o(g.item_summary)}</td>
                    <td>${o(g.order_type)}</td>
                    <td class="tabular">${ee(g.total_amount)}</td>
                    <td>${Te(g.order_status)}</td>
                    <td class="mono-tag">${o(g.payment_record ? g.payment_record.simulated_ref : "—")}</td>
                  </tr>`
  ).join("")}
              </tbody>
            </table>
          </div>` : '<p class="small-text muted">No orders recorded yet.</p>'}
      </div>

      <div class="card">
        <h2 class="h3">Notifications (${G.unreadNotifications} unread)</h2>
        ${d.length ? `
          <div class="stack">
            ${d.slice(0, 10).map(
    (g) => `
              <div class="flex-between" style="border-top:1px solid var(--border);padding-top:6px;">
                <div>
                  <strong>${o(g.title)}</strong>
                  <div class="small-text muted">${o(g.body)} • ${vt(g.created_at)}</div>
                </div>
                ${g.is_read ? '<span class="small-text muted">Read</span>' : `<button type="button" class="btn btn-ghost btn-sm mark-read-btn" data-id="${g.id}">Mark Read</button>`}
              </div>`
  ).join("")}
          </div>` : '<p class="small-text muted">No notifications.</p>'}
      </div>
    </div>
  `, document.getElementById("btn-logout").addEventListener("click", async () => {
    try {
      await q("/api/auth/logout", { method: "POST" }), await dn(), v(), T("Signed out.", "info"), window.appNavigate("/");
    } catch (g) {
      T(g.message, "error");
    }
  }), document.getElementById("profile-form").addEventListener("submit", async (g) => {
    g.preventDefault();
    const h = new FormData(g.target), k = {
      full_name: h.get("full_name"),
      city: h.get("city") || null,
      state: h.get("state") || null,
      phone: h.get("phone") || null,
      business_name: h.get("business_name") || null,
      gstin_ref: h.get("gstin_ref") || null,
      workshop_name: h.get("workshop_name") || null,
      availability_status: h.get("availability_status") || null,
      capabilities: h.get("capabilities") ? String(h.get("capabilities")).split(",").map((m) => m.trim()).filter(Boolean) : null,
      service_areas: h.get("service_areas") ? String(h.get("service_areas")).split(",").map((m) => m.trim()).filter(Boolean) : null
    };
    try {
      await q("/api/auth/profile", { method: "PUT", body: k }), await dn(), v(), T("Profile updated!", "success"), Ka(c, v);
    } catch (m) {
      T(m.message, "error");
    }
  }), document.getElementById("verif-form").addEventListener("submit", async (g) => {
    g.preventDefault();
    const h = new FormData(g.target), k = document.getElementById("verif-file");
    try {
      let m = null;
      k.files && k.files[0] && (m = (await En(k.files[0], "private_doc", "verification")).file.id), await q("/api/auth/verifications", {
        method: "POST",
        body: { badge_type: h.get("badge_type"), evidence_note: h.get("evidence_note"), evidence_file_id: m }
      }), await dn(), T("Verification submitted for admin review!", "success"), Ka(c, v);
    } catch (m) {
      T(m.message, "error");
    }
  }), c.querySelectorAll(".mark-read-btn").forEach((g) => {
    g.addEventListener("click", async () => {
      try {
        await q(`/api/auth/notifications/${g.dataset.id}/read`, { method: "POST" }), await dn(), v(), Ka(c, v);
      } catch (h) {
        T(h.message, "error");
      }
    });
  });
}
function kp(c) {
  const v = new Date(c).getTime() - Date.now();
  if (v <= 0) return "Expired";
  const s = Math.floor(v / 36e5), $ = Math.floor(v % 36e5 / 6e4);
  return `${s}h ${$}m remaining`;
}
async function wp(c) {
  if (!G.user) {
    c.innerHTML = ot(
      "Sign in to use Reverse Auction (Buyer Request / Seller Quotation)",
      "Post a spare-part requirement for your vehicle, receive competing quotations from parts sellers, counteroffer, and create a clearly labelled simulated order.",
      '<a href="/account" data-link class="btn btn-primary">Sign In</a>'
    );
    return;
  }
  const v = Ae("parts_seller", "admin");
  let s = [];
  try {
    s = (await q("/api/garage/vehicles")).vehicles || [];
  } catch {
    s = [];
  }
  c.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Buyer Requests &amp; Competing Quotes</span>
        <h1 class="h1" style="margin-top:10px;">Reverse Auction</h1>
        <p class="muted">Buyers submit part requirements; verified parts sellers compete with quotations, warranty, and delivery terms.</p>
      </div>
      <div class="flex-row">
        <button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="mine">My Part Requests</button>
        ${v ? '<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="matching">Matching Open Requests (Seller)</button>' : ""}
        <button type="button" id="btn-new-part-req" class="btn btn-primary">+ Post Part Request</button>
      </div>
    </div>

    <div class="alert alert-demo small-text section-block">
      <strong>Simulated Order Policy:</strong> Accepting a quotation requires explicit confirmation and creates a clearly labelled
      <strong>SIMULATED ORDER</strong> for academic prototype demonstration. No real funds are transferred.
    </div>

    <div id="ra-list" class="stack"><div class="spinner"></div></div>
  `;
  let $ = v && !Ae("customer") ? "matching" : "mine";
  const p = async () => {
    const f = document.getElementById("ra-list");
    try {
      const d = await q(`/api/reverse-auction/requests?scope=${$}`);
      if (!d.requests.length) {
        f.innerHTML = ot("No part requests in this view", "Post a new part request to invite seller quotations.");
        return;
      }
      f.innerHTML = d.requests.map((g) => {
        const h = g.buyer_id === G.user.id, k = v && !h && ["open", "quoted", "reopened"].includes(g.status), m = h && ["open", "quoted", "expired"].includes(g.status);
        return `
          <article class="card">
            <div class="flex-between">
              <div>
                <h2 class="h2">#${g.id} • ${o(g.part_name)} (Qty: ${g.quantity})</h2>
                <p class="small-text muted">
                  Vehicle: ${o(g.year)} ${o(g.make)} ${o(g.model)} ${o(g.variant || "")} (${o(g.vehicle_category)})
                  ${g.oem_number ? `• OEM: <code>${o(g.oem_number)}</code>` : ""}
                  • Condition Pref: ${o(g.condition_pref)} • Location: ${o(g.location)}
                </p>
              </div>
              <div style="text-align:right;">
                ${Te(g.status)}
                <div class="small-text muted" style="margin-top:4px;">⏱ ${o(kp(g.expires_at))}</div>
                ${g.budget_max ? `<div class="small-text">Target Budget: ${ee(g.budget_max)}</div>` : ""}
              </div>
            </div>
            ${g.notes ? `<p class="small-text">${o(g.notes)}</p>` : ""}

            <div class="flex-row" style="margin:8px 0;">
              ${k ? `<button type="button" class="btn btn-primary btn-sm quote-btn" data-req-id="${g.id}">Submit Seller Quotation</button>` : ""}
              ${m ? `<button type="button" class="btn btn-secondary btn-sm reopen-btn" data-req-id="${g.id}">↻ Reopen Request (+72h)</button>` : ""}
            </div>

            ${g.quotations.length ? `
              <div class="table-wrap" style="margin-top:8px;">
                <table>
                  <thead>
                    <tr>
                      <th>Seller &amp; Reputation</th>
                      <th>Fitment &amp; Condition</th>
                      <th>Quote Breakdown</th>
                      <th>Warranty &amp; ETA</th>
                      <th>Status &amp; Counteroffers</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${g.quotations.map((_) => {
          const w = (h || _.seller_id === G.user.id) && ["open", "quoted", "reopened"].includes(g.status), L = h && ["open", "quoted", "reopened"].includes(g.status);
          return `
                        <tr>
                          <td>
                            <strong>${o(_.seller_name)}</strong>
                            <div class="small-text muted">${o(_.seller_city || "")} • ★ ${Number(_.seller_rating || 0).toFixed(1)} (${_.seller_completed_orders} orders)</div>
                          </td>
                          <td>
                            ${he(_.fitment_label, _.fitment_confidence === "confirmed_fit" ? "accent" : "warn", "•")}
                            <div class="small-text muted">${o(_.condition.replaceAll("_", " "))}</div>
                          </td>
                          <td class="tabular">
                            Unit: ${ee(_.effective_unit_price)}<br/>
                            Delivery: ${ee(_.delivery_fee)}<br/>
                            <strong>Total: ${ee(_.effective_total)}</strong>
                          </td>
                          <td class="small-text">${o(_.warranty_terms)}<div class="muted">${_.delivery_days} day(s)</div></td>
                          <td>
                            ${Te(_.status)}
                            ${_.counter_offers.map((H) => `<div class="small-text muted">${o(H.sender_role)}: ${ee(H.proposed_price)} (${o(H.status)})</div>`).join("")}
                          </td>
                          <td>
                            <div class="stack" style="gap:6px;">
                              ${w ? `<button type="button" class="btn btn-secondary btn-sm counter-btn" data-quote-id="${_.id}" data-unit="${_.effective_unit_price}">Counteroffer</button>` : ""}
                              ${L ? `<button type="button" class="btn btn-success btn-sm accept-btn" data-quote-id="${_.id}" data-total="${_.effective_total}">Accept (Simulated Order)</button>` : ""}
                            </div>
                          </td>
                        </tr>`;
        }).join("")}
                  </tbody>
                </table>
              </div>` : '<p class="small-text muted">No quotations submitted yet.</p>'}
          </article>`;
      }).join(""), f.querySelectorAll(".reopen-btn").forEach((g) => {
        g.addEventListener("click", async () => {
          try {
            await q(`/api/reverse-auction/requests/${g.dataset.reqId}/reopen`, { method: "POST" }), T("Request reopened for 72 hours!", "success"), p();
          } catch (h) {
            T(h.message, "error");
          }
        });
      }), f.querySelectorAll(".quote-btn").forEach((g) => {
        g.addEventListener("click", () => {
          Ve(`Submit Quotation for Request #${g.dataset.reqId}`, `
            <form id="quote-form" class="form-grid">
              <div class="field"><label>Unit Price (₹)</label><input name="unit_price" type="number" min="1" required/></div>
              <div class="field"><label>Delivery Fee (₹)</label><input name="delivery_fee" type="number" min="0" value="150" required/></div>
              <div class="field"><label>Condition</label><select name="condition"><option value="new_oem">New OEM</option><option value="new_aftermarket">New Aftermarket</option><option value="refurbished">Refurbished</option><option value="used">Used</option></select></div>
              <div class="field"><label>Fitment Confidence</label><select name="fitment_confidence"><option value="confirmed_fit">Confirmed fit</option><option value="possible_match">Possible match</option></select></div>
              <div class="field"><label>Delivery ETA (days)</label><input name="delivery_days" type="number" min="1" max="60" value="3" required/></div>
              <div class="field"><label>Warranty Terms</label><input name="warranty_terms" required value="6 months replacement warranty"/></div>
              <div class="field full"><label>Notes</label><textarea name="notes" placeholder="OEM verification or batch details"></textarea></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Submit Quotation</button></div>
            </form>
          `, (h) => {
            h.querySelector("#quote-form").addEventListener("submit", async (k) => {
              k.preventDefault();
              const m = new FormData(k.target);
              try {
                await q(`/api/reverse-auction/requests/${g.dataset.reqId}/quotations`, {
                  method: "POST",
                  body: {
                    unit_price: Number(m.get("unit_price")),
                    delivery_fee: Number(m.get("delivery_fee")),
                    condition: m.get("condition"),
                    fitment_confidence: m.get("fitment_confidence"),
                    delivery_days: Number(m.get("delivery_days")),
                    warranty_terms: m.get("warranty_terms"),
                    notes: m.get("notes") || null
                  }
                }), Fe(), T("Quotation submitted!", "success"), p();
              } catch (_) {
                T(_.message, "error");
              }
            });
          });
        });
      }), f.querySelectorAll(".counter-btn").forEach((g) => {
        g.addEventListener("click", () => {
          Ve("Submit Counteroffer", `
            <form id="counter-form" class="form-grid">
              <div class="field full"><label>Proposed Unit Price (₹)</label><input name="proposed_price" type="number" min="1" required value="${o(g.dataset.unit)}"/></div>
              <div class="field full"><label>Message</label><input name="message" placeholder="e.g. Can you match this price with 2-day shipping?"/></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Send Counteroffer</button></div>
            </form>
          `, (h) => {
            h.querySelector("#counter-form").addEventListener("submit", async (k) => {
              k.preventDefault();
              const m = new FormData(k.target);
              try {
                await q(`/api/reverse-auction/quotations/${g.dataset.quoteId}/counter`, {
                  method: "POST",
                  body: { proposed_price: Number(m.get("proposed_price")), message: m.get("message") || null }
                }), Fe(), T("Counteroffer sent!", "success"), p();
              } catch (_) {
                T(_.message, "error");
              }
            });
          });
        });
      }), f.querySelectorAll(".accept-btn").forEach((g) => {
        g.addEventListener("click", () => {
          Ve("Confirm Simulated Order Acceptance", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED ORDER CONFIRMATION:</strong> Total ${ee(g.dataset.total)}.
              This academic prototype records a simulated order and commission entry — no real payment is processed.
            </div>
            <form id="accept-quote-form" class="form-grid">
              <div class="field full">
                <label>Payment Mode (Simulated)</label>
                <select name="payment_method">
                  <option value="simulated_upi">Simulated UPI</option>
                  <option value="simulated_card">Simulated Card</option>
                  <option value="direct_agreed">Direct Offline Cash/Transfer</option>
                </select>
              </div>
              <div class="field full">
                <label style="display:flex;align-items:center;gap:8px;font-weight:500;">
                  <input type="checkbox" name="confirm_simulated_order" required style="width:auto;"/>
                  I confirm creating this clearly labelled simulated demo order.
                </label>
              </div>
              <div class="field full"><button type="submit" class="btn btn-success">Accept Quote &amp; Create Demo Order</button></div>
            </form>
          `, (h) => {
            h.querySelector("#accept-quote-form").addEventListener("submit", async (k) => {
              k.preventDefault();
              const m = new FormData(k.target);
              try {
                const _ = await q(`/api/reverse-auction/quotations/${g.dataset.quoteId}/accept`, {
                  method: "POST",
                  body: { confirm_simulated_order: !0, payment_method: m.get("payment_method") }
                });
                Fe(), T(`Simulated Order #${_.order.id} created!`, "success"), p();
              } catch (_) {
                T(_.message, "error");
              }
            });
          });
        });
      });
    } catch (d) {
      f.innerHTML = `<div class="alert alert-danger">${o(d.message)}</div>`;
    }
  };
  c.querySelectorAll(".ra-scope").forEach((f) => {
    f.addEventListener("click", () => {
      $ = f.dataset.scope, p();
    });
  }), document.getElementById("btn-new-part-req").addEventListener("click", () => {
    Ve("Post Reverse Auction Part Request", `
      <form id="new-req-form" class="form-grid">
        <div class="field full">
          <label>Auto-fill from My Garage (optional)</label>
          <select id="ra-gv-pick" name="garage_vehicle_id">
            <option value="">-- Enter manually --</option>
            ${s.filter((f) => f.vehicle.category === "bike").map((f) => `<option value="${f.garage_vehicle.id}" data-cat="bike" data-make="${o(f.vehicle.make)}" data-model="${o(f.vehicle.model)}" data-year="${f.vehicle.year}">${o(f.vehicle.year)} ${o(f.vehicle.make)} ${o(f.vehicle.model)}</option>`).join("")}
          </select>
        </div>
        <input type="hidden" id="ra-cat" name="vehicle_category" value="bike"/>
        <div class="field"><label>Category</label><input value="Motorcycle (2-Wheeler)" disabled/></div>
        <div class="field"><label>Year</label><input id="ra-year" name="year" type="number" value="2022" required/></div>
        <div class="field"><label>Make</label><input id="ra-make" name="make" required placeholder="e.g. KTM, Royal Enfield"/></div>
        <div class="field"><label>Model</label><input id="ra-model" name="model" required placeholder="e.g. 390 Duke, Classic 350"/></div>
        <div class="field"><label>Part Name</label><input name="part_name" required placeholder="e.g. Front Brake Pad Set"/></div>
        <div class="field"><label>Part Category</label><input name="part_category" required value="Brakes"/></div>
        <div class="field"><label>OEM Number (optional)</label><input name="oem_number"/></div>
        <div class="field"><label>Condition Preference</label><select name="condition_pref"><option value="any">Any</option><option value="new_oem">New OEM</option><option value="new_aftermarket">New Aftermarket</option><option value="refurbished">Refurbished</option><option value="used">Used</option></select></div>
        <div class="field"><label>Quantity</label><input name="quantity" type="number" min="1" value="1" required/></div>
        <div class="field"><label>Max Budget (₹, optional)</label><input name="budget_max" type="number" min="100"/></div>
        <div class="field"><label>Location</label><input name="location" required value="${o(G.user.city || "Pune")}"/></div>
        <div class="field"><label>Expiry (hours)</label><input name="expires_in_hours" type="number" min="1" max="720" value="72"/></div>
        <div class="field full"><label>Notes</label><textarea name="notes"></textarea></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Post Part Request</button></div>
      </form>
    `, (f) => {
      f.querySelector("#ra-gv-pick").addEventListener("change", (d) => {
        const g = d.target.selectedOptions[0];
        g && g.value && (f.querySelector("#ra-cat").value = g.dataset.cat, f.querySelector("#ra-make").value = g.dataset.make, f.querySelector("#ra-model").value = g.dataset.model, f.querySelector("#ra-year").value = g.dataset.year);
      }), f.querySelector("#new-req-form").addEventListener("submit", async (d) => {
        d.preventDefault();
        const g = new FormData(d.target);
        try {
          await q("/api/reverse-auction/requests", {
            method: "POST",
            body: {
              garage_vehicle_id: g.get("garage_vehicle_id") ? Number(g.get("garage_vehicle_id")) : null,
              vehicle_category: g.get("vehicle_category"),
              make: g.get("make"),
              model: g.get("model"),
              year: Number(g.get("year")),
              part_name: g.get("part_name"),
              part_category: g.get("part_category"),
              oem_number: g.get("oem_number") || null,
              condition_pref: g.get("condition_pref"),
              quantity: Number(g.get("quantity")),
              budget_max: g.get("budget_max") ? Number(g.get("budget_max")) : null,
              location: g.get("location"),
              expires_in_hours: Number(g.get("expires_in_hours")),
              notes: g.get("notes") || null
            }
          }), Fe(), $ = "mine", T("Part request posted!", "success"), p();
        } catch (h) {
          T(h.message, "error");
        }
      });
    });
  }), await p();
}
function ad(c = "") {
  const v = String(c || "").match(/(\d+(?:\.\d+)?)\s*cc/i);
  return v ? Number(v[1]) : null;
}
function _p(c) {
  if (!c.length) return "";
  const v = Math.max(...c.map((d) => Number(d.asking_price) || 1), 1), s = Math.max(...c.map((d) => Number(d.vehicle.odometer_km) || 1), 1), $ = 54, p = c.length * $ + 34, f = c.map((d, g) => {
    const h = d.vehicle, k = g * $ + 22, m = Math.max(12, Math.round(Number(d.asking_price) / v * 230)), _ = Math.max(12, Math.round(Number(h.odometer_km) / s * 230));
    return `
        <text x="6" y="${k + 12}" font-size="11.5" font-weight="700" fill="#ffffff">${o(h.make)} ${o(h.model)}</text>
        <rect x="175" y="${k}" width="${m}" height="12" rx="2" fill="#ff5a00"/>
        <text x="${182 + m}" y="${k + 10}" font-size="10.5" fill="#ffb185">${o(ee(d.asking_price))}</text>
        <rect x="175" y="${k + 17}" width="${_}" height="10" rx="2" fill="#4be398"/>
        <text x="${182 + _}" y="${k + 26}" font-size="10.5" fill="#adb4c2">${o(Je(h.odometer_km))}</text>
      `;
  }).join("");
  return `
    <div class="card section-block">
      <div class="flex-between" style="margin-bottom:10px;">
        <h2 class="h3">Visual Price vs. Odometer Snapshot</h2>
        <div class="flex-row small-text muted">
          <span><span style="display:inline-block;width:10px;height:10px;background:#ff5a00;border-radius:2px;margin-right:4px;"></span>Asking Price</span>
          <span><span style="display:inline-block;width:10px;height:10px;background:#4be398;border-radius:2px;margin-right:4px;"></span>Odometer (km)</span>
        </div>
      </div>
      <svg viewBox="0 0 540 ${p}" width="100%" role="img" aria-label="Motorcycle price and odometer visual comparison">${f}</svg>
    </div>`;
}
async function $p(c) {
  var g;
  c.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Side-by-Side Specification Matrix</span>
        <h1 class="h1" style="margin-top:10px;">Compare Motorcycles</h1>
        <p class="muted">Compare up to 3 motorcycles across price, mileage, engine displacement, PPI inspection verdict, and seller trust checks.</p>
      </div>
      <div class="flex-row">
        <a href="/bikes" data-link class="btn btn-secondary btn-sm">Browse All Bikes</a>
        <button type="button" id="cmp-clear-btn" class="btn btn-ghost btn-sm">Clear Selection</button>
      </div>
    </div>

    <div id="compare-root">
      <div class="state-box"><div class="spinner"></div><p>Loading motorcycles for comparison...</p></div>
    </div>
  `;
  const v = document.getElementById("compare-root");
  let s = [], $ = !1;
  try {
    s = (await q("/api/listings?category=bike&page_size=50")).items || [];
  } catch (h) {
    v.innerHTML = `<div class="alert alert-danger">${o(h.message)}</div>`;
    return;
  }
  if (!s.length) {
    v.innerHTML = ot(
      "No motorcycles available to compare",
      "Seed demo listings or approve a bike listing first.",
      '<a href="/bikes" data-link class="btn btn-primary btn-sm">Go to Motorcycles</a>'
    );
    return;
  }
  const f = (new URLSearchParams(window.location.search).get("ids") || "").split(",").map((h) => Number(h.trim())).filter((h) => s.some((k) => k.id === h));
  if (f.length)
    Ht(f);
  else {
    const h = gt().filter((k) => s.some((m) => m.id === k));
    if (h.length >= 2)
      Ht(h);
    else if (s.length >= 2) {
      const k = h.length === 1 ? [h[0], s.find((m) => m.id !== h[0]).id] : [s[0].id, s[1].id];
      Ht(k);
    } else s.length === 1 && Ht([s[0].id]);
  }
  const d = async () => {
    var oe;
    const h = gt().filter((C) => s.some((z) => z.id === C)), k = [h[0] || "", h[1] || "", h[2] || ""], _ = (await Promise.all(
      h.map(
        (C) => q(`/api/listings/${C}`).then((z) => z.listing).catch(() => s.find((z) => z.id === C))
      )
    )).filter(Boolean), w = _.length ? Math.min(..._.map((C) => Number(C.asking_price))) : null, L = _.length ? Math.min(..._.map((C) => Number(C.vehicle.odometer_km))) : null, H = _.length ? Math.max(..._.map((C) => Number(C.vehicle.year))) : null, Q = _.map((C) => ad(C.vehicle.engine_spec)).filter((C) => C !== null), te = Q.length ? Math.max(...Q) : null, De = _.length ? Math.max(..._.map((C) => {
      var z;
      return Number(((z = C.completeness) == null ? void 0 : z.completeness_score) || 0);
    })) : null, Oe = (/* @__PURE__ */ new Date()).getFullYear(), B = [
      {
        label: "Asking Price",
        values: _.map((C) => {
          const z = _.length > 1 && Number(C.asking_price) === w;
          return `<strong>${ee(C.asking_price)}</strong>${z ? '<span class="cmp-winner">Lowest Price</span>' : ""}`;
        }),
        raw: _.map((C) => String(C.asking_price))
      },
      {
        label: "Negotiability",
        values: _.map((C) => C.negotiable ? "Negotiable" : "Fixed price"),
        raw: _.map((C) => String(!!C.negotiable))
      },
      {
        label: "Model Year",
        values: _.map((C) => {
          const z = _.length > 1 && Number(C.vehicle.year) === H;
          return `${o(C.vehicle.year)}${z ? '<span class="cmp-winner">Newest</span>' : ""}`;
        }),
        raw: _.map((C) => String(C.vehicle.year))
      },
      {
        label: "Odometer",
        values: _.map((C) => {
          const z = _.length > 1 && Number(C.vehicle.odometer_km) === L;
          return `${Je(C.vehicle.odometer_km)}${z ? '<span class="cmp-winner">Lowest Km</span>' : ""}`;
        }),
        raw: _.map((C) => String(C.vehicle.odometer_km))
      },
      {
        label: "Avg. Annual Usage",
        values: _.map((C) => {
          const z = Math.max(1, Oe - Number(C.vehicle.year));
          return `${Je(Math.round(Number(C.vehicle.odometer_km) / z))} / yr`;
        }),
        raw: _.map((C) => String(Math.round(Number(C.vehicle.odometer_km) / Math.max(1, Oe - Number(C.vehicle.year)))))
      },
      {
        label: "Engine / Displacement",
        values: _.map((C) => {
          const z = ad(C.vehicle.engine_spec), de = _.length > 1 && z !== null && te !== null && z === te && new Set(Q).size > 1;
          return `${o(C.vehicle.engine_spec || "Not specified")}${de ? '<span class="cmp-winner">Largest CC</span>' : ""}`;
        }),
        raw: _.map((C) => String(C.vehicle.engine_spec || ""))
      },
      {
        label: "Fuel & Gearbox",
        values: _.map((C) => `${o(C.vehicle.fuel_type)} · ${o(C.vehicle.transmission)}`),
        raw: _.map((C) => `${C.vehicle.fuel_type}|${C.vehicle.transmission}`)
      },
      {
        label: "Color Finish",
        values: _.map((C) => o(C.vehicle.color || "Not specified")),
        raw: _.map((C) => String(C.vehicle.color || ""))
      },
      {
        label: "Location",
        values: _.map((C) => `${o(C.vehicle.city || "India")}${C.vehicle.state ? `, ${o(C.vehicle.state)}` : ""}`),
        raw: _.map((C) => `${C.vehicle.city}|${C.vehicle.state}`)
      },
      {
        label: "Approved PPI Verdict",
        values: _.map(
          (C) => C.approved_inspection ? `${he(`PPI ${C.approved_inspection.recommendation}`, C.approved_inspection.recommendation === "BUY" ? "success" : "warn", "✓")} <div class="small-text muted" style="margin-top:4px;">${o(C.approved_inspection.report_date)}</div>` : '<span class="muted">No approved PPI yet</span>'
        ),
        raw: _.map((C) => {
          var z;
          return ((z = C.approved_inspection) == null ? void 0 : z.recommendation) || "none";
        })
      },
      {
        label: "Listing Completeness",
        values: _.map((C) => {
          var Ce;
          const z = (Ce = C.completeness) == null ? void 0 : Ce.completeness_score;
          if (z == null) return "—";
          const de = _.length > 1 && Number(z) === De && new Set(_.map((We) => {
            var ct;
            return (ct = We.completeness) == null ? void 0 : ct.completeness_score;
          })).size > 1;
          return `${z} / 100${de ? '<span class="cmp-winner">Most Complete</span>' : ""}`;
        }),
        raw: _.map((C) => {
          var z;
          return String(((z = C.completeness) == null ? void 0 : z.completeness_score) ?? "");
        })
      },
      {
        label: "Document Review",
        values: _.map(
          (C) => he(C.document_review_state.replaceAll("_", " "), C.document_review_state === "reviewed" ? "success" : "warn", "•")
        ),
        raw: _.map((C) => C.document_review_state)
      },
      {
        label: "Seller & Trust Badges",
        values: _.map((C) => {
          var z, de, Ce;
          return `
          <div><strong>${o(((z = C.seller) == null ? void 0 : z.display_name) || "Seller")}</strong> <span class="small-text muted">(${o((((de = C.seller) == null ? void 0 : de.seller_type) || "").replaceAll("_", " "))})</span></div>
          <div class="flex-row" style="margin-top:6px;">${Xl(((Ce = C.seller) == null ? void 0 : Ce.verified_badges) || [])}</div>
        `;
        }),
        raw: _.map((C) => {
          var z, de;
          return `${(z = C.seller) == null ? void 0 : z.display_name}|${(((de = C.seller) == null ? void 0 : de.verified_badges) || []).join(",")}`;
        })
      },
      {
        label: "Lifecycle Actions",
        values: _.map((C) => `
          <div class="flex-row">
            <a href="/listings/${C.id}" data-link class="btn btn-primary btn-sm">Inspect →</a>
            <a href="/parts?vehicle_category=bike&make=${encodeURIComponent(C.vehicle.make)}&model=${encodeURIComponent(C.vehicle.model)}&year=${C.vehicle.year}" data-link class="btn btn-secondary btn-sm">Parts</a>
          </div>
        `),
        raw: _.map((C) => String(C.id)),
        alwaysShow: !0
      }
    ], se = $ ? B.filter((C) => C.alwaysShow || new Set(C.raw).size > 1) : B;
    v.innerHTML = `
      <div class="card section-block">
        <div class="flex-between" style="margin-bottom:14px;">
          <div>
            <h2 class="h3">Select Up to 3 Motorcycles</h2>
            <p class="small-text muted" style="margin:0;">Pick any approved bikes below or click <strong>+ Compare</strong> on any listing card.</p>
          </div>
          <label class="flex-row small-text" style="cursor:pointer;">
            <input type="checkbox" id="cmp-diff-toggle" ${$ ? "checked" : ""} style="width:auto;" />
            <span>Highlight Differences Only</span>
          </label>
        </div>

        <div class="compare-slot-bar">
          ${[0, 1, 2].map(
      (C) => `
            <div class="field">
              <label for="cmp-slot-${C}">Motorcycle Slot ${C + 1}${C === 2 ? " (Optional)" : ""}</label>
              <select id="cmp-slot-${C}" class="cmp-slot-select" data-slot="${C}">
                <option value="">— None —</option>
                ${s.map(
        (z) => `
                  <option value="${z.id}" ${Number(k[C]) === z.id ? "selected" : ""}>
                    ${o(z.vehicle.year)} ${o(z.vehicle.make)} ${o(z.vehicle.model)} (${ee(z.asking_price)})
                  </option>`
      ).join("")}
              </select>
            </div>`
    ).join("")}
        </div>
      </div>

      ${_.length === 0 ? ot("No motorcycles selected", "Choose 2 or 3 motorcycles from the slots above to compare specs side-by-side.") : `
        <div class="compare-matrix-wrap section-block">
          <table class="compare-table">
            <thead>
              <tr>
                <th class="cmp-metric-col">Specification</th>
                ${_.map((C) => {
      var Ce, We;
      const z = C.vehicle;
      return `
                      <th class="compare-bike-head">
                        <div class="compare-bike-photo">${(We = (Ce = C.gallery) == null ? void 0 : Ce[0]) != null && We.url ? `<img src="${o(C.gallery[0].url)}" alt="${o(z.year + " " + z.make + " " + z.model)}" />` : Sn()}</div>
                        <div class="flex-between" style="align-items:flex-start;">
                          <div>
                            <div class="small-text" style="color:var(--accent);font-weight:800;letter-spacing:0.12em;text-transform:uppercase;">${o(z.make)} · ${o(z.year)}</div>
                            <a href="/listings/${C.id}" data-link style="font-size:17px;font-weight:800;color:#ffffff;text-transform:uppercase;">${o(z.model)}</a>
                            <div class="small-text muted">${o(z.variant || "")}</div>
                          </div>
                          <button type="button" class="btn btn-ghost btn-sm cmp-remove-btn" data-id="${C.id}" title="Remove from comparison">✕</button>
                        </div>
                      </th>`;
    }).join("")}
              </tr>
            </thead>
            <tbody>
              ${se.map((C) => `
                    <tr class="${new Set(C.raw).size > 1 ? "cmp-row-diff" : ""}">
                      <td class="cmp-metric-col">${o(C.label)}</td>
                      ${C.values.map((de) => `<td class="tabular">${de}</td>`).join("")}
                    </tr>`).join("")}
            </tbody>
          </table>
        </div>

        ${_p(_)}
      `}
    `, (oe = document.getElementById("cmp-diff-toggle")) == null || oe.addEventListener("change", (C) => {
      $ = C.target.checked, d();
    }), v.querySelectorAll(".cmp-slot-select").forEach((C) => {
      C.addEventListener("change", () => {
        const z = [];
        v.querySelectorAll(".cmp-slot-select").forEach((de) => {
          const Ce = Number(de.value);
          Ce && !z.includes(Ce) && z.push(Ce);
        }), Ht(z), d();
      });
    }), v.querySelectorAll(".cmp-remove-btn").forEach((C) => {
      C.addEventListener("click", () => {
        const z = Number(C.dataset.id);
        Ht(gt().filter((de) => de !== z)), d();
      });
    });
  };
  (g = document.getElementById("cmp-clear-btn")) == null || g.addEventListener("click", () => {
    hp(), d();
  }), await d();
}
async function Sp(c) {
  if (!Ae("individual_seller", "dealer", "admin")) {
    c.innerHTML = Xa("individual_seller, dealer, or admin");
    return;
  }
  c.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Vehicle Listing Operations</span>
        <h1 class="h1" style="margin-top:10px;">Seller / Dealer Workspace</h1>
        <p class="muted">Submit motorcycle listings for admin review, attach private ownership docs safely, and manage active listings.</p>
      </div>
      <button type="button" id="btn-new-listing" class="btn btn-primary">+ Submit Vehicle Listing</button>
    </div>
    <div id="seller-listings-root"><div class="spinner"></div></div>
  `;
  const v = async () => {
    const s = document.getElementById("seller-listings-root");
    try {
      const $ = await q("/api/listings/mine");
      if (!$.items.length) {
        s.innerHTML = '<div class="state-box"><p>No listings submitted yet. Click "+ Submit Vehicle Listing" above.</p></div>';
        return;
      }
      s.innerHTML = `
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID &amp; Vehicle</th><th>Price</th><th>Listing State</th><th>Doc Review</th><th>Actions</th></tr></thead>
            <tbody>
              ${$.items.map(
        (p) => `
                <tr>
                  <td><a href="/listings/${p.id}" data-link><strong>#${p.id} ${o(p.vehicle.year)} ${o(p.vehicle.make)} ${o(p.vehicle.model)}</strong></a></td>
                  <td class="tabular">${ee(p.asking_price)}</td>
                  <td>${Te(p.listing_state)}</td>
                  <td>${Te(p.document_review_state)}</td>
                  <td class="flex-row">
                    ${p.listing_state === "approved" ? `<button type="button" class="btn btn-secondary btn-sm mod-own-btn" data-id="${p.id}" data-state="paused">Pause</button>` : ""}
                    ${p.listing_state === "paused" || p.listing_state === "rejected" ? `<button type="button" class="btn btn-secondary btn-sm mod-own-btn" data-id="${p.id}" data-state="pending_review">Resubmit</button>` : ""}
                    ${p.listing_state !== "sold" && p.listing_state !== "rejected" ? `<button type="button" class="btn btn-ghost btn-sm mod-own-btn" data-id="${p.id}" data-state="sold">Mark Sold</button>` : ""}
                  </td>
                </tr>`
      ).join("")}
            </tbody>
          </table>
        </div>`, s.querySelectorAll(".mod-own-btn").forEach((p) => {
        p.addEventListener("click", async () => {
          try {
            await q(`/api/listings/${p.dataset.id}/moderate`, {
              method: "PATCH",
              body: { listing_state: p.dataset.state }
            }), T(`Listing updated to ${p.dataset.state}.`, "success"), v();
          } catch (f) {
            T(f.message, "error");
          }
        });
      });
    } catch ($) {
      s.innerHTML = `<div class="alert alert-danger">${o($.message)}</div>`;
    }
  };
  document.getElementById("btn-new-listing").addEventListener("click", () => {
    Ve("Submit Motorcycle Listing (Requires Admin Review)", `
      <form id="create-listing-form" class="form-grid">
        <input type="hidden" name="category" value="bike"/>
        <div class="field"><label>Category</label><input value="Motorcycle (2-Wheeler)" disabled/></div>
        <div class="field"><label>Year</label><input name="year" type="number" min="1980" max="2027" value="2022" required/></div>
        <div class="field"><label>Make</label><input name="make" required placeholder="e.g. KTM"/></div>
        <div class="field"><label>Model</label><input name="model" required placeholder="e.g. 390 Duke"/></div>
        <div class="field"><label>Variant</label><input name="variant" placeholder="e.g. BS6 Quickshifter+"/></div>
        <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" min="0" value="8400" required/></div>
        <div class="field"><label>Fuel</label><input name="fuel_type" value="Petrol" required/></div>
        <div class="field"><label>Transmission</label><input name="transmission" value="Manual" required/></div>
        <div class="field"><label>Asking Price (₹)</label><input name="asking_price" type="number" min="1000" value="245000" required/></div>
        <div class="field"><label>City</label><input name="city" value="${o(G.user.city || "Pune")}" required/></div>
        <div class="field"><label>State</label><input name="state" value="${o(G.user.state || "Maharashtra")}" required/></div>
        <div class="field"><label>Masked Reg Prefix</label><input name="reg_prefix_masked" placeholder="e.g. MH-12-XX"/></div>
        <div class="field full"><label>Description</label><textarea name="description" required minlength="10" placeholder="Service history, ownership count, tyre condition..."></textarea></div>
        <div class="field"><label>Public Photo (JPG/PNG/WEBP)</label><input id="lst-photo" type="file" accept="image/jpeg,image/png,image/webp"/></div>
        <div class="field"><label>Private RC/Ownership Doc (Never Public)</label><input id="lst-priv" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Submit Listing</button></div>
      </form>
    `, (s) => {
      s.querySelector("#create-listing-form").addEventListener("submit", async ($) => {
        $.preventDefault();
        const p = new FormData($.target);
        try {
          const f = [], d = [], g = s.querySelector("#lst-photo").files[0], h = s.querySelector("#lst-priv").files[0];
          g && f.push((await En(g, "public_listing", "listing")).file.id), h && d.push((await En(h, "private_doc", "listing")).file.id);
          const k = await q("/api/listings", {
            method: "POST",
            body: {
              category: p.get("category"),
              year: Number(p.get("year")),
              make: p.get("make"),
              model: p.get("model"),
              variant: p.get("variant") || null,
              odometer_km: Number(p.get("odometer_km")),
              fuel_type: p.get("fuel_type"),
              transmission: p.get("transmission"),
              asking_price: Number(p.get("asking_price")),
              city: p.get("city"),
              state: p.get("state"),
              reg_prefix_masked: p.get("reg_prefix_masked") || null,
              description: p.get("description"),
              gallery_file_ids: f,
              private_doc_file_ids: d
            }
          });
          Fe(), T(`Listing #${k.listing.id} submitted (${k.listing.listing_state})!`, "success"), v();
        } catch (f) {
          T(f.message, "error");
        }
      });
    });
  }), await v();
}
async function Ep(c) {
  if (!Ae("parts_seller", "admin")) {
    c.innerHTML = Xa("parts_seller or admin");
    return;
  }
  c.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Spare Parts Inventory</span>
        <h1 class="h1" style="margin-top:10px;">Parts Seller Workspace</h1>
        <p class="muted">Publish spare-part inventory with fitment metadata and quote open Reverse Auction buyer requests.</p>
      </div>
      <a href="/reverse-auction" data-link class="btn btn-primary">Open Reverse Auction Quotes</a>
    </div>

    <form id="add-part-listing-form" class="card form-grid section-block">
      <h2 class="h2 full">Create New Spare Part Listing</h2>
      <div class="field"><label>Part Name</label><input name="name" required placeholder="e.g. Ceramic Front Brake Pad Set"/></div>
      <div class="field"><label>Category</label><input name="category" required value="Brakes"/></div>
      <div class="field"><label>System Zone</label><select name="system_zone"><option value="brakes">Brakes</option><option value="engine">Engine</option><option value="filters_fluids">Filters &amp; Fluids</option><option value="suspension">Suspension</option><option value="electrical">Electrical</option><option value="transmission">Transmission</option><option value="body">Body</option></select></div>
      <div class="field"><label>Brand</label><input name="brand" required placeholder="e.g. Bosch, TVS Girling"/></div>
      <div class="field"><label>OEM Part Number</label><input name="oem_number" placeholder="e.g. 55810M75J00"/></div>
      <div class="field"><label>Condition</label><select name="condition"><option value="new_oem">New OEM</option><option value="new_aftermarket">New Aftermarket</option><option value="refurbished">Refurbished</option><option value="used">Used</option></select></div>
      <input type="hidden" name="vehicle_category" value="bike"/>
      <div class="field"><label>Vehicle Category</label><input value="Motorcycle (2-Wheeler)" disabled/></div>
      <div class="field"><label>Compatible Make</label><input name="fitment_make" required placeholder="e.g. KTM, Royal Enfield"/></div>
      <div class="field"><label>Compatible Model</label><input name="fitment_model" required placeholder="e.g. 390 Duke, Classic 350"/></div>
      <div class="field"><label>Fitment Confidence</label><select name="fitment_confidence"><option value="confirmed_fit">Confirmed fit</option><option value="possible_match">Possible match</option></select></div>
      <div class="field"><label>Year From</label><input name="year_from" type="number" value="2018" required/></div>
      <div class="field"><label>Year To</label><input name="year_to" type="number" value="2025" required/></div>
      <div class="field"><label>Price (₹)</label><input name="price" type="number" min="1" required value="1850"/></div>
      <div class="field"><label>Stock Qty</label><input name="stock_qty" type="number" min="0" required value="8"/></div>
      <div class="field"><label>Warranty Terms</label><input name="warranty_terms" required value="6 months manufacturer warranty"/></div>
      <div class="field"><label>Return Terms</label><input name="return_terms" required value="7-day unused box return"/></div>
      <div class="field"><label>Seller Location</label><input name="location" required value="${o(G.user.city || "Pune")}"/></div>
      <div class="field" style="justify-content:center;"><label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="is_safety_critical" style="width:auto;"/> Safety-Critical Part</label></div>
      <div class="field full"><button type="submit" class="btn btn-primary">Publish Spare Part Listing</button></div>
    </form>
  `, document.getElementById("add-part-listing-form").addEventListener("submit", async (v) => {
    v.preventDefault();
    const s = new FormData(v.target);
    try {
      await q("/api/parts/listings", {
        method: "POST",
        body: {
          name: s.get("name"),
          category: s.get("category"),
          system_zone: s.get("system_zone"),
          brand: s.get("brand"),
          oem_number: s.get("oem_number") || null,
          condition: s.get("condition"),
          vehicle_category: s.get("vehicle_category"),
          fitment_make: s.get("fitment_make"),
          fitment_model: s.get("fitment_model"),
          fitment_confidence: s.get("fitment_confidence"),
          year_from: Number(s.get("year_from")),
          year_to: Number(s.get("year_to")),
          price: Number(s.get("price")),
          stock_qty: Number(s.get("stock_qty")),
          warranty_terms: s.get("warranty_terms"),
          return_terms: s.get("return_terms"),
          location: s.get("location"),
          is_safety_critical: s.get("is_safety_critical") === "on"
        }
      }), T("Part listing published!", "success"), v.target.reset();
    } catch ($) {
      T($.message, "error");
    }
  });
}
async function xp(c) {
  if (!Ae("inspector", "garage_partner", "admin")) {
    c.innerHTML = Xa("inspector, garage_partner, or admin");
    return;
  }
  let v;
  try {
    v = await q("/api/inspections/bookings?scope=assigned");
  } catch ($) {
    c.innerHTML = `<div class="alert alert-danger">${o($.message)}</div>`;
    return;
  }
  c.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Inspection &amp; Workshop Queue</span>
        <h1 class="h1" style="margin-top:10px;">Inspector &amp; Garage Partner Queue</h1>
        <p class="muted">Accept/reject assigned PPI slots, record 12-section checklist findings &amp; photo evidence, or log provider-verified garage service records.</p>
      </div>
      <a href="/inspections" data-link class="btn btn-primary">Open Inspection Workbench</a>
    </div>
    <div class="table-wrap section-block">
      <table>
        <thead><tr><th>Booking</th><th>Vehicle</th><th>Location</th><th>Acceptance</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          ${v.bookings.map(
    ($) => `
            <tr>
              <td>#${$.id}</td>
              <td>${o($.year)} ${o($.make)} ${o($.model)}</td>
              <td>${o($.location)}</td>
              <td>${Te($.acceptance_state || "assigned")}</td>
              <td>${Te($.status)}</td>
              <td><a href="/inspections?booking=${$.id}" data-link class="btn btn-secondary btn-sm">Open Checklist</a></td>
            </tr>`
  ).join("") || '<tr><td colspan="6" class="muted">No assignments currently queued for your account.</td></tr>'}
        </tbody>
      </table>
    </div>
    ${Ae("garage_partner", "admin") ? `
      <form id="pv-service-form" class="card form-grid">
        <h2 class="h2 full">Log Provider-Verified Service Record (For Customer Garage Vehicle)</h2>
        <div class="field"><label>Garage Vehicle ID</label><input name="garage_vehicle_id" type="number" min="1" required/></div>
        <div class="field"><label>Date</label><input name="service_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
        <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="30000"/></div>
        <div class="field"><label>Workshop Name</label><input name="workshop_name" required value="${o(G.profiles.garage_partner ? G.profiles.garage_partner.workshop_name : G.user.full_name)}"/></div>
        <div class="field"><label>Total Cost (₹)</label><input name="total_cost" type="number" min="0" required value="3200"/></div>
        <div class="field full"><label>Verified Work Performed</label><textarea name="work_performed" required></textarea></div>
        <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Record Provider-Verified Service</button></div>
      </form>` : ""}
  `;
  const s = document.getElementById("pv-service-form");
  s && s.addEventListener("submit", async ($) => {
    $.preventDefault();
    const p = new FormData($.target);
    try {
      await q(`/api/garage/vehicles/${p.get("garage_vehicle_id")}/services/provider-verified`, {
        method: "POST",
        body: {
          service_date: p.get("service_date"),
          odometer_km: Number(p.get("odometer_km")),
          workshop_name: p.get("workshop_name"),
          work_performed: p.get("work_performed"),
          total_cost: Number(p.get("total_cost"))
        }
      }), T("Provider-verified service record saved!", "success"), $.target.reset();
    } catch (f) {
      T(f.message, "error");
    }
  });
}
async function Cp(c) {
  if (!Ae("admin")) {
    c.innerHTML = Xa("admin");
    return;
  }
  let v = "listings";
  c.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Platform Governance</span>
        <h1 class="h1" style="margin-top:10px;">Admin Operations Dashboard</h1>
        <p class="muted">User/role management, verification approvals, listing moderation, PPI assignment &amp; report review, complaints, configurable commissions, and audit logs.</p>
      </div>
    </div>
    <div id="admin-kpis" class="kpi-grid section-block"><div class="spinner"></div></div>
    <div class="tabs" role="tablist">
      <button type="button" class="tab-btn active" data-tab="listings">Listings</button>
      <button type="button" class="tab-btn" data-tab="inspections">Inspections</button>
      <button type="button" class="tab-btn" data-tab="verifications">Verifications</button>
      <button type="button" class="tab-btn" data-tab="users">Users &amp; Roles</button>
      <button type="button" class="tab-btn" data-tab="complaints">Complaints</button>
      <button type="button" class="tab-btn" data-tab="settings">Fees &amp; Commissions</button>
      <button type="button" class="tab-btn" data-tab="audit">Audit Logs</button>
    </div>
    <div id="admin-tab-body"><div class="spinner"></div></div>
  `;
  const s = async () => {
    try {
      const p = (await q("/api/admin/overview")).overview;
      document.getElementById("admin-kpis").innerHTML = `
        <div class="kpi-card"><div class="kpi-label">Total Users</div><div class="kpi-value">${p.total_users}</div></div>
        <div class="kpi-card"><div class="kpi-label">Pending Listings</div><div class="kpi-value">${p.listings_by_state.pending_review || 0}</div></div>
        <div class="kpi-card"><div class="kpi-label">Pending Verifications</div><div class="kpi-value">${p.pending_verifications}</div></div>
        <div class="kpi-card"><div class="kpi-label">Simulated Orders</div><div class="kpi-value">${p.simulated_orders_count} (${ee(p.simulated_gross_volume)})</div></div>
        <div class="kpi-card"><div class="kpi-label">Open Complaints</div><div class="kpi-value">${p.open_complaints}</div></div>
      `;
    } catch (p) {
      document.getElementById("admin-kpis").innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${o(p.message)}</div>`;
    }
  }, $ = async () => {
    const p = document.getElementById("admin-tab-body");
    p.innerHTML = '<div class="spinner"></div>';
    try {
      if (v === "listings") {
        const f = await q("/api/admin/listings");
        p.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Listing</th><th>Seller</th><th>Price</th><th>State</th><th>Docs</th><th>Actions</th></tr></thead>
              <tbody>
                ${f.items.map(
          (d) => `
                  <tr>
                    <td><a href="/listings/${d.id}" data-link>#${d.id} ${o(d.vehicle.year)} ${o(d.vehicle.make)} ${o(d.vehicle.model)}</a></td>
                    <td>${o(d.seller.display_name)}</td>
                    <td class="tabular">${ee(d.asking_price)}</td>
                    <td>${Te(d.listing_state)}</td>
                    <td>${Te(d.document_review_state)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-lst-btn" data-id="${d.id}" data-state="approved" data-doc="reviewed">Approve + Docs Reviewed</button>
                      <button type="button" class="btn btn-danger btn-sm adm-lst-btn" data-id="${d.id}" data-state="rejected" data-doc="flagged">Reject</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-lst-btn" data-id="${d.id}" data-state="paused">Pause</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, p.querySelectorAll(".adm-lst-btn").forEach((d) => {
          d.addEventListener("click", async () => {
            try {
              await q(`/api/listings/${d.dataset.id}/moderate`, {
                method: "PATCH",
                body: {
                  listing_state: d.dataset.state,
                  document_review_state: d.dataset.doc || null,
                  review_notes: `Admin set state=${d.dataset.state}`
                }
              }), T(`Listing #${d.dataset.id} -> ${d.dataset.state}`, "success"), await s(), $();
            } catch (g) {
              T(g.message, "error");
            }
          });
        });
      } else if (v === "inspections") {
        const [f, d] = await Promise.all([
          q("/api/inspections/bookings?scope=all"),
          q("/api/inspections/workforce")
        ]), g = [
          ...d.inspectors.map((h) => ({ id: h.id, type: "inspector", label: `[Inspector] ${h.full_name} (${h.city || "Any"})` })),
          ...d.garage_partners.map((h) => ({ id: h.id, type: "garage_partner", label: `[Garage] ${h.workshop_name} (${h.city || "Any"})` }))
        ];
        p.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Booking</th><th>Vehicle &amp; Customer</th><th>Status</th><th>Assign Inspector / Partner</th><th>Report Review</th></tr></thead>
              <tbody>
                ${f.bookings.map(
          (h) => `
                  <tr>
                    <td><a href="/inspections?booking=${h.id}" data-link>#${h.id}</a></td>
                    <td>${o(h.year)} ${o(h.make)} ${o(h.model)}<div class="small-text muted">${o(h.customer_name)} • ${o(h.location)}</div></td>
                    <td>${Te(h.status)}</td>
                    <td>
                      <div class="flex-row">
                        <select class="wf-select" data-bid="${h.id}">
                          ${g.map((k) => `<option value="${k.id}:${k.type}">${o(k.label)}</option>`).join("")}
                        </select>
                        <button type="button" class="btn btn-secondary btn-sm adm-assign-btn" data-bid="${h.id}">Assign</button>
                      </div>
                    </td>
                    <td class="flex-row">
                      ${h.status === "submitted" ? `
                        <button type="button" class="btn btn-success btn-sm adm-rev-btn" data-bid="${h.id}" data-status="approved">Approve Report</button>
                        <button type="button" class="btn btn-danger btn-sm adm-rev-btn" data-bid="${h.id}" data-status="revision_required">Request Revision</button>
                      ` : `<a href="/inspections?booking=${h.id}" data-link class="btn btn-ghost btn-sm">View</a>`}
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, p.querySelectorAll(".adm-assign-btn").forEach((h) => {
          h.addEventListener("click", async () => {
            const k = p.querySelector(`.wf-select[data-bid="${h.dataset.bid}"]`);
            if (!k || !k.value) {
              T("No inspector or garage partner available to assign.", "error");
              return;
            }
            const [m, _] = k.value.split(":");
            try {
              await q(`/api/inspections/bookings/${h.dataset.bid}/assign`, {
                method: "POST",
                body: { assignee_user_id: Number(m), assignee_type: _ }
              }), T(`Booking #${h.dataset.bid} assigned!`, "success"), $();
            } catch (w) {
              T(w.message, "error");
            }
          });
        }), p.querySelectorAll(".adm-rev-btn").forEach((h) => {
          h.addEventListener("click", async () => {
            try {
              await q(`/api/inspections/bookings/${h.dataset.bid}/review`, {
                method: "POST",
                body: { review_status: h.dataset.status, review_notes: `Admin review decision: ${h.dataset.status}` }
              }), T(`Report #${h.dataset.bid} marked ${h.dataset.status}!`, "success"), $();
            } catch (k) {
              T(k.message, "error");
            }
          });
        });
      } else if (v === "verifications") {
        const f = await q("/api/admin/verifications");
        p.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Badge Type</th><th>Evidence</th><th>Status</th><th>Decision</th></tr></thead>
              <tbody>
                ${f.verifications.map(
          (d) => `
                  <tr>
                    <td><strong>${o(d.user_name)}</strong><div class="small-text muted">${o(d.user_email)}</div></td>
                    <td>${he(d.badge_type.replaceAll("_", " "), "info", "•")}</td>
                    <td class="small-text">${o(d.evidence_note || "")} ${d.evidence_url ? `<a href="${o(d.evidence_url)}" target="_blank">[File]</a>` : ""}</td>
                    <td>${Te(d.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-ver-btn" data-id="${d.id}" data-status="approved">Approve</button>
                      <button type="button" class="btn btn-danger btn-sm adm-ver-btn" data-id="${d.id}" data-status="rejected">Reject</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, p.querySelectorAll(".adm-ver-btn").forEach((d) => {
          d.addEventListener("click", async () => {
            try {
              await q(`/api/admin/verifications/${d.dataset.id}`, {
                method: "PATCH",
                body: { status: d.dataset.status, review_notes: `Reviewed by admin (${d.dataset.status})` }
              }), T("Verification decision saved!", "success"), await s(), $();
            } catch (g) {
              T(g.message, "error");
            }
          });
        });
      } else if (v === "users") {
        const f = await q("/api/admin/users");
        p.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Roles</th><th>Verified Badges</th><th>Manage Roles</th></tr></thead>
              <tbody>
                ${f.users.map(
          (d) => `
                  <tr>
                    <td><strong>${o(d.full_name)}</strong><div class="small-text muted">${o(d.email)}</div></td>
                    <td>${d.roles.map((g) => he(g, "info", "•")).join(" ")}</td>
                    <td>${d.verified_badges.map((g) => he(g, "success", "✓")).join(" ") || "—"}</td>
                    <td>
                      <button type="button" class="btn btn-secondary btn-sm adm-role-btn" data-uid="${d.id}" data-roles="${o(d.roles.join(","))}" data-active="${d.is_active}">Edit Roles</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, p.querySelectorAll(".adm-role-btn").forEach((d) => {
          d.addEventListener("click", () => {
            const g = d.dataset.roles.split(","), h = ["customer", "individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin"];
            Ve(`Manage Roles for User #${d.dataset.uid}`, `
              <form id="adm-role-form" class="stack">
                ${h.map(
              (k) => `<label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="roles" value="${k}" ${g.includes(k) ? "checked" : ""} style="width:auto;"/> ${k}</label>`
            ).join("")}
                <label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="is_active" ${d.dataset.active === "true" ? "checked" : ""} style="width:auto;"/> Account Active</label>
                <button type="submit" class="btn btn-primary btn-sm">Save Roles</button>
              </form>
            `, (k) => {
              k.querySelector("#adm-role-form").addEventListener("submit", async (m) => {
                m.preventDefault();
                const _ = Array.from(k.querySelectorAll('input[name="roles"]:checked')).map((L) => L.value), w = k.querySelector('input[name="is_active"]').checked;
                try {
                  await q(`/api/admin/users/${d.dataset.uid}/roles`, {
                    method: "PATCH",
                    body: { roles: _, is_active: w }
                  }), Fe(), T("User roles updated!", "success"), $();
                } catch (L) {
                  T(L.message, "error");
                }
              });
            });
          });
        });
      } else if (v === "complaints") {
        const f = await q("/api/admin/complaints");
        p.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>ID &amp; Target</th><th>Reporter</th><th>Reason &amp; Details</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${f.complaints.map(
          (d) => `
                  <tr>
                    <td>#${d.id} (${o(d.target_type)} #${d.target_id})</td>
                    <td>${o(d.reporter_name)}</td>
                    <td><strong>${o(d.reason)}</strong><div class="small-text muted">${o(d.details)}</div></td>
                    <td>${Te(d.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-comp-btn" data-id="${d.id}" data-status="resolved">Resolve</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-comp-btn" data-id="${d.id}" data-status="dismissed">Dismiss</button>
                    </td>
                  </tr>`
        ).join("") || '<tr><td colspan="5" class="muted">No complaints filed.</td></tr>'}
              </tbody>
            </table>
          </div>`, p.querySelectorAll(".adm-comp-btn").forEach((d) => {
          d.addEventListener("click", async () => {
            try {
              await q(`/api/admin/complaints/${d.dataset.id}`, {
                method: "PATCH",
                body: { status: d.dataset.status, resolution_notes: `Admin marked ${d.dataset.status}` }
              }), T("Complaint updated!", "success"), await s(), $();
            } catch (g) {
              T(g.message, "error");
            }
          });
        });
      } else if (v === "settings") {
        const [f, d] = await Promise.all([q("/api/admin/settings"), q("/api/orders?scope=all")]), g = Object.fromEntries(f.settings.map((h) => [h.key, h.value]));
        p.innerHTML = `
          <form id="adm-settings-form" class="card form-grid section-block">
            <h2 class="h3 full">Configurable Prototype Pricing &amp; Commission Rates</h2>
            <div class="field"><label>Platform Title</label><input name="platform_title" value="${o(g.platform_title || "")}" /></div>
            <div class="field"><label>Bike PPI Fee (₹)</label><input name="inspection_fee_bike" type="number" value="${o(g.inspection_fee_bike || 699)}" /></div>
            <div class="field"><label>Parts Commission Rate (0-0.5)</label><input name="parts_commission_rate" type="number" step="0.01" value="${o(g.parts_commission_rate || 0.05)}" /></div>
            <div class="field"><label>Inspection Commission Rate (0-0.5)</label><input name="inspection_commission_rate" type="number" step="0.01" value="${o(g.inspection_commission_rate || 0.15)}" /></div>
            <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Save Configuration</button></div>
          </form>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Simulated Order</th><th>Gross</th><th>Commission</th><th>Settlement</th><th>Action</th></tr></thead>
              <tbody>
                ${d.orders.map(
          (h) => `
                  <tr>
                    <td>#${h.id} • ${o(h.item_summary)}</td>
                    <td class="tabular">${ee(h.total_amount)}</td>
                    <td class="tabular">${ee(h.commission_amount)} (${Math.round(h.commission_rate * 100)}%)</td>
                    <td>${h.commission_record ? Te(h.commission_record.settlement_status) : "—"}</td>
                    <td>${h.commission_record && h.commission_record.settlement_status === "simulated_pending" ? `<button type="button" class="btn btn-secondary btn-sm adm-settle-btn" data-cid="${h.commission_record.id}">Mark Simulated Settled</button>` : "—"}</td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, p.querySelector("#adm-settings-form").addEventListener("submit", async (h) => {
          h.preventDefault();
          const k = new FormData(h.target);
          try {
            await q("/api/admin/settings", {
              method: "PUT",
              body: {
                platform_title: k.get("platform_title"),
                inspection_fee_bike: Number(k.get("inspection_fee_bike")),
                parts_commission_rate: Number(k.get("parts_commission_rate")),
                inspection_commission_rate: Number(k.get("inspection_commission_rate"))
              }
            }), await dn(), T("Platform settings updated!", "success");
          } catch (m) {
            T(m.message, "error");
          }
        }), p.querySelectorAll(".adm-settle-btn").forEach((h) => {
          h.addEventListener("click", async () => {
            try {
              await q(`/api/admin/commissions/${h.dataset.cid}/settle`, { method: "POST" }), T("Simulated settlement recorded!", "success"), $();
            } catch (k) {
              T(k.message, "error");
            }
          });
        });
      } else if (v === "audit") {
        const f = await q("/api/admin/audit-logs");
        p.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Target</th><th>Metadata</th></tr></thead>
              <tbody>
                ${f.audit_logs.map(
          (d) => `
                  <tr>
                    <td class="small-text">${vt(d.created_at)}</td>
                    <td>${o(d.actor_name || "System")} (${o(d.actor_role || "")})</td>
                    <td><code>${o(d.action)}</code></td>
                    <td>${o(d.target_type)} ${d.target_id ? `#${d.target_id}` : ""}</td>
                    <td class="small-text muted">${o(JSON.stringify(d.metadata))}</td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`;
      }
    } catch (f) {
      p.innerHTML = `<div class="alert alert-danger">${o(f.message)}</div>`;
    }
  };
  c.querySelectorAll(".tab-btn").forEach((p) => {
    p.addEventListener("click", () => {
      c.querySelectorAll(".tab-btn").forEach((f) => f.classList.remove("active")), p.classList.add("active"), v = p.dataset.tab, $();
    });
  }), await s(), await $();
}
async function Pp(c) {
  if (!G.user) {
    c.innerHTML = ot(
      "Sign in to access My Garage",
      "Manage your motorcycles, service records, maintenance reminders, fuel/repair expenses, RC/Insurance/PUC documents, and shareable resale summaries.",
      '<a href="/account" data-link class="btn btn-primary">Sign In / Register</a>'
    );
    return;
  }
  c.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Ownership &amp; Maintenance</span>
        <h1 class="h1" style="margin-top:10px;">My Bike Garage</h1>
        <p class="muted">Complete motorcycle ownership dashboard: bike health, service history, parts replacements, reminders, expenses &amp; documents.</p>
      </div>
      <button type="button" id="btn-add-garage-vehicle" class="btn btn-primary">+ Add Motorcycle to Garage</button>
    </div>
    <div id="garage-root"><div class="state-box"><div class="spinner"></div><p>Loading your vehicles...</p></div></div>
  `;
  let v = null;
  const s = async () => {
    const $ = document.getElementById("garage-root");
    try {
      const p = await q("/api/garage/vehicles");
      if (!p.vehicles.length) {
        $.innerHTML = ot("Your garage is empty", "Add an existing motorcycle you own (or add any bike from the marketplace).");
        return;
      }
      (!v || !p.vehicles.some((m) => m.garage_vehicle.id === v)) && (v = p.vehicles[0].garage_vehicle.id);
      const f = p.vehicles.find((m) => m.garage_vehicle.id === v), d = f.garage_vehicle, g = f.vehicle, h = f.ownership_cost, k = f.health_summary;
      $.innerHTML = `
        <div class="flex-row section-block">
          ${p.vehicles.map((m) => {
        const _ = m.garage_vehicle, w = m.vehicle;
        return `<button type="button" class="btn ${_.id === v ? "btn-primary" : "btn-secondary"} btn-sm garage-tab" data-id="${_.id}">
                ${o(_.nickname || `${w.year} ${w.make} ${w.model}`)}
              </button>`;
      }).join("")}
        </div>

        <div class="card section-block">
          <div class="flex-between">
            <div>
              <h2 class="h2">${o(g.year)} ${o(g.make)} ${o(g.model)} ${o(g.variant || "")}</h2>
              <p class="small-text muted tabular">
                Odometer: ${Je(d.current_odometer)} • ${o(g.fuel_type)} • ${o(g.transmission)} • Source: ${o(d.acquired_source)}
              </p>
            </div>
            <div class="flex-row">
              ${Te(k.status)}
              <a href="/parts?garage_vehicle_id=${d.id}" data-link class="btn btn-primary btn-sm">⚙ Find Compatible Parts</a>
              <button type="button" id="btn-share-summary" class="btn btn-secondary btn-sm">🔗 ${d.share_enabled ? "Resale Share Link" : "Enable Resale Summary"}</button>
            </div>
          </div>

          <div class="kpi-grid" style="margin-top:14px;">
            <div class="kpi-card">
              <div class="kpi-label">Total Ownership Cost</div>
              <div class="kpi-value">${ee(h.total_cost_of_ownership)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Services &amp; Parts</div>
              <div class="kpi-value">${ee(h.service_total + h.standalone_replacement_total)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Expenses Logged</div>
              <div class="kpi-value">${ee(h.expense_total)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Reminders &amp; Doc Alerts</div>
              <div class="kpi-value">${k.overdue_reminders + k.due_soon_reminders + k.expiring_or_expired_docs}</div>
            </div>
          </div>
          ${d.share_enabled && d.share_token ? `
            <div class="alert alert-info small-text" style="margin-top:12px;">
              <strong>Sanitized Resale Summary Link Active:</strong>
              <a href="/garage/shared/${o(d.share_token)}" data-link>/garage/shared/${o(d.share_token)}</a>
              (Private RC/Insurance files &amp; contact info remain strictly hidden.)
            </div>` : ""}
        </div>

        <div class="grid grid-2 section-block">
          <div class="card">
            <div class="card-header">
              <h3 class="h3">Chronological Service &amp; Repair History</h3>
              <button type="button" id="btn-add-service" class="btn btn-secondary btn-sm">+ Log Service</button>
            </div>
            <p class="small-text muted">Clearly distinguishes <code>user_entered</code> vs <code>provider_verified</code> records.</p>
            ${f.services.length ? `
              <div class="stack">
                ${f.services.map(
        (m) => `
                  <div style="border-top:1px solid var(--border);padding-top:8px;">
                    <div class="flex-between">
                      <strong>${vt(m.service_date)} • ${o(m.workshop_name)}</strong>
                      <span>${he(m.record_source === "provider_verified" ? "Provider Verified" : "User Entered", m.record_source === "provider_verified" ? "success" : "info", m.record_source === "provider_verified" ? "✓" : "✎")}</span>
                    </div>
                    <div class="small-text">${o(m.work_performed)}</div>
                    <div class="small-text muted tabular">${Je(m.odometer_km)} • Cost: ${ee(m.total_cost)}</div>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No service records logged yet.</p>'}
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="h3">Smart Maintenance Reminders</h3>
              <button type="button" id="btn-add-reminder" class="btn btn-secondary btn-sm">+ Add Reminder</button>
            </div>
            <div class="stack">
              ${f.reminders.map(
        (m) => `
                <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                  <div>
                    <strong>${o(m.title)}</strong>
                    <div class="small-text muted">
                      ${m.due_date ? `Due: ${vt(m.due_date)}` : ""}
                      ${m.due_odometer ? `• ${Je(m.due_odometer)}` : ""}
                      (${o(m.source)})
                    </div>
                  </div>
                  <div class="flex-row">
                    ${Te(m.computed_status)}
                    ${m.computed_status !== "completed" ? `<button type="button" class="btn btn-ghost btn-sm complete-rem-btn" data-id="${m.id}">Done</button>` : ""}
                  </div>
                </div>`
      ).join("")}
            </div>
          </div>
        </div>

        <div class="grid grid-2 section-block">
          <div class="card">
            <div class="card-header">
              <h3 class="h3">Ownership Cost Breakdown &amp; Expenses</h3>
              <button type="button" id="btn-add-expense" class="btn btn-secondary btn-sm">+ Log Expense</button>
            </div>
            ${bp(h.expense_by_category)}
            <div class="stack" style="margin-top:10px;">
              ${f.expenses.slice(0, 5).map(
        (m) => `
                <div class="flex-between small-text" style="border-top:1px solid var(--border);padding-top:6px;">
                  <span>${vt(m.expense_date)} • <strong>${o(m.category)}</strong> — ${o(m.description || "")}</span>
                  <strong class="tabular">${ee(m.amount)}</strong>
                </div>`
      ).join("")}
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="h3">Documents &amp; Expiry Manager (Access-Controlled)</h3>
              <button type="button" id="btn-add-doc" class="btn btn-secondary btn-sm">+ Add Document</button>
            </div>
            <p class="small-text muted">RC, Insurance, PUC &amp; bills stay strictly private to your account.</p>
            ${f.documents.length ? `
              <div class="stack">
                ${f.documents.map(
        (m) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                    <div>
                      <strong>[${o(m.doc_type.toUpperCase())}] ${o(m.title)}</strong>
                      <div class="small-text muted">Ref: ${o(m.doc_number_masked || "—")} • Expiry: ${vt(m.expiry_date)}</div>
                    </div>
                    <div class="flex-row">
                      ${Te(m.expiry_status)}
                      ${m.file_url ? `<a href="${o(m.file_url)}" target="_blank" class="btn btn-ghost btn-sm">Open</a>` : ""}
                    </div>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No documents stored yet.</p>'}

            <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;"/>
            <div class="card-header">
              <h3 class="h3">Parts Replacement Tracker</h3>
              <button type="button" id="btn-add-replacement" class="btn btn-secondary btn-sm">+ Log Part</button>
            </div>
            ${f.replacements.length ? `
              <div class="stack small-text">
                ${f.replacements.map(
        (m) => `
                  <div class="flex-between">
                    <span>${vt(m.replaced_date)} • <strong>${o(m.part_name)}</strong> (${o(m.part_type)})</span>
                    <span>${ee(m.cost)}</span>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No part replacements tracked yet.</p>'}
          </div>
        </div>
      `, $.querySelectorAll(".garage-tab").forEach((m) => {
        m.addEventListener("click", () => {
          v = Number(m.dataset.id), s();
        });
      }), $.querySelectorAll(".complete-rem-btn").forEach((m) => {
        m.addEventListener("click", async () => {
          try {
            await q(`/api/garage/reminders/${m.dataset.id}`, {
              method: "PATCH",
              body: { status: "completed" }
            }), T("Reminder marked completed!", "success"), s();
          } catch (_) {
            T(_.message, "error");
          }
        });
      }), document.getElementById("btn-share-summary").addEventListener("click", async () => {
        try {
          const m = await q(`/api/garage/vehicles/${d.id}/share?enabled=${!d.share_enabled}`, { method: "POST" });
          T(m.share_enabled ? "Resale summary sharing enabled." : "Sharing disabled.", "success"), s();
        } catch (m) {
          T(m.message, "error");
        }
      }), document.getElementById("btn-add-service").addEventListener("click", () => {
        Ve("Log Service Record", `
          <form id="g-svc-form" class="form-grid">
            <div class="field"><label>Date</label><input name="service_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${d.current_odometer}"/></div>
            <div class="field"><label>Workshop Name</label><input name="workshop_name" required placeholder="e.g. Authorized Service / Local Garage"/></div>
            <div class="field"><label>Total Cost (₹)</label><input name="total_cost" type="number" required min="0" value="4500"/></div>
            <div class="field full"><label>Work Performed</label><textarea name="work_performed" required placeholder="Engine oil change, filter replacement, brake cleaning"></textarea></div>
            <div class="field"><label>Replaced Part Name (optional)</label><input name="replaced_part_name" placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Part Type</label><select name="replaced_part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Service Entry</button></div>
          </form>
        `, (m) => {
          m.querySelector("#g-svc-form").addEventListener("submit", async (_) => {
            _.preventDefault();
            const w = new FormData(_.target);
            try {
              await q(`/api/garage/vehicles/${d.id}/services`, {
                method: "POST",
                body: {
                  service_date: w.get("service_date"),
                  odometer_km: Number(w.get("odometer_km")),
                  workshop_name: w.get("workshop_name"),
                  work_performed: w.get("work_performed"),
                  total_cost: Number(w.get("total_cost")),
                  replaced_part_name: w.get("replaced_part_name") || null,
                  replaced_part_type: w.get("replaced_part_type")
                }
              }), Fe(), T("Service entry saved!", "success"), s();
            } catch (L) {
              T(L.message, "error");
            }
          });
        });
      }), document.getElementById("btn-add-expense").addEventListener("click", () => {
        Ve("Log Vehicle Expense", `
          <form id="g-exp-form" class="form-grid">
            <div class="field"><label>Date</label><input name="expense_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Category</label><select name="category"><option value="fuel">Fuel</option><option value="repair">Repair</option><option value="maintenance">Maintenance</option><option value="insurance">Insurance</option><option value="accessory">Accessory</option><option value="tax_fee">Tax / Fee</option></select></div>
            <div class="field"><label>Amount (₹)</label><input name="amount" type="number" required min="1" value="2000"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" value="${d.current_odometer}"/></div>
            <div class="field full"><label>Description</label><input name="description" placeholder="e.g. Full tank petrol / Insurance renewal"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Expense</button></div>
          </form>
        `, (m) => {
          m.querySelector("#g-exp-form").addEventListener("submit", async (_) => {
            _.preventDefault();
            const w = new FormData(_.target);
            try {
              await q(`/api/garage/vehicles/${d.id}/expenses`, {
                method: "POST",
                body: {
                  expense_date: w.get("expense_date"),
                  category: w.get("category"),
                  amount: Number(w.get("amount")),
                  odometer_km: w.get("odometer_km") ? Number(w.get("odometer_km")) : null,
                  description: w.get("description") || null
                }
              }), Fe(), T("Expense logged!", "success"), s();
            } catch (L) {
              T(L.message, "error");
            }
          });
        });
      }), document.getElementById("btn-add-reminder").addEventListener("click", () => {
        Ve("Add Maintenance Reminder", `
          <form id="g-rem-form" class="form-grid">
            <div class="field full"><label>Title</label><input name="title" required placeholder="e.g. Coolant Flush & Belt Check"/></div>
            <div class="field"><label>Category</label><input name="category" required value="maintenance"/></div>
            <div class="field"><label>Due Date</label><input name="due_date" type="date"/></div>
            <div class="field"><label>Due Odometer (km)</label><input name="due_odometer" type="number" value="${d.current_odometer + 5e3}"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Create Reminder</button></div>
          </form>
        `, (m) => {
          m.querySelector("#g-rem-form").addEventListener("submit", async (_) => {
            _.preventDefault();
            const w = new FormData(_.target);
            try {
              await q(`/api/garage/vehicles/${d.id}/reminders`, {
                method: "POST",
                body: {
                  title: w.get("title"),
                  category: w.get("category"),
                  due_date: w.get("due_date") || null,
                  due_odometer: w.get("due_odometer") ? Number(w.get("due_odometer")) : null
                }
              }), Fe(), T("Reminder added!", "success"), s();
            } catch (L) {
              T(L.message, "error");
            }
          });
        });
      }), document.getElementById("btn-add-doc").addEventListener("click", () => {
        Ve("Upload Private Vehicle Document", `
          <form id="g-doc-form" class="form-grid">
            <div class="field"><label>Document Type</label><select name="doc_type"><option value="rc">RC</option><option value="insurance">Insurance</option><option value="puc">PUC</option><option value="service_bill">Service Bill</option><option value="warranty">Warranty</option></select></div>
            <div class="field"><label>Title</label><input name="title" required placeholder="e.g. Comprehensive Motor Policy"/></div>
            <div class="field"><label>Masked Ref #</label><input name="doc_number_masked" placeholder="e.g. POL-****-9921"/></div>
            <div class="field"><label>Expiry Date</label><input name="expiry_date" type="date"/></div>
            <div class="field full"><label>Attachment (PDF/JPG/PNG, strictly private)</label><input id="doc-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Document</button></div>
          </form>
        `, (m) => {
          m.querySelector("#g-doc-form").addEventListener("submit", async (_) => {
            _.preventDefault();
            const w = new FormData(_.target), L = m.querySelector("#doc-file-input");
            try {
              let H = null;
              L.files && L.files[0] && (H = (await En(L.files[0], "garage_doc", "garage_vehicle", d.id)).file.id), await q(`/api/garage/vehicles/${d.id}/documents`, {
                method: "POST",
                body: {
                  doc_type: w.get("doc_type"),
                  title: w.get("title"),
                  doc_number_masked: w.get("doc_number_masked") || null,
                  expiry_date: w.get("expiry_date") || null,
                  file_id: H
                }
              }), Fe(), T("Private document saved!", "success"), s();
            } catch (H) {
              T(H.message, "error");
            }
          });
        });
      }), document.getElementById("btn-add-replacement").addEventListener("click", () => {
        Ve("Log Replaced Part", `
          <form id="g-rep-form" class="form-grid">
            <div class="field"><label>Part Name</label><input name="part_name" required placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Brand</label><input name="brand" placeholder="e.g. Bosch, OEM"/></div>
            <div class="field"><label>Part Type</label><select name="part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field"><label>Date</label><input name="replaced_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${d.current_odometer}"/></div>
            <div class="field"><label>Cost (₹)</label><input name="cost" type="number" required min="0" value="1800"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Replacement</button></div>
          </form>
        `, (m) => {
          m.querySelector("#g-rep-form").addEventListener("submit", async (_) => {
            _.preventDefault();
            const w = new FormData(_.target);
            try {
              await q(`/api/garage/vehicles/${d.id}/replacements`, {
                method: "POST",
                body: {
                  part_name: w.get("part_name"),
                  brand: w.get("brand") || null,
                  part_type: w.get("part_type"),
                  replaced_date: w.get("replaced_date"),
                  odometer_km: Number(w.get("odometer_km")),
                  cost: Number(w.get("cost"))
                }
              }), Fe(), T("Replacement logged!", "success"), s();
            } catch (L) {
              T(L.message, "error");
            }
          });
        });
      });
    } catch (p) {
      $.innerHTML = `<div class="alert alert-danger">${o(p.message)}</div>`;
    }
  };
  document.getElementById("btn-add-garage-vehicle").addEventListener("click", () => {
    Ve("Add Motorcycle to My Garage", `
      <form id="add-gv-form" class="form-grid">
        <input type="hidden" name="category" value="bike" />
        <div class="field"><label>Category</label><input value="Motorcycle (2-Wheeler)" disabled/></div>
        <div class="field"><label>Year</label><input name="year" type="number" min="1980" max="2027" value="2022" required/></div>
        <div class="field"><label>Make</label><input name="make" required placeholder="e.g. KTM, Royal Enfield"/></div>
        <div class="field"><label>Model</label><input name="model" required placeholder="e.g. 390 Duke, Classic 350"/></div>
        <div class="field"><label>Variant</label><input name="variant" placeholder="e.g. BS6 Quickshifter+"/></div>
        <div class="field"><label>Current Odometer (km)</label><input name="current_odometer" type="number" min="0" value="8500" required/></div>
        <div class="field"><label>Fuel</label><input name="fuel_type" value="Petrol" required/></div>
        <div class="field"><label>Transmission</label><input name="transmission" value="Manual" required/></div>
        <div class="field"><label>Purchase Price (₹, optional)</label><input name="purchase_price" type="number" min="0"/></div>
        <div class="field"><label>Nickname (optional)</label><input name="nickname" placeholder="e.g. Daily Commuter"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Add Vehicle &amp; Generate Smart Reminders</button></div>
      </form>
    `, ($) => {
      $.querySelector("#add-gv-form").addEventListener("submit", async (p) => {
        p.preventDefault();
        const f = new FormData(p.target);
        try {
          v = (await q("/api/garage/vehicles", {
            method: "POST",
            body: {
              category: f.get("category"),
              year: Number(f.get("year")),
              make: f.get("make"),
              model: f.get("model"),
              variant: f.get("variant") || null,
              current_odometer: Number(f.get("current_odometer")),
              fuel_type: f.get("fuel_type"),
              transmission: f.get("transmission"),
              purchase_price: f.get("purchase_price") ? Number(f.get("purchase_price")) : null,
              nickname: f.get("nickname") || null
            }
          })).garage_vehicle.id, Fe(), T("Vehicle added with smart maintenance reminders!", "success"), s();
        } catch (d) {
          T(d.message, "error");
        }
      });
    });
  }), await s();
}
async function Np(c, v) {
  c.innerHTML = '<div class="state-box"><div class="spinner"></div><p>Loading shared resale summary...</p></div>';
  try {
    const s = await q(`/api/garage/shared/${encodeURIComponent(v)}`), $ = s.vehicle;
    c.innerHTML = `
      <div class="section-block">
        <h1 class="h1">Resale-Preparation Service Summary</h1>
        <p class="alert alert-info small-text">${o(s.privacy_notice)}</p>
      </div>
      <div class="card section-block">
        <h2 class="h2">${o($.year)} ${o($.make)} ${o($.model)} ${o($.variant || "")} (${o($.category.toUpperCase())})</h2>
        <p class="muted">Current Odometer: ${Je(s.current_odometer)} • Fuel: ${o($.fuel_type)} • Transmission: ${o($.transmission)}</p>
      </div>
      <div class="grid grid-2">
        <div class="card">
          <h3 class="h3">Recorded Service History (${s.services.length})</h3>
          ${s.services.map(
      (p) => `
            <div style="border-top:1px solid var(--border);padding:8px 0;">
              <div class="flex-between">
                <strong>${vt(p.service_date)} • ${o(p.workshop_name)}</strong>
                ${he(p.record_source === "provider_verified" ? "Provider Verified" : "User Entered", p.record_source === "provider_verified" ? "success" : "info", "•")}
              </div>
              <div class="small-text">${o(p.work_performed)} (${Je(p.odometer_km)})</div>
            </div>`
    ).join("") || '<p class="small-text muted">No services logged.</p>'}
        </div>
        <div class="card">
          <h3 class="h3">Parts Replaced (${s.replacements.length})</h3>
          ${s.replacements.map(
      (p) => `
            <div style="border-top:1px solid var(--border);padding:8px 0;" class="small-text">
              <strong>${o(p.part_name)}</strong> (${o(p.part_type)}) — ${vt(p.replaced_date)} at ${Je(p.odometer_km)}
            </div>`
    ).join("") || '<p class="small-text muted">No part replacements logged.</p>'}
        </div>
      </div>
    `;
  } catch (s) {
    c.innerHTML = `<div class="alert alert-danger">${o(s.message)}</div>`;
  }
}
function Lp(c) {
  const v = String(c.make || "").toUpperCase(), s = String(c.model || "").toUpperCase();
  return v.includes("KTM") || s.includes("DUKE") ? "DUKE" : s.includes("TRIPLE") ? "TRIPLE" : s.includes("CLASSIC") ? "CLASSIC" : s.includes("R15") ? "RACING" : s.split(/\s+/)[0] || "MOTO";
}
function Mp(c) {
  if (!c.length) return [];
  const v = c.find(($) => String($.vehicle.make).toLowerCase().includes("ktm")), s = c.filter(($) => !v || $.id !== v.id);
  return (v ? [v, ...s] : s).slice(0, 4);
}
async function Tp(c) {
  var We, ct;
  const v = G.publicSettings.platform_title || "AutoSphere Moto";
  c.innerHTML = `
    <section class="moto-hero" aria-label="Featured Motorcycle Studio Stage">
      <div class="moto-hero-left-rail">
        <div class="hero-left-actions">
          <button type="button" id="hero-rail-compare" class="hero-rail-icon" title="Add spotlight bike to comparison" aria-pressed="false">+</button>
          <button type="button" id="hero-rail-fav" class="hero-rail-icon" title="Save spotlight bike" aria-pressed="false">★</button>
          <a href="/compare" data-link class="hero-rail-icon" title="Open Bike Comparison">⇄</a>
        </div>
        <div class="rail-vert-line" aria-hidden="true"></div>
        <div class="moto-hero-arrows">
          <button type="button" id="hero-prev-btn" class="hero-arrow-btn" aria-label="Previous motorcycle">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>
          </button>
          <button type="button" id="hero-next-btn" class="hero-arrow-btn" aria-label="Next motorcycle">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
          </button>
        </div>
      </div>

      <div class="moto-hero-stage">
        <span class="moto-hero-kicker" id="hero-kicker">THE</span>
        <div class="moto-hero-bgword" id="hero-bgword" aria-hidden="true">MOTO</div>
        <div class="moto-hero-bike" id="hero-bike-stage">
          <div class="state-box" style="background:transparent;border:none;">
            <div class="spinner"></div>
          </div>
        </div>
        <div class="moto-hero-caption" id="hero-caption">
          <p class="moto-hero-model-line">AUTOSPHERE MOTORCYCLES</p>
        </div>
      </div>

      <div class="moto-hero-right-rail">
        <span class="hero-vertical-label">READY TO RIDE</span>
        <div class="hero-step-list" id="hero-step-list" role="tablist" aria-label="Spotlight motorcycle selector"></div>
        <a href="/bikes" data-link id="hero-fab-link" class="moto-hero-fab" title="Inspect active motorcycle" aria-label="Inspect active motorcycle">↘</a>
      </div>
    </section>

    <section id="our-lineup" class="arch-section" aria-labelledby="lineup-title">
      <div class="arch-section-head">
        <div class="arch-num-block">
          <span class="arch-num">02</span>
          <span class="arch-num-tag">Motorcycles</span>
        </div>
        <div class="arch-title-block">
          <h2 id="lineup-title">Motor <span>&amp;</span> Lineup</h2>
          <p>Browse inspected motorcycles across naked streetfighters, supersports, and classic cruisers. Select up to 3 bikes to compare side-by-side.</p>
        </div>
        <a href="/bikes" data-link class="btn btn-secondary btn-sm">All Bikes →</a>
      </div>

      <div class="lineup-controls">
        <div class="flex-row">
          <label class="lineup-search-box" aria-label="Search motorcycles">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input type="search" id="hs-q" placeholder="Search KTM, Triumph, Classic 350, R15…" autocomplete="off" />
          </label>

          <div class="lineup-chips" aria-label="Motorcycle quick filters">
            <button type="button" class="hs-chip" data-chip="all" aria-pressed="true">All Bikes</button>
            <button type="button" class="hs-chip" data-chip="ppi" aria-pressed="false">PPI Verified</button>
            <button type="button" class="hs-chip" data-chip="under_250k" aria-pressed="false">Under ₹2.5L</button>
            <button type="button" class="hs-chip" id="hs-clear-btn" hidden>Reset</button>
          </div>
        </div>

        <div class="flex-row">
          <span class="small-text muted" id="lineup-count"></span>
          <a href="/compare" data-link id="home-cmp-btn" class="btn btn-outline-orange btn-sm">Compare Bikes (0) →</a>
        </div>
      </div>

      <div id="home-bikes-grid" class="other-grid">
        <div class="state-box" style="grid-column:1/-1;"><div class="spinner"></div><p>Loading motorcycles...</p></div>
      </div>
    </section>

    <section id="home-compare-section" class="arch-section" aria-labelledby="compare-sec-title">
      <div class="arch-section-head">
        <div class="arch-num-block">
          <span class="arch-num">03</span>
          <span class="arch-num-tag">Head to Head</span>
        </div>
        <div class="arch-title-block">
          <h2 id="compare-sec-title">Bike <span>&amp;</span> Compare</h2>
          <p>Put any two platform motorcycles head-to-head on price, mileage, engine cc, and verified inspection status.</p>
        </div>
        <a href="/compare" data-link class="btn btn-primary btn-sm">Full 3-Bike Matrix →</a>
      </div>

      <div id="home-quick-compare" class="card">
        <div class="state-box"><div class="spinner"></div><p>Loading quick comparison...</p></div>
      </div>
    </section>

    <section class="arch-section" aria-labelledby="lifecycle-sec-title">
      <div class="arch-section-head">
        <div class="arch-num-block">
          <span class="arch-num">04</span>
          <span class="arch-num-tag">Lifecycle</span>
        </div>
        <div class="arch-title-block">
          <h2 id="lifecycle-sec-title">Own <span>&amp;</span> Maintain</h2>
          <p>${o(v)} connects external bike evaluation, 12-section PPI inspections, My Bike Garage, and Reverse Auction spare parts.</p>
        </div>
        <a href="/account" data-link class="btn btn-secondary btn-sm">Account / Demo Sign In</a>
      </div>

      <div class="spec-cards">
        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">01</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>Pre-Purchase Inspection &amp; External Evaluation.</strong> 12-section bike checklists, photo evidence, and indicative valuation ranges before buying.</p>
          </div>
          <dl class="spec-dl">
            <div><dt>Checklist integrity</dt><dd>Untested ≠ passed</dd></div>
            <div><dt>Verdicts</dt><dd>BUY / NEGOTIATE / AVOID</dd></div>
            <div><dt>PDF Export</dt><dd>ReportLab v1+</dd></div>
          </dl>
          <div class="flex-row">
            <a href="/inspections" data-link class="btn btn-secondary btn-sm">Open Inspections</a>
            <a href="/vehicle-want" data-link class="btn btn-ghost btn-sm">Evaluate Bike</a>
          </div>
        </div>

        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">02</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17l6-6 4 4 6-8"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>My Bike Garage Ownership.</strong> Service logs, RC/Insurance/PUC expiry alerts, expense charts, and shareable resale summaries.</p>
          </div>
          <dl class="spec-dl">
            <div><dt>Records</dt><dd>User vs provider-verified</dd></div>
            <div><dt>Documents</dt><dd>RC · Insurance · PUC</dd></div>
          </dl>
          <a href="/garage" data-link class="btn btn-secondary btn-sm" style="align-self:flex-start;">Open My Garage</a>
        </div>

        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">03</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M4.9 4.9l2.1 2.1m10 10l2.1 2.1M2 12h3m14 0h3"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>Motorcycle Parts &amp; Reverse Auction.</strong> Fitment-matched spares and competing seller quotes.</p>
          </div>
          <dl class="spec-dl">
            <div><dt>Fitment</dt><dd>Confirmed vs Possible</dd></div>
            <div><dt>Orders</dt><dd>Simulated Demo Checkout</dd></div>
          </dl>
          <div class="flex-row">
            <a href="/parts" data-link class="btn btn-secondary btn-sm">Parts Finder</a>
            <a href="/reverse-auction" data-link class="btn btn-ghost btn-sm">Reverse Auction</a>
          </div>
        </div>
      </div>
    </section>
  `;
  let s = [], $ = [], p = 0, f = "all", d = "";
  const g = document.getElementById("hero-kicker"), h = document.getElementById("hero-bgword"), k = document.getElementById("hero-bike-stage"), m = document.getElementById("hero-caption"), _ = document.getElementById("hero-step-list"), w = document.getElementById("hero-fab-link"), L = document.getElementById("hero-rail-compare"), H = document.getElementById("hero-rail-fav"), Q = document.getElementById("home-bikes-grid"), te = document.getElementById("lineup-count"), De = document.getElementById("hs-q"), Oe = document.getElementById("hs-clear-btn"), B = document.getElementById("home-cmp-btn"), se = document.getElementById("home-quick-compare"), oe = () => {
    const pe = gt().length;
    if (B && (B.textContent = `Compare Bikes (${pe}) →`), $[p]) {
      const re = $[p].id, ce = gt().includes(re);
      L && (L.classList.toggle("active", ce), L.setAttribute("aria-pressed", String(ce)), L.textContent = ce ? "✓" : "+");
      const we = document.getElementById("hero-inline-compare");
      we && (we.textContent = ce ? "✓ In Comparison" : "+ Compare");
    }
  }, C = () => {
    if (!c.isConnected) {
      window.removeEventListener("autosphere:compare-change", C);
      return;
    }
    oe();
  };
  window.addEventListener("autosphere:compare-change", C);
  const z = (pe) => {
    var Y, F, S;
    if (!$.length) return;
    p = (pe + $.length) % $.length;
    const re = $[p], ce = re.vehicle, we = (F = (Y = re.gallery) == null ? void 0 : Y[0]) == null ? void 0 : F.url;
    g.textContent = ce.make.toUpperCase(), h.textContent = Lp(ce), k.innerHTML = we ? `<img src="${o(we)}" alt="${o(ce.year + " " + ce.make + " " + ce.model)}" />` : Sn(), k.classList.add("is-3d"), k.style.setProperty("--hero-rotate-y", "0deg"), k.style.setProperty("--hero-rotate-x", "0deg"), k.onpointermove = (M) => {
      if (M.pointerType === "touch") return;
      const ne = k.getBoundingClientRect(), le = ((M.clientX - ne.left) / ne.width - 0.5) * 2, me = ((M.clientY - ne.top) / ne.height - 0.5) * 2;
      k.style.setProperty("--hero-rotate-y", `${le * 8}deg`), k.style.setProperty("--hero-rotate-x", `${me * -5}deg`);
    }, k.onpointerleave = () => {
      k.style.setProperty("--hero-rotate-y", "0deg"), k.style.setProperty("--hero-rotate-x", "0deg");
    }, k.ondblclick = () => {
      k.style.setProperty("--hero-rotate-y", "0deg"), k.style.setProperty("--hero-rotate-x", "0deg");
    };
    const ke = () => {
      window.appNavigate && window.appNavigate(`/listings/${re.id}`);
    };
    k.onclick = ke, k.setAttribute("role", "button"), k.setAttribute("tabindex", "0"), k.setAttribute("aria-label", `Inspect ${ce.year} ${ce.make} ${ce.model}`), k.onkeydown = (M) => {
      (M.key === "Enter" || M.key === " ") && (M.preventDefault(), ke());
    };
    const X = gt().includes(re.id), D = Yl().includes(re.id);
    m.innerHTML = `
      <p class="moto-hero-model-line">${o(`${ce.make} ${ce.model}`.toUpperCase())}</p>
      <div class="moto-hero-sub-meta">
        <span class="moto-hero-price">${ee(re.asking_price)} · ${o(ce.year)} · ${Je(ce.odometer_km)}</span>
        ${re.approved_inspection ? he(`PPI ${re.approved_inspection.recommendation}`, "success", "✓") : ""}
        <a href="/listings/${re.id}" data-link class="btn btn-primary btn-sm">Inspect Bike →</a>
        <button type="button" id="hero-inline-compare" class="btn btn-secondary btn-sm">${X ? "✓ In Comparison" : "+ Compare"}</button>
      </div>
    `, (S = document.getElementById("hero-inline-compare")) == null || S.addEventListener("click", () => {
      const M = Ga(re.id);
      if (M.limitHit) {
        T(`Compare up to ${Xn} motorcycles at once.`, "error");
        return;
      }
      Ya(document), oe(), document.getElementById("hero-inline-compare").textContent = M.selected ? "✓ In Comparison" : "+ Compare";
    }), w && w.setAttribute("href", `/listings/${re.id}`), L && (L.classList.toggle("active", X), L.setAttribute("aria-pressed", String(X)), L.textContent = X ? "✓" : "+"), H && (H.classList.toggle("active", D), H.setAttribute("aria-pressed", String(D))), _.querySelectorAll(".hero-step-num").forEach((M, ne) => {
      const le = ne === p;
      M.classList.toggle("active", le), M.setAttribute("aria-selected", String(le));
    });
  };
  L == null || L.addEventListener("click", () => {
    const pe = $[p];
    if (!pe) return;
    if (Ga(pe.id).limitHit) {
      T(`Compare up to ${Xn} motorcycles at once.`, "error");
      return;
    }
    Ya(document), oe();
  }), H == null || H.addEventListener("click", () => {
    const pe = $[p];
    if (!pe) return;
    const re = dd(pe.id);
    H.classList.toggle("active", re), H.setAttribute("aria-pressed", String(re)), T(re ? "Saved motorcycle to favorites." : "Removed from favorites.", "info");
  }), (We = document.getElementById("hero-prev-btn")) == null || We.addEventListener("click", () => z(p - 1)), (ct = document.getElementById("hero-next-btn")) == null || ct.addEventListener("click", () => z(p + 1));
  const de = () => {
    const pe = !!(d.trim() || f !== "all");
    Oe.hidden = !pe;
    const re = d.trim().toLowerCase(), ce = s.filter((we) => {
      var X;
      const ke = we.vehicle;
      return !(f === "ppi" && !we.approved_inspection || f === "under_250k" && Number(we.asking_price) > 25e4 || re && !`${ke.year} ${ke.make} ${ke.model} ${ke.variant || ""} ${ke.city || ""} ${ke.engine_spec || ""} ${((X = we.seller) == null ? void 0 : X.display_name) || ""}`.toLowerCase().includes(re));
    });
    if (te && (te.textContent = `${ce.length} motorcycle${ce.length === 1 ? "" : "s"}`), !ce.length) {
      Q.innerHTML = `<div style="grid-column:1/-1;">${ot(
        "No matching motorcycles",
        "Try resetting filters or evaluate an external motorcycle directly.",
        '<a href="/vehicle-want" data-link class="btn btn-primary btn-sm">Evaluate External Bike →</a>'
      )}</div>`;
      return;
    }
    Q.innerHTML = ce.map((we) => Zl(we, { highlightQuery: d.trim() })).join(""), es(Q), Jl(Q);
  };
  De.addEventListener("input", (pe) => {
    d = pe.target.value, de();
  }), c.querySelectorAll("[data-chip]").forEach((pe) => {
    pe.addEventListener("click", () => {
      f = pe.dataset.chip, c.querySelectorAll("[data-chip]").forEach((re) => {
        re.setAttribute("aria-pressed", re.dataset.chip === f ? "true" : "false");
      }), de();
    });
  }), Oe.addEventListener("click", () => {
    d = "", f = "all", De.value = "", c.querySelectorAll("[data-chip]").forEach((pe) => {
      pe.setAttribute("aria-pressed", pe.dataset.chip === "all" ? "true" : "false");
    }), de();
  });
  const Ce = () => {
    if (s.length < 2) {
      se.innerHTML = ot(
        "Need at least 2 motorcycles for comparison",
        "Seed demo listings or add a second motorcycle listing to compare specs side-by-side."
      );
      return;
    }
    let pe = s[0].id, re = s[1].id;
    const ce = s.find((X) => String(X.vehicle.make).toLowerCase().includes("ktm")), we = s.find((X) => String(X.vehicle.make).toLowerCase().includes("triumph"));
    ce && we && (pe = ce.id, re = we.id);
    const ke = () => {
      var S, M, ne, le, me, fe;
      const X = s.find((ae) => ae.id === Number(pe)) || s[0], D = s.find((ae) => ae.id === Number(re)) || s[1], Y = Math.min(Number(X.asking_price), Number(D.asking_price)), F = Math.min(Number(X.vehicle.odometer_km), Number(D.vehicle.odometer_km));
      se.innerHTML = `
        <div class="grid grid-2" style="margin-bottom:18px;">
          <div class="field">
            <label for="qc-bike-a">Motorcycle A</label>
            <select id="qc-bike-a">
              ${s.map((ae) => `<option value="${ae.id}" ${ae.id === X.id ? "selected" : ""}>${o(ae.vehicle.year)} ${o(ae.vehicle.make)} ${o(ae.vehicle.model)} (${ee(ae.asking_price)})</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="qc-bike-b">Motorcycle B</label>
            <select id="qc-bike-b">
              ${s.map((ae) => `<option value="${ae.id}" ${ae.id === D.id ? "selected" : ""}>${o(ae.vehicle.year)} ${o(ae.vehicle.make)} ${o(ae.vehicle.model)} (${ee(ae.asking_price)})</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="compare-matrix-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th class="cmp-metric-col">Metric</th>
                <th class="compare-bike-head">
                  <div class="compare-bike-photo">${(M = (S = X.gallery) == null ? void 0 : S[0]) != null && M.url ? `<img src="${o(X.gallery[0].url)}" alt="${o(X.vehicle.model)}" />` : Sn()}</div>
                  <strong>${o(X.vehicle.make)} ${o(X.vehicle.model)}</strong>
                </th>
                <th class="compare-bike-head">
                  <div class="compare-bike-photo">${(le = (ne = D.gallery) == null ? void 0 : ne[0]) != null && le.url ? `<img src="${o(D.gallery[0].url)}" alt="${o(D.vehicle.model)}" />` : Sn()}</div>
                  <strong>${o(D.vehicle.make)} ${o(D.vehicle.model)}</strong>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Asking Price</td>
                <td class="tabular"><strong>${ee(X.asking_price)}</strong>${Number(X.asking_price) === Y ? '<span class="cmp-winner">Lower</span>' : ""}</td>
                <td class="tabular"><strong>${ee(D.asking_price)}</strong>${Number(D.asking_price) === Y ? '<span class="cmp-winner">Lower</span>' : ""}</td>
              </tr>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Year &amp; Odometer</td>
                <td class="tabular">${o(X.vehicle.year)} · ${Je(X.vehicle.odometer_km)}${Number(X.vehicle.odometer_km) === F ? '<span class="cmp-winner">Less Km</span>' : ""}</td>
                <td class="tabular">${o(D.vehicle.year)} · ${Je(D.vehicle.odometer_km)}${Number(D.vehicle.odometer_km) === F ? '<span class="cmp-winner">Less Km</span>' : ""}</td>
              </tr>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Engine / Spec</td>
                <td>${o(X.vehicle.engine_spec || X.vehicle.fuel_type)}</td>
                <td>${o(D.vehicle.engine_spec || D.vehicle.fuel_type)}</td>
              </tr>
              <tr>
                <td class="cmp-metric-col">PPI Status</td>
                <td>${X.approved_inspection ? he(`PPI ${X.approved_inspection.recommendation}`, "success", "✓") : '<span class="muted">Not inspected</span>'}</td>
                <td>${D.approved_inspection ? he(`PPI ${D.approved_inspection.recommendation}`, "success", "✓") : '<span class="muted">Not inspected</span>'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="flex-between" style="margin-top:16px;">
          <span class="small-text muted">Need 3 motorcycles, completeness scores, and difference highlighting?</span>
          <a href="/compare?ids=${X.id},${D.id}" data-link class="btn btn-primary btn-sm">Open Full Comparison Matrix →</a>
        </div>
      `, (me = document.getElementById("qc-bike-a")) == null || me.addEventListener("change", (ae) => {
        pe = Number(ae.target.value), ke();
      }), (fe = document.getElementById("qc-bike-b")) == null || fe.addEventListener("change", (ae) => {
        re = Number(ae.target.value), ke();
      });
    };
    ke();
  };
  try {
    if (s = (await q("/api/listings?category=bike&page_size=36")).items || [], !s.length) {
      g.textContent = "AUTOSPHERE", h.textContent = "MOTO", k.innerHTML = Sn(), Q.innerHTML = `<div style="grid-column:1/-1;">${ot(
        "No approved motorcycles yet",
        "Run scripts/seed_demo.py or sign in as a seller/admin to populate motorcycle listings.",
        '<a href="/account" data-link class="btn btn-primary btn-sm">Account &amp; Sign In →</a>'
      )}</div>`, se.innerHTML = ot("No motorcycles loaded", "Populate demo listings to compare motorcycles.");
      return;
    }
    $ = Mp(s), _.innerHTML = $.map(
      (re, ce) => `
        <button
          type="button"
          class="hero-step-num${ce === 0 ? " active" : ""}"
          data-hero-idx="${ce}"
          role="tab"
          aria-selected="${ce === 0 ? "true" : "false"}"
          title="${o(re.vehicle.make + " " + re.vehicle.model)}"
        >0${ce + 1}</button>`
    ).join(""), _.querySelectorAll("[data-hero-idx]").forEach((re) => {
      re.addEventListener("click", () => z(Number(re.dataset.heroIdx)));
    }), z(0), de(), Ce(), oe();
  } catch (pe) {
    Q.innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${o(pe.message)}</div>`;
  }
}
async function Ip(c) {
  if (!G.user) {
    c.innerHTML = ot(
      "Sign in to manage Pre-Purchase Inspections (PPI/PDI)",
      "Customers, inspectors, garage partners, and admins can track inspection bookings, 12-section checklists, evidence, and PDF reports.",
      '<a href="/account" data-link class="btn btn-primary">Sign In</a>'
    );
    return;
  }
  const v = new URLSearchParams(window.location.search);
  let s = v.get("booking") ? Number(v.get("booking")) : null, $ = 0;
  const p = Ae("inspector", "garage_partner", "admin");
  c.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Verified Diagnostics &amp; Evidence</span>
        <h1 class="h1" style="margin-top:10px;">Pre-Purchase Inspections (PPI / PDI)</h1>
        <p class="muted">12-section component checklist, photo evidence, repair estimates, and admin-reviewed BUY / NEGOTIATE / AVOID reports.</p>
      </div>
      <div class="flex-row">
        <button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="mine">My Bookings</button>
        ${p ? '<button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="assigned">Assigned to Me</button>' : ""}
        ${Ae("admin") ? '<button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="all">All Bookings (Admin)</button>' : ""}
      </div>
    </div>

    <div class="alert alert-warn section-block small-text">
      <strong>Inspection Integrity Policy:</strong> Items marked <code>not_tested</code> or <code>not_checked</code> NEVER count as passed.
      A visual inspection is not a full mechanical diagnosis and cannot guarantee hidden defects do not exist.
    </div>

    <div class="grid grid-2" style="grid-template-columns:minmax(260px, 0.9fr) 1.5fr;align-items:start;">
      <div class="card">
        <h2 class="h3">Inspection Bookings</h2>
        <div id="insp-list" class="stack"><div class="spinner"></div></div>
      </div>
      <div id="insp-detail" class="card">
        <p class="muted">Select an inspection booking on the left to view checklist findings, evidence, and report.</p>
      </div>
    </div>
  `;
  let f = Ae("inspector", "garage_partner") && !Ae("admin") ? "assigned" : "mine";
  const d = () => {
    c.querySelectorAll(".scope-tab").forEach((k) => {
      const m = k.dataset.scope === f;
      k.classList.toggle("btn-primary", m), k.classList.toggle("btn-secondary", !m), k.setAttribute("aria-pressed", String(m));
    }), c.querySelectorAll(".insp-item-btn").forEach((k) => {
      const m = Number(k.dataset.id) === Number(s);
      k.classList.toggle("active", m), k.setAttribute("aria-pressed", String(m)), m ? k.setAttribute("aria-current", "true") : k.removeAttribute("aria-current");
    });
  }, g = async (k = !1) => {
    const m = document.getElementById("insp-list"), _ = document.getElementById("insp-detail");
    d();
    try {
      const w = await q(`/api/inspections/bookings?scope=${f}`);
      if (!w.bookings.length) {
        s = null, m.innerHTML = `<p class="small-text muted">No bookings in '${o(f)}' view. Book a PPI from any motorcycle listing or Evaluate a Bike.</p>`, !k && _ && (delete _.dataset.loaded, _.classList.remove("is-loading"), _.innerHTML = '<p class="muted">No inspection bookings found in this view.</p>');
        return;
      }
      (!s || !w.bookings.some((L) => Number(L.id) === Number(s))) && (k || (s = Number(w.bookings[0].id))), m.innerHTML = w.bookings.map(
        (L) => `
          <button type="button" class="insp-item-btn${Number(L.id) === Number(s) ? " active" : ""}" data-id="${L.id}" aria-pressed="${Number(L.id) === Number(s) ? "true" : "false"}">
            <div class="flex-between">
              <strong>#${L.id} • ${o(L.year)} ${o(L.make)} ${o(L.model)}</strong>
              ${Te(L.status)}
            </div>
            <div class="small-text muted">${o(L.location)} • Preferred: ${vt(L.preferred_date)}</div>
            <div class="small-text muted">Fee: ${ee(L.fee_amount)} (${o(L.payment_status)})</div>
          </button>`
      ).join(""), m.querySelectorAll(".insp-item-btn").forEach((L) => {
        L.addEventListener("click", () => h(L.dataset.id));
      }), d(), !k && s && await h(s);
    } catch (w) {
      m.innerHTML = `<div class="alert alert-danger">${o(w.message)}</div>`;
    }
  }, h = async (k) => {
    const m = document.getElementById("insp-detail");
    s = Number(k), d();
    const _ = ++$;
    m.dataset.loaded === "1" ? m.classList.add("is-loading") : m.innerHTML = '<div class="spinner"></div>';
    try {
      const w = await q(`/api/inspections/bookings/${k}`);
      if (_ !== $) return;
      m.classList.remove("is-loading"), m.dataset.loaded = "1";
      const L = w.booking, H = w.vehicle, Q = w.assignments[0] || null, te = Ae("admin") || Q && Q.assignee_user_id === G.user.id && (Q.assignee_type !== "garage_partner" || Q.acceptance_state === "accepted"), De = Q && Q.assignee_user_id === G.user.id && Q.acceptance_state === "pending", Oe = w.report ? `
          <div class="alert ${w.report.recommendation === "BUY" ? "alert-success" : w.report.recommendation === "AVOID" ? "alert-danger" : "alert-warn"}">
            <div class="flex-between">
              <div>
                <strong>Recommendation: ${o(w.report.recommendation)}</strong> (Report v${w.report.version} • ${o(w.report.report_date)})
              </div>
              ${Te(w.report.review_status)}
            </div>
            <p style="margin-top:6px;">${o(w.report.recommendation_reasons)}</p>
            <p class="small-text">
              <strong>Estimated Repair Band:</strong> ${ee(w.report.repair_total_low)} – ${ee(w.report.repair_total_high)}<br/>
              <strong>Assumptions:</strong> ${o(w.report.repair_assumptions)}
            </p>
            ${w.report.market_val_low !== null ? `
              <p class="small-text">
                <strong>Market Range:</strong> ${ee(w.report.market_val_low)} – ${ee(w.report.market_val_high)}
                | <strong>Negotiation Band:</strong> ${ee(w.report.negotiation_low)} – ${ee(w.report.negotiation_high)}<br/>
                <em>Basis: ${o(w.report.valuation_basis)}</em>
              </p>` : `<p class="small-text"><em>${o(w.report.valuation_basis || "Market valuation omitted due to sparse comparables.")}</em></p>`}
            <p class="small-text"><strong>Limitations:</strong> ${o(w.report.limitations)}</p>
            <a href="/api/inspections/bookings/${L.id}/report.pdf" target="_blank" class="btn btn-secondary btn-sm">⬇ Download PDF Report</a>
          </div>` : `<div class="alert alert-info small-text">
             ${w.pending_report_count > 0 ? "An inspection report was submitted and is awaiting admin review/approval." : "No formal report submitted yet."}
           </div>`;
      m.innerHTML = `
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <h2 class="h2">Booking #${L.id} — ${o(H.year)} ${o(H.make)} ${o(H.model)}</h2>
            <p class="small-text muted">${Je(H.odometer_km)} • ${o(L.location)} • Customer: ${o(w.customer.full_name)}</p>
          </div>
          ${Te(L.status)}
        </div>

        ${Q ? `
          <div class="alert alert-info small-text" style="margin-bottom:10px;">
            <strong>Assigned To:</strong> ${o(Q.assignee_name)} (${o(Q.assignee_type)}) —
            Acceptance: ${Te(Q.acceptance_state)}
            ${De ? `
              <div class="flex-row" style="margin-top:8px;">
                <button type="button" class="btn btn-success btn-sm" id="btn-accept-assign">Accept Assignment</button>
                <button type="button" class="btn btn-danger btn-sm" id="btn-reject-assign">Reject Assignment</button>
              </div>` : ""}
          </div>` : '<div class="alert alert-warn small-text" style="margin-bottom:10px;">Awaiting admin assignment to an inspector or garage partner.</div>'}

        ${Oe}

        <div class="flex-between" style="margin:14px 0 8px;">
          <h3 class="h3">12-Section Checklist (${w.checklist_summary.checked}/${w.checklist_summary.total} checked, ${w.checklist_summary.not_tested_or_unchecked} not tested)</h3>
        </div>

        <form id="checklist-form" class="stack">
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Component</th>
                  <th>State</th>
                  <th>Condition</th>
                  <th>Severity</th>
                  <th>Repair Est (₹)</th>
                  <th>Defect / Remarks</th>
                </tr>
              </thead>
              <tbody>
                ${w.checklist.map(
        (B) => `
                  <tr data-key="${o(B.item_key)}">
                    <td><strong>${o(B.item_label)}</strong><div class="small-text muted">${o(B.section.replaceAll("_", " "))}</div></td>
                    <td>
                      <select class="ck-state" ${te ? "" : "disabled"}>
                        <option value="not_tested" ${B.state === "not_tested" ? "selected" : ""}>not_tested</option>
                        <option value="not_checked" ${B.state === "not_checked" ? "selected" : ""}>not_checked</option>
                        <option value="not_applicable" ${B.state === "not_applicable" ? "selected" : ""}>not_applicable</option>
                        <option value="checked" ${B.state === "checked" ? "selected" : ""}>checked</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-cond" ${te ? "" : "disabled"}>
                        <option value="na" ${B.condition_rating === "na" ? "selected" : ""}>na</option>
                        <option value="good" ${B.condition_rating === "good" ? "selected" : ""}>good</option>
                        <option value="fair" ${B.condition_rating === "fair" ? "selected" : ""}>fair</option>
                        <option value="attention" ${B.condition_rating === "attention" ? "selected" : ""}>attention</option>
                        <option value="critical" ${B.condition_rating === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-sev" ${te ? "" : "disabled"}>
                        <option value="none" ${B.severity === "none" ? "selected" : ""}>none</option>
                        <option value="minor" ${B.severity === "minor" ? "selected" : ""}>minor</option>
                        <option value="moderate" ${B.severity === "moderate" ? "selected" : ""}>moderate</option>
                        <option value="major" ${B.severity === "major" ? "selected" : ""}>major</option>
                        <option value="critical" ${B.severity === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td style="min-width:130px;">
                      <input type="number" class="ck-low" value="${B.repair_est_low}" min="0" placeholder="Min" style="width:60px;" ${te ? "" : "disabled"} />
                      <input type="number" class="ck-high" value="${B.repair_est_high}" min="0" placeholder="Max" style="width:60px;" ${te ? "" : "disabled"} />
                    </td>
                    <td style="min-width:160px;">
                      <input type="text" class="ck-defect" value="${o(B.defect_description || B.remarks || "")}" placeholder="Findings / remarks" ${te ? "" : "disabled"} />
                    </td>
                  </tr>`
      ).join("")}
              </tbody>
            </table>
          </div>
          ${te ? '<button type="submit" class="btn btn-primary btn-sm" style="align-self:flex-start;">Save Checklist Progress</button>' : ""}
        </form>

        <div class="section-block" style="margin-top:16px;">
          <h3 class="h3">Photo Evidence (${w.evidence.length})</h3>
          <div class="grid grid-3" style="margin-bottom:10px;">
            ${w.evidence.map(
        (B) => `
              <div class="card" style="padding:8px;">
                <img src="${o(B.url)}" alt="${o(B.caption)}" style="width:100%;height:110px;object-fit:cover;border-radius:6px;" />
                <div class="small-text" style="margin-top:4px;">${o(B.caption)}</div>
              </div>`
      ).join("") || '<p class="small-text muted">No evidence uploaded yet.</p>'}
          </div>
          ${te ? `
            <form id="evidence-form" class="flex-row">
              <input type="file" id="ev-file" accept="image/jpeg,image/png,image/webp" required />
              <input type="text" id="ev-caption" placeholder="Caption linked to finding" required style="padding:6px 10px;border:1px solid var(--border-strong);border-radius:6px;" />
              <button type="submit" class="btn btn-secondary btn-sm">Upload Evidence</button>
            </form>` : ""}
        </div>

        ${te ? `
          <form id="submit-report-form" class="card" style="background:var(--surface-alt);margin-top:14px;">
            <h3 class="h3">Submit / Update PPI Report for Admin Approval</h3>
            <div class="form-grid">
              <div class="field">
                <label for="rep-rec">Recommendation</label>
                <select id="rep-rec" name="recommendation">
                  <option value="BUY">BUY</option>
                  <option value="NEGOTIATE" selected>NEGOTIATE</option>
                  <option value="AVOID">AVOID</option>
                </select>
              </div>
              <div class="field full">
                <label for="rep-reasons">Reasons &amp; Key Findings</label>
                <textarea id="rep-reasons" name="recommendation_reasons" required placeholder="Summarize verified strengths, defects, and items not tested"></textarea>
              </div>
              <div class="field full">
                <label for="rep-assump">Repair Estimate Assumptions</label>
                <input id="rep-assump" name="repair_assumptions" required value="Estimates based on aftermarket/OEM workshop parts & local labour bands." />
              </div>
              <div class="field full">
                <button type="submit" class="btn btn-primary btn-sm">Submit Report Version</button>
              </div>
            </div>
          </form>` : ""}
      `, De && (m.querySelector("#btn-accept-assign").addEventListener("click", async () => {
        try {
          await q(`/api/inspections/bookings/${L.id}/respond`, {
            method: "POST",
            body: { acceptance_state: "accepted", response_note: "Accepted by partner" }
          }), T("Assignment accepted!", "success"), await h(L.id), g(!0);
        } catch (B) {
          T(B.message, "error");
        }
      }), m.querySelector("#btn-reject-assign").addEventListener("click", async () => {
        try {
          await q(`/api/inspections/bookings/${L.id}/respond`, {
            method: "POST",
            body: { acceptance_state: "rejected", response_note: "Unavailable for slot" }
          }), T("Assignment rejected.", "info"), await h(L.id), g(!0);
        } catch (B) {
          T(B.message, "error");
        }
      })), te && (m.querySelector("#checklist-form").addEventListener("submit", async (B) => {
        B.preventDefault();
        const se = [];
        m.querySelectorAll("tbody tr[data-key]").forEach((oe) => {
          se.push({
            item_key: oe.dataset.key,
            state: oe.querySelector(".ck-state").value,
            condition_rating: oe.querySelector(".ck-cond").value,
            severity: oe.querySelector(".ck-sev").value,
            repair_est_low: Number(oe.querySelector(".ck-low").value || 0),
            repair_est_high: Number(oe.querySelector(".ck-high").value || 0),
            defect_description: oe.querySelector(".ck-defect").value || null
          });
        });
        try {
          await q(`/api/inspections/bookings/${L.id}/checklist`, { method: "PUT", body: { items: se } }), T("Checklist saved! (Untested items remain strictly marked not passed.)", "success"), await h(L.id), g(!0);
        } catch (oe) {
          T(oe.message, "error");
        }
      }), m.querySelector("#evidence-form").addEventListener("submit", async (B) => {
        B.preventDefault();
        const se = m.querySelector("#ev-file").files[0], oe = m.querySelector("#ev-caption").value;
        try {
          const C = await En(se, "inspection_evidence", "inspection_booking", L.id);
          await q(`/api/inspections/bookings/${L.id}/evidence`, {
            method: "POST",
            body: { file_id: C.file.id, caption: oe }
          }), T("Evidence photo uploaded!", "success"), await h(L.id);
        } catch (C) {
          T(C.message, "error");
        }
      }), m.querySelector("#submit-report-form").addEventListener("submit", async (B) => {
        B.preventDefault();
        const se = new FormData(B.target);
        try {
          await q(`/api/inspections/bookings/${L.id}/report`, {
            method: "POST",
            body: {
              recommendation: se.get("recommendation"),
              recommendation_reasons: se.get("recommendation_reasons"),
              repair_assumptions: se.get("repair_assumptions")
            }
          }), T("Report submitted for admin approval!", "success"), await h(L.id), g(!0);
        } catch (oe) {
          T(oe.message, "error");
        }
      }));
    } catch (w) {
      if (_ !== $) return;
      m.classList.remove("is-loading"), delete m.dataset.loaded, m.innerHTML = `<div class="alert alert-danger">${o(w.message)}</div>`;
    }
  };
  c.querySelectorAll(".scope-tab").forEach((k) => {
    k.addEventListener("click", () => {
      f = k.dataset.scope, s = null, g();
    });
  }), await g();
}
async function Rp(c) {
  const v = "bike", s = "Motorcycles & Touring", $ = new URLSearchParams(window.location.search);
  c.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Verified Marketplace · 2-Wheelers</span>
        <h1 class="h1" style="margin-top:10px;">${o(s)}</h1>
        <p class="muted">Filter motorcycles by make, model, budget, year, kilometres, fuel, transmission, and city. Add up to 3 bikes to compare side-by-side.</p>
      </div>
      <div class="flex-row">
        <a href="/compare" data-link class="btn btn-primary">Compare Bikes (${gt().length}) →</a>
        <a href="/vehicle-want" data-link class="btn btn-secondary">Found a bike elsewhere? Evaluate it</a>
      </div>
    </div>

    <form id="market-filter-form" class="card section-block">
      <div class="form-grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));">
        <div class="field">
          <label for="f-q">Keyword</label>
          <input id="f-q" name="q" value="${o($.get("q") || "")}" placeholder="e.g. KTM, Triumph, Classic 350" />
        </div>
        <div class="field">
          <label for="f-make">Make</label>
          <input id="f-make" name="make" value="${o($.get("make") || "")}" placeholder="e.g. KTM, Royal Enfield, Yamaha" />
        </div>
        <div class="field">
          <label for="f-min-price">Min Price (₹)</label>
          <input id="f-min-price" name="min_price" type="number" min="0" value="${o($.get("min_price") || "")}" />
        </div>
        <div class="field">
          <label for="f-max-price">Max Price (₹)</label>
          <input id="f-max-price" name="max_price" type="number" min="0" value="${o($.get("max_price") || "")}" />
        </div>
        <div class="field">
          <label for="f-min-year">Min Year</label>
          <input id="f-min-year" name="min_year" type="number" min="1980" max="2027" value="${o($.get("min_year") || "")}" />
        </div>
        <div class="field">
          <label for="f-max-km">Max Km</label>
          <input id="f-max-km" name="max_km" type="number" min="0" value="${o($.get("max_km") || "")}" />
        </div>
        <div class="field">
          <label for="f-fuel">Fuel</label>
          <select id="f-fuel" name="fuel_type">
            <option value="">Any Fuel</option>
            ${["Petrol", "Diesel", "CNG", "Electric", "Hybrid"].map((d) => `<option value="${d}" ${$.get("fuel_type") === d ? "selected" : ""}>${d}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="f-trans">Transmission</label>
          <select id="f-trans" name="transmission">
            <option value="">Any</option>
            ${["Manual", "Automatic", "CVT", "AMT"].map((d) => `<option value="${d}" ${$.get("transmission") === d ? "selected" : ""}>${d}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="f-location">City / State</label>
          <input id="f-location" name="location" value="${o($.get("location") || "")}" placeholder="e.g. Pune, Bengaluru" />
        </div>
        <div class="field">
          <label for="f-sort">Sort</label>
          <select id="f-sort" name="sort">
            <option value="newest">Featured / Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="year_desc">Newest Model Year</option>
            <option value="km_asc">Lowest Odometer</option>
          </select>
        </div>
      </div>
      <div class="flex-row" style="margin-top:16px;">
        <button type="submit" class="btn btn-primary btn-sm">Apply Filters</button>
        <button type="button" id="reset-filters-btn" class="btn btn-ghost btn-sm">Reset Filters</button>
      </div>
    </form>

    <div id="market-results" class="other-grid">
      <div class="state-box"><div class="spinner"></div><p>Loading ${o(v)}s...</p></div>
    </div>
  `;
  const p = document.getElementById("market-filter-form"), f = async () => {
    const d = document.getElementById("market-results"), g = new FormData(p), h = new URLSearchParams({ category: v, page_size: "24" });
    for (const [k, m] of g.entries())
      String(m).trim() && h.set(k, String(m).trim());
    try {
      const k = await q(`/api/listings?${h.toString()}`);
      if (!k.items.length) {
        d.innerHTML = `<div style="grid-column:1/-1;">${ot("No matching vehicles found", "Try broadening your price, year, or location filters.")}</div>`;
        return;
      }
      const m = String(g.get("q") || "").trim();
      d.innerHTML = k.items.map((_) => Zl(_, { highlightQuery: m })).join(""), es(d), Jl(d);
    } catch (k) {
      d.innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${o(k.message)}</div>`;
    }
  };
  p.addEventListener("submit", (d) => {
    d.preventDefault(), f();
  }), document.getElementById("reset-filters-btn").addEventListener("click", () => {
    p.reset(), f();
  }), await f();
}
async function Ap(c, v) {
  var s;
  c.innerHTML = '<div class="state-box"><div class="spinner"></div><p>Loading vehicle showcase...</p></div>';
  try {
    const p = (await q(`/api/listings/${v}`)).listing, f = p.vehicle, d = G.publicSettings.inspection_fee_bike, g = p.gallery && p.gallery.length ? `<img src="${o(p.gallery[0].url)}" alt="${o(f.year + " " + f.make + " " + f.model)}" />` : Sn(), h = gt().includes(Number(p.id)), k = p.gallery && p.gallery.length > 1 ? `<div class="grid grid-2" style="margin-top:16px;">${p.gallery.slice(1).map((_) => `<img src="${o(_.url)}" alt="Additional vehicle view" style="width:100%;max-height:200px;object-fit:contain;border-radius:10px;background:var(--bg-deep);padding:8px;border:1px solid var(--border);" />`).join("")}</div>` : "", m = (((s = p.seller) == null ? void 0 : s.display_name) || "AS").split(" ").filter(Boolean).slice(0, 2).map((_) => _[0].toUpperCase()).join("") || "AS";
    c.innerHTML = `
      <section class="top-surface" aria-label="Vehicle Showroom Stage">
        <div class="showcase-inner">
          <div class="flex-between">
            <nav class="breadcrumb-line" aria-label="Breadcrumb">
              <a href="/" data-link>Home</a>
              <span>/</span>
              <a href="/bikes" data-link>Motorcycles</a>
              <span>/</span>
              <span>${o(f.year)} ${o(f.make)} ${o(f.model)}</span>
            </nav>
            <div class="flex-row">
              ${p.is_demo ? he("DEMO DATA", "demo", "◈") : ""}
              ${he(p.listing_state, "info", "•")}
              ${he(`Docs: ${p.document_review_state.replaceAll("_", " ")}`, p.document_review_state === "reviewed" ? "success" : "warn", "✓")}
            </div>
          </div>

          <div class="poster-heading">
            <span class="eyebrow-label" style="justify-content:center;margin-bottom:10px;">
              <span class="status-dot"></span> ${o(f.city || "India")}${f.state ? `, ${o(f.state)}` : ""} · ${o(f.color || "Studio Edition")}
            </span>
            <small>${o(f.make)} · ${o(f.year)}</small>
            <h1>${o(f.model)} ${o(f.variant || "")}</h1>
          </div>

          <div class="photo-stage-box">
            ${g}
          </div>
        </div>

        <div class="spec-strip">
          <div class="spec-strip-cell spec-strip-price">
            <span class="label">${p.negotiable ? "Asking Price (Negotiable)" : "Fixed Asking Price"}</span>
            <span class="spec-value">${ee(p.asking_price)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Year</span>
            <span class="spec-value">${o(f.year)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Odometer</span>
            <span class="spec-value">${Je(f.odometer_km)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Fuel</span>
            <span class="spec-value">${o(f.fuel_type)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Transmission</span>
            <span class="spec-value">${o(f.transmission)}</span>
          </div>
          <div class="spec-strip-actions">
            <button type="button" id="btn-book-ppi" class="btn btn-accent btn-sm">Book PPI (${ee(d)})</button>
            <button type="button" id="btn-toggle-compare" class="btn btn-secondary btn-sm">${h ? "✓ In Comparison" : "+ Compare Bike"}</button>
            <button type="button" id="btn-chat-seller" class="btn btn-secondary btn-sm">Message Seller</button>
          </div>
        </div>
      </section>

      <section class="spec-cards section-block" aria-label="Technical Details, Inspection, and Seller Trust">
        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">01</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h6M7 16h8"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>Specifications &amp; Vehicle History.</strong> ${o(p.description)}</p>
            ${k}
          </div>
          <dl class="spec-dl">
            <div><dt>Category</dt><dd>${o(f.category.toUpperCase())}</dd></div>
            <div><dt>Engine / Motor</dt><dd>${o(f.engine_spec || "Not specified")}</dd></div>
            <div><dt>Exterior Color</dt><dd>${o(f.color || "Not specified")}</dd></div>
            <div><dt>Masked Reg Prefix</dt><dd>${o(f.reg_prefix_masked || "Hidden / Private")}</dd></div>
            <div><dt>Location</dt><dd>${o(f.city || "")}${f.state ? `, ${o(f.state)}` : ""}</dd></div>
            <div><dt>Listed Date</dt><dd>${vt(p.created_at)}</dd></div>
          </dl>
        </div>

        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">02</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>PPI &amp; Listing Completeness.</strong> ${o(p.completeness.disclaimer)}</p>
            ${p.approved_inspection ? `
              <div class="alert ${p.approved_inspection.recommendation === "BUY" ? "alert-success" : "alert-warn"}" style="margin-top:14px;">
                <strong>Approved PPI Report (v${p.approved_inspection.version})</strong><br/>
                Verdict: <strong>${o(p.approved_inspection.recommendation)}</strong> (${o(p.approved_inspection.report_date)})<br/>
                <a href="/inspections?booking=${p.approved_inspection.booking_id}" data-link class="btn btn-secondary btn-sm" style="margin-top:10px;">Open Full Report</a>
              </div>` : ""}
          </div>
          <div>
            <dl class="spec-dl">
              <div><dt>Completeness Score</dt><dd>${p.completeness.completeness_score} / 100</dd></div>
            </dl>
            <ul class="small-text muted" style="padding-left:18px;margin:10px 0 0;">
              ${p.completeness.factors.map((_) => `<li>${o(_)}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">03</span>
            <span class="garage-round">${o(m)}</span>
          </div>
          <div>
            <p class="spec-lead"><strong>${o(p.seller.display_name)}</strong> (${o(p.seller.seller_type.replaceAll("_", " "))}) — ${o(p.seller.city || "")}</p>
            <p class="small-text muted" style="margin-top:8px;">Badges strictly describe checked records — separate from seller reputation.</p>
            <div class="flex-row" style="margin-top:12px;">${Xl(p.seller.verified_badges)}</div>
          </div>
          <div>
            <dl class="spec-dl">
              <div><dt>Seller Rating</dt><dd>${p.seller.reputation.rating_avg ? `${p.seller.reputation.rating_avg} / 5` : "No ratings yet"}</dd></div>
              <div><dt>Reviews / Orders</dt><dd>${p.seller.reputation.review_count} reviews · ${p.seller.reputation.completed_orders} simulated</dd></div>
            </dl>
            <div class="flex-row" style="margin-top:16px;">
              <button type="button" id="btn-add-to-garage" class="btn btn-secondary btn-sm">+ Add to My Garage</button>
              <a href="/parts?vehicle_category=bike&make=${encodeURIComponent(f.make)}&model=${encodeURIComponent(f.model)}&year=${f.year}" data-link class="btn btn-secondary btn-sm">Compatible Parts</a>
              <a href="/compare?ids=${p.id}" data-link class="btn btn-secondary btn-sm">Compare</a>
              <button type="button" id="btn-report-listing" class="btn btn-ghost btn-sm">Report</button>
            </div>
          </div>
        </div>
      </section>
    `, document.getElementById("btn-toggle-compare").addEventListener("click", (_) => {
      const w = Ga(p.id);
      if (w.limitHit) {
        T("Compare up to 3 motorcycles at once. Remove one from the comparison bar first.", "error");
        return;
      }
      _.currentTarget.textContent = w.selected ? "✓ In Comparison" : "+ Compare Bike";
    }), document.getElementById("btn-book-ppi").addEventListener("click", () => {
      if (!G.user) {
        T("Please sign in first to book an inspection.", "error"), window.appNavigate("/account");
        return;
      }
      Ve("Book Pre-Purchase Inspection (PPI/PDI)", `
        <div class="alert alert-demo" style="margin-bottom:14px;">
          <strong>Simulated Academic Checkout:</strong> Standard fee ${ee(d)} (Comprehensive 1.4x). No real money is charged.
        </div>
        <form id="ppi-book-form" class="form-grid">
          <div class="field">
            <label for="ppi-pkg">Inspection Package</label>
            <select id="ppi-pkg" name="package_type">
              <option value="ppi_standard">PPI Standard (${ee(d)})</option>
              <option value="ppi_comprehensive">PPI Comprehensive (${ee(Math.round(d * 1.4))})</option>
            </select>
          </div>
          <div class="field">
            <label for="ppi-date">Preferred Date</label>
            <input id="ppi-date" name="preferred_date" type="date" required value="${new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10)}" />
          </div>
          <div class="field full">
            <label for="ppi-loc">Inspection Location</label>
            <input id="ppi-loc" name="location" required value="${o((f.city || "") + (f.state ? ", " + f.state : ""))}" />
          </div>
          <div class="field">
            <label for="ppi-pay">Simulated Payment Method</label>
            <select id="ppi-pay" name="payment_method">
              <option value="simulated_upi">Simulated UPI</option>
              <option value="simulated_card">Simulated Card</option>
              <option value="simulated_netbanking">Simulated Netbanking</option>
            </select>
          </div>
          <div class="field full">
            <label for="ppi-notes">Focus Notes (optional)</label>
            <textarea id="ppi-notes" name="notes" placeholder="Any specific checks requested (e.g. cold start, suspension noise)"></textarea>
          </div>
          <div class="field full">
            <button type="submit" class="btn btn-primary">Confirm Simulated PPI Booking</button>
          </div>
        </form>
      `, (_) => {
        _.querySelector("#ppi-book-form").addEventListener("submit", async (w) => {
          w.preventDefault();
          const L = new FormData(w.target);
          try {
            const H = await q("/api/inspections/bookings", {
              method: "POST",
              body: {
                listing_id: p.id,
                package_type: L.get("package_type"),
                preferred_date: L.get("preferred_date"),
                location: L.get("location"),
                payment_method: L.get("payment_method"),
                notes: L.get("notes") || null
              }
            });
            Fe(), T(`Simulated PPI Booking #${H.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${H.booking.id}`);
          } catch (H) {
            T(H.message, "error");
          }
        });
      });
    }), document.getElementById("btn-chat-seller").addEventListener("click", async () => {
      if (!G.user) {
        T("Please sign in to message the seller.", "error"), window.appNavigate("/account");
        return;
      }
      if (G.user.id === p.seller_id) {
        T("This is your own listing.", "info");
        return;
      }
      try {
        const _ = await q("/api/conversations", {
          method: "POST",
          body: {
            context_type: "listing",
            context_id: p.id,
            recipient_user_id: p.seller_id,
            initial_message: `Hi, I am interested in your ${f.year} ${f.make} ${f.model} (Listing #${p.id}).`
          }
        });
        window.appNavigate(`/messages?conv=${_.conversation.id}`);
      } catch (_) {
        T(_.message, "error");
      }
    }), document.getElementById("btn-add-to-garage").addEventListener("click", async () => {
      if (!G.user) {
        T("Sign in to add vehicles to My Garage.", "error"), window.appNavigate("/account");
        return;
      }
      try {
        await q("/api/garage/vehicles", {
          method: "POST",
          body: { listing_id: p.id, current_odometer: f.odometer_km, purchase_price: p.asking_price }
        }), T("Added to My Garage with smart maintenance reminders!", "success"), window.appNavigate("/garage");
      } catch (_) {
        T(_.message, "error");
      }
    }), document.getElementById("btn-report-listing").addEventListener("click", () => {
      if (!G.user) {
        T("Sign in to report a listing.", "error");
        return;
      }
      Ve("Report Listing", `
        <form id="report-listing-form" class="form-grid">
          <div class="field full">
            <label for="rep-reason">Reason</label>
            <input id="rep-reason" name="reason" required placeholder="e.g. Misleading odometer or suspicious details" />
          </div>
          <div class="field full">
            <label for="rep-details">Details</label>
            <textarea id="rep-details" name="details" required></textarea>
          </div>
          <div class="field full"><button type="submit" class="btn btn-danger">Submit Report</button></div>
        </form>
      `, (_) => {
        _.querySelector("#report-listing-form").addEventListener("submit", async (w) => {
          w.preventDefault();
          const L = new FormData(w.target);
          try {
            await q("/api/complaints", {
              method: "POST",
              body: { target_type: "listing", target_id: p.id, reason: L.get("reason"), details: L.get("details") }
            }), Fe(), T("Complaint submitted for admin moderation.", "success");
          } catch (H) {
            T(H.message, "error");
          }
        });
      });
    });
  } catch ($) {
    c.innerHTML = `<div class="alert alert-danger">${o($.message)}</div>`;
  }
}
async function Dp(c) {
  if (!G.user) {
    c.innerHTML = ot(
      "Sign in to access Messages",
      "Chat safely with sellers, inspectors, and parts suppliers, attach files, or launch a simulated masked call without revealing phone numbers.",
      '<a href="/account" data-link class="btn btn-primary">Sign In</a>'
    );
    return;
  }
  const v = new URLSearchParams(window.location.search);
  let s = v.get("conv") ? Number(v.get("conv")) : null;
  c.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Context-Linked Communication</span>
        <h1 class="h1" style="margin-top:10px;">Messages &amp; Simulated Masked Calling</h1>
        <p class="muted">Context-linked messaging for listings, inspections, and spare-part requests without exposing personal phone numbers.</p>
      </div>
    </div>
    <div class="chat-shell">
      <div class="card">
        <h2 class="h3">Conversations</h2>
        <div id="conv-list" class="stack"><div class="spinner"></div></div>
      </div>
      <div id="conv-thread" class="card">
        <p class="muted">Select a conversation to view messages.</p>
      </div>
    </div>
  `;
  const $ = async () => {
    const f = document.getElementById("conv-list");
    try {
      const d = await q("/api/conversations");
      if (!d.conversations.length) {
        f.innerHTML = '<p class="small-text muted">No conversations yet. Start one from any vehicle listing.</p>';
        return;
      }
      s || (s = d.conversations[0].id), f.innerHTML = d.conversations.map((g) => {
        const h = g.participant_a_id === G.user.id ? g.participant_b_name : g.participant_a_name;
        return `
            <button type="button" class="card conv-btn" data-id="${g.id}" style="text-align:left;padding:10px;cursor:pointer;border-color:${g.id === s ? "var(--primary)" : "var(--border)"};">
              <div class="flex-between">
                <strong>${o(h)}</strong>
                ${Te(g.status)}
              </div>
              <div class="small-text muted">${o(g.context_type)} ${g.context_id ? `#${g.context_id}` : ""}</div>
              <div class="small-text muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${o(g.last_message || "")}</div>
            </button>`;
      }).join(""), f.querySelectorAll(".conv-btn").forEach((g) => {
        g.addEventListener("click", () => {
          s = Number(g.dataset.id), p(s);
        });
      }), await p(s);
    } catch (d) {
      f.innerHTML = `<div class="alert alert-danger">${o(d.message)}</div>`;
    }
  }, p = async (f) => {
    const d = document.getElementById("conv-thread");
    d.innerHTML = '<div class="spinner"></div>';
    try {
      const g = await q(`/api/conversations/${f}`), h = g.conversation, k = h.participant_a_id === G.user.id ? h.participant_b : h.participant_a, m = h.status === "blocked";
      d.innerHTML = `
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <h2 class="h2">${o(k ? k.full_name : "Participant")}</h2>
            <span class="small-text muted">Context: ${o(h.context_type)} ${h.context_id ? `#${h.context_id}` : ""}</span>
          </div>
          <div class="flex-row">
            <button type="button" id="btn-sim-call" class="btn btn-secondary btn-sm" ${m ? "disabled" : ""}>📞 Simulated Masked Call</button>
            <button type="button" id="btn-block-conv" class="btn btn-ghost btn-sm">${m ? "Unblock" : "Block"}</button>
            <button type="button" id="btn-report-conv" class="btn btn-ghost btn-sm">⚑ Report</button>
          </div>
        </div>

        <div class="chat-messages">
          ${g.messages.map((w) => `
              <div class="msg-bubble ${w.is_simulated_call_event ? "call-event" : w.sender_id === G.user.id ? "mine" : ""}">
                <div class="small-text muted"><strong>${o(w.sender_name)}</strong> • ${vt(w.created_at)}</div>
                <div>${o(w.body)}</div>
                ${w.attachment_url ? `<div class="small-text" style="margin-top:4px;"><a href="${o(w.attachment_url)}" target="_blank">📎 ${o(w.attachment_name || "Attachment")}</a></div>` : ""}
              </div>`).join("") || '<p class="small-text muted">No messages yet.</p>'}
        </div>

        ${m ? '<div class="alert alert-danger small-text" style="margin-top:10px;">This conversation is blocked. Messaging is disabled.</div>' : `
          <form id="msg-send-form" class="stack" style="margin-top:12px;">
            <div class="flex-row">
              <input id="msg-body" name="body" required placeholder="Type a message..." style="flex:1;padding:9px 10px;border:1px solid var(--border-strong);border-radius:6px;" />
              <input id="msg-file" type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" style="max-width:210px;" />
              <button type="submit" class="btn btn-primary btn-sm">Send</button>
            </div>
          </form>`}
      `;
      const _ = d.querySelector("#msg-send-form");
      _ && _.addEventListener("submit", async (w) => {
        w.preventDefault();
        const L = d.querySelector("#msg-body").value, H = d.querySelector("#msg-file");
        try {
          let Q = null;
          H.files && H.files[0] && (Q = (await En(H.files[0], "chat_attachment", "conversation", f)).file.id), await q(`/api/conversations/${f}/messages`, {
            method: "POST",
            body: { body: L, attachment_file_id: Q }
          }), p(f);
        } catch (Q) {
          T(Q.message, "error");
        }
      }), d.querySelector("#btn-sim-call").addEventListener("click", async () => {
        try {
          const L = (await q(`/api/conversations/${f}/simulate-call`, { method: "POST" })).simulated_call;
          Ve("Simulated Masked Call (Academic Demo)", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED CALL ONLY:</strong> ${o(L.disclaimer)}
            </div>
            <p><strong>Session Reference:</strong> <code>${o(L.session_ref)}</code></p>
            <p><strong>Simulated Masked Bridge:</strong> <code>${o(L.masked_bridge_number)}</code></p>
            <p><strong>Status:</strong> ${o(L.status)}</p>
          `), p(f);
        } catch (w) {
          T(w.message, "error");
        }
      }), d.querySelector("#btn-block-conv").addEventListener("click", async () => {
        try {
          await q(`/api/conversations/${f}/block?block=${!m}`, { method: "POST" }), T(m ? "Conversation unblocked." : "Conversation blocked.", "info"), $();
        } catch (w) {
          T(w.message, "error");
        }
      }), d.querySelector("#btn-report-conv").addEventListener("click", () => {
        Ve("Report Conversation", `
          <form id="rep-conv-form" class="form-grid">
            <div class="field full"><label>Reason</label><input name="reason" required placeholder="e.g. Spam or abusive message"/></div>
            <div class="field full"><label>Details</label><textarea name="details" required></textarea></div>
            <div class="field full"><button type="submit" class="btn btn-danger">Submit Report</button></div>
          </form>
        `, (w) => {
          w.querySelector("#rep-conv-form").addEventListener("submit", async (L) => {
            L.preventDefault();
            const H = new FormData(L.target);
            try {
              await q("/api/complaints", {
                method: "POST",
                body: { target_type: "conversation", target_id: f, reason: H.get("reason"), details: H.get("details") }
              }), Fe(), T("Report submitted for admin review.", "success");
            } catch (Q) {
              T(Q.message, "error");
            }
          });
        });
      });
    } catch (g) {
      d.innerHTML = `<div class="alert alert-danger">${o(g.message)}</div>`;
    }
  };
  await $();
}
async function Op(c) {
  const v = new URLSearchParams(window.location.search);
  let s = v.get("system_zone") || "", $ = [];
  if (G.user)
    try {
      $ = (await q("/api/garage/vehicles")).vehicles || [];
    } catch {
      $ = [];
    }
  c.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Motorcycle Compatibility &amp; OEM Fitment</span>
        <h1 class="h1" style="margin-top:10px;">Motorcycle Parts Finder</h1>
        <p class="muted">Auto-filter from My Garage, compare OEM vs Aftermarket vs Used prices, inspect 2-wheeler system zones, or check assistive image cues.</p>
      </div>
      <a href="/reverse-auction" data-link class="btn btn-primary">Can't find it? Post Reverse Auction Request</a>
    </div>

    <div class="grid grid-2 section-block" style="grid-template-columns:1.2fr 1fr;align-items:start;">
      <form id="parts-filter-form" class="card form-grid">
        <input type="hidden" id="p-cat" name="vehicle_category" value="bike" />
        <div class="field full">
          <label for="p-gv">Auto-Filter by My Garage Motorcycle</label>
          <select id="p-gv" name="garage_vehicle_id">
            <option value="">-- Optional: Select from My Garage --</option>
            ${$.filter((d) => d.vehicle.category === "bike").map(
    (d) => `<option value="${d.garage_vehicle.id}" ${String(d.garage_vehicle.id) === v.get("garage_vehicle_id") ? "selected" : ""}>
                  ${o(d.vehicle.year)} ${o(d.vehicle.make)} ${o(d.vehicle.model)}
                </option>`
  ).join("")}
          </select>
        </div>
        <div class="field"><label>Category</label><input value="Motorcycle (2-Wheeler)" disabled /></div>
        <div class="field"><label for="p-make">Make</label><input id="p-make" name="make" value="${o(v.get("make") || "")}" placeholder="e.g. KTM, Royal Enfield" /></div>
        <div class="field"><label for="p-model">Model</label><input id="p-model" name="model" value="${o(v.get("model") || "")}" placeholder="e.g. 390 Duke, Classic 350" /></div>
        <div class="field"><label for="p-year">Year</label><input id="p-year" name="year" type="number" value="${o(v.get("year") || "")}" placeholder="e.g. 2022" /></div>
        <div class="field"><label for="p-oem">OEM Part Number</label><input id="p-oem" name="oem_number" placeholder="e.g. 55810M75J00" /></div>
        <div class="field">
          <label for="p-cond">Condition</label>
          <select id="p-cond" name="condition">
            <option value="">All Conditions</option>
            <option value="new_oem">New OEM</option>
            <option value="new_aftermarket">New Aftermarket</option>
            <option value="refurbished">Refurbished</option>
            <option value="used">Used</option>
          </select>
        </div>
        <div class="field full"><label for="p-q">Part Name / Keyword</label><input id="p-q" name="q" placeholder="e.g. Brake Pad, Oil Filter, Chain Kit" /></div>
        <div class="field full flex-row">
          <button type="submit" class="btn btn-primary btn-sm">Search Compatible Parts</button>
          <button type="button" id="btn-parts-reset" class="btn btn-ghost btn-sm">Reset Filters</button>
          <button type="button" id="btn-img-identify" class="btn btn-secondary btn-sm">📷 Assistive Part-Image Helper</button>
        </div>
      </form>

      <div id="parts-diagram-host"></div>
    </div>

    <div id="parts-results" class="stack">
      <div class="state-box"><div class="spinner"></div><p>Searching spare parts...</p></div>
    </div>
  `;
  const p = () => {
    const d = document.getElementById("parts-diagram-host");
    d.innerHTML = yp("bike", s), d.querySelectorAll("[data-zone]").forEach((g) => {
      const h = () => {
        s = g.dataset.zone, p(), f();
      };
      g.addEventListener("click", h), g.addEventListener("keydown", (k) => {
        (k.key === "Enter" || k.key === " ") && (k.preventDefault(), h());
      });
    });
  }, f = async () => {
    const d = document.getElementById("parts-results"), g = new FormData(document.getElementById("parts-filter-form")), h = new URLSearchParams();
    for (const [k, m] of g.entries())
      String(m).trim() && h.set(k, String(m).trim());
    s && h.set("system_zone", s);
    try {
      const k = await q(`/api/parts?${h.toString()}`);
      if (!k.parts.length) {
        d.innerHTML = ot(
          "No matching parts found",
          "Try clearing filters or post a Reverse Auction request so parts sellers can quote you directly.",
          '<a href="/reverse-auction" data-link class="btn btn-primary btn-sm">Post Reverse Auction Request</a>'
        );
        return;
      }
      d.innerHTML = k.parts.map((m) => {
        const _ = m.fitment_status === "confirmed_fit" ? he("Confirmed fit", "accent", "✓") : he("Possible match — verify before purchase", "warn", "?");
        return `
          <article class="card">
            <div class="flex-between">
              <div>
                <h2 class="h2">${o(m.name)} <span class="small-text muted">(${o(m.brand)})</span></h2>
                <div class="flex-row">
                  ${_}
                  ${he(m.system_zone.replaceAll("_", " "), "info", "⚙")}
                  ${m.oem_number ? `<span class="mono-tag">OEM: ${o(m.oem_number)}</span>` : ""}
                  ${m.is_safety_critical ? he("Safety-Critical Component", "danger", "!") : ""}
                </div>
              </div>
              <div style="text-align:right;">
                ${m.min_price !== null ? `<div class="price-tag">${ee(m.min_price)}${m.max_price > m.min_price ? " – " + ee(m.max_price) : ""}</div>` : ""}
                <button type="button" class="btn btn-ghost btn-sm alert-part-btn" data-part-id="${m.id}">🔔 Availability Alert</button>
              </div>
            </div>

            <p class="small-text muted" style="margin-top:8px;">${o(m.fitment_reason)} ${o(m.description || "")}</p>
            ${m.safety_warning ? `<div class="alert alert-danger small-text" style="margin:8px 0;">${o(m.safety_warning)}</div>` : ""}

            ${m.listings.length ? `
              <div class="table-wrap" style="margin-top:10px;">
                <table>
                  <thead>
                    <tr>
                      <th>Seller &amp; Location</th>
                      <th>Condition</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Warranty &amp; Returns</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${m.listings.map(
          (w) => `
                      <tr>
                        <td><strong>${o(w.seller_name)}</strong><div class="small-text muted">${o(w.location)}</div></td>
                        <td>${he(w.condition.replaceAll("_", " "), w.condition === "new_oem" ? "success" : "info", "•")}</td>
                        <td class="tabular"><strong>${ee(w.price)}</strong></td>
                        <td>${w.stock_qty}</td>
                        <td class="small-text">${o(w.warranty_terms)}<div class="muted">${o(w.return_terms)}</div></td>
                        <td>
                          <button type="button" class="btn btn-primary btn-sm buy-part-btn" data-listing-id="${w.id}" data-part-name="${o(m.name)}" data-price="${w.price}">
                            Order (Simulated)
                          </button>
                        </td>
                      </tr>`
        ).join("")}
                  </tbody>
                </table>
              </div>` : '<p class="small-text muted">Out of stock across active sellers — set an Availability Alert or post a Reverse Auction request.</p>'}

            ${m.alternatives && m.alternatives.length ? `
              <div class="small-text muted" style="margin-top:8px;">
                <strong>Alternative / Related Parts in ${o(m.system_zone)}:</strong>
                ${m.alternatives.map((w) => `${o(w.name)} (${o(w.brand)})`).join(" • ")}
              </div>` : ""}
          </article>`;
      }).join(""), d.querySelectorAll(".alert-part-btn").forEach((m) => {
        m.addEventListener("click", async () => {
          var _;
          if (!G.user) {
            T("Sign in to enable availability alerts.", "error");
            return;
          }
          try {
            const w = (_ = document.getElementById("p-gv")) == null ? void 0 : _.value, L = w ? `?garage_vehicle_id=${encodeURIComponent(w)}` : "";
            await q(`/api/parts/${m.dataset.partId}/alerts${L}`, { method: "POST" }), T("Availability alert enabled!", "success");
          } catch (w) {
            T(w.message, "error");
          }
        });
      }), d.querySelectorAll(".buy-part-btn").forEach((m) => {
        m.addEventListener("click", () => {
          if (!G.user) {
            T("Please sign in to place a simulated parts order.", "error"), window.appNavigate("/account");
            return;
          }
          Ve("Confirm Simulated Part Order", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>Academic Prototype Notice:</strong> This creates a simulated demo order only. No real charge occurs.
            </div>
            <p>Item: <strong>${o(m.dataset.partName)}</strong> — Unit Price: <strong>${ee(m.dataset.price)}</strong></p>
            <form id="sim-part-order-form" class="form-grid">
              <div class="field"><label>Quantity</label><input name="quantity" type="number" min="1" max="10" value="1" required/></div>
              <div class="field"><label>Simulated Method</label><select name="payment_method"><option value="simulated_upi">Simulated UPI</option><option value="simulated_card">Simulated Card</option><option value="direct_agreed">Direct Offline Agreed</option></select></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Confirm Simulated Order</button></div>
            </form>
          `, (_) => {
            _.querySelector("#sim-part-order-form").addEventListener("submit", async (w) => {
              w.preventDefault();
              const L = new FormData(w.target);
              try {
                const H = await q("/api/parts/orders", {
                  method: "POST",
                  body: {
                    part_listing_id: Number(m.dataset.listingId),
                    quantity: Number(L.get("quantity")),
                    payment_method: L.get("payment_method"),
                    confirm_simulated_order: !0
                  }
                });
                Fe(), T(`Simulated Order #${H.order.id} created!`, "success"), f();
              } catch (H) {
                T(H.message, "error");
              }
            });
          });
        });
      });
    } catch (k) {
      d.innerHTML = `<div class="alert alert-danger">${o(k.message)}</div>`;
    }
  };
  document.getElementById("parts-filter-form").addEventListener("submit", (d) => {
    d.preventDefault(), f();
  }), document.getElementById("btn-parts-reset").addEventListener("click", () => {
    document.getElementById("parts-filter-form").reset(), s = "", p(), f();
  }), document.getElementById("p-cat").addEventListener("change", p), document.getElementById("p-gv").addEventListener("change", f), document.getElementById("btn-img-identify").addEventListener("click", () => {
    if (!G.user) {
      T("Sign in to use the assistive part-image helper.", "error");
      return;
    }
    Ve("Assistive Part-Image Identification Helper", `
      <div class="alert alert-warn small-text" style="margin-bottom:10px;">
        <strong>Limitation:</strong> Image-based recognition provides assistive category cues only. An image alone NEVER confirms vehicle fitment.
      </div>
      <form id="part-img-form" class="form-grid">
        <div class="field full"><label>Upload Part Photo (JPEG/PNG/WEBP)</label><input id="pi-file" type="file" accept="image/jpeg,image/png,image/webp" required/></div>
        <div class="field full"><label>Optional Hint (text/label on box)</label><input id="pi-hint" placeholder="e.g. brake pad, oil filter"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Analyze Image Cues</button></div>
      </form>
      <div id="pi-out" style="margin-top:12px;"></div>
    `, (d) => {
      d.querySelector("#part-img-form").addEventListener("submit", async (g) => {
        g.preventDefault();
        const h = new FormData();
        h.append("file", d.querySelector("#pi-file").files[0]), h.append("hint_text", d.querySelector("#pi-hint").value || "");
        try {
          const k = await q("/api/parts/identify-image", { method: "POST", body: h });
          d.querySelector("#pi-out").innerHTML = `
            <div class="alert alert-info small-text">
              <strong>${o(k.fitment_label)}</strong><br/>
              ${k.suggestions.map((m) => `• <strong>${o(m.suggested_category)}</strong>: ${o(m.label)} (${o(m.confidence_note)})`).join("<br/>")}
              <hr style="border:none;border-top:1px solid var(--border);margin:8px 0;"/>
              ${o(k.disclaimer)}
            </div>`;
        } catch (k) {
          T(k.message, "error");
        }
      });
    });
  }), p(), await f();
}
async function Bp(c) {
  c.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> External Motorcycle Evaluation</span>
        <h1 class="h1" style="margin-top:10px;">Evaluate a Bike</h1>
        <p class="muted">
          Found a motorcycle offline or on another portal? Enter its details to get an <strong>indicative estimate range</strong>
          (not a certified valuation), view comparable platform bikes, or book an independent PPI/PDI inspection.
        </p>
      </div>
    </div>

    <div class="grid grid-2 section-block">
      <form id="vehicle-want-form" class="card form-grid">
        <h2 class="h2 full">External Motorcycle Details</h2>
        <input type="hidden" id="vw-cat" name="category" value="bike" />
        <div class="field">
          <label>Category</label>
          <input value="Motorcycle (2-Wheeler)" disabled />
        </div>
        <div class="field">
          <label for="vw-year">Year</label>
          <input id="vw-year" name="year" type="number" min="1980" max="2027" value="2021" required />
        </div>
        <div class="field">
          <label for="vw-make">Make</label>
          <input id="vw-make" name="make" required placeholder="e.g. KTM, Royal Enfield, Yamaha" />
        </div>
        <div class="field">
          <label for="vw-model">Model</label>
          <input id="vw-model" name="model" required placeholder="e.g. 390 Duke, Classic 350, R15" />
        </div>
        <div class="field">
          <label for="vw-variant">Variant (optional)</label>
          <input id="vw-variant" name="variant" placeholder="e.g. Quickshifter+, Signals" />
        </div>
        <div class="field">
          <label for="vw-km">Odometer (km)</label>
          <input id="vw-km" name="odometer_km" type="number" min="0" value="12000" required />
        </div>
        <div class="field">
          <label for="vw-price">Seller Asking Price (₹)</label>
          <input id="vw-price" name="asking_price" type="number" min="1000" value="220000" required />
        </div>
        <div class="field">
          <label for="vw-loc">City / Location</label>
          <input id="vw-loc" name="location" required placeholder="e.g. Pune" />
        </div>
        <div class="field full">
          <label for="vw-photo">Optional Reference Photo (JPEG/PNG/WEBP)</label>
          <input id="vw-photo" type="file" accept="image/jpeg,image/png,image/webp" />
        </div>
        <div class="field full">
          <label for="vw-notes">Notes</label>
          <textarea id="vw-notes" name="notes" placeholder="Condition notes, known service history, or seller claims"></textarea>
        </div>
        <div class="field full">
          <label style="display:flex;align-items:center;gap:8px;font-weight:500;">
            <input type="checkbox" id="vw-consent" name="seller_contact_consent" style="width:auto;" />
            I have consent to provide seller appointment/contact note for PPI scheduling
          </label>
        </div>
        <div class="field full hidden" id="vw-contact-wrap">
          <label for="vw-contact">Seller Appointment / Contact Note (stored only with consent)</label>
          <input id="vw-contact" name="seller_contact_note" placeholder="Preferred call window or dealership branch" />
        </div>
        <div class="field full">
          <button type="submit" class="btn btn-primary">Generate Indicative Estimate</button>
        </div>
      </form>

      <div id="vw-result-panel" class="stack">
        <div class="card">
          <h2 class="h2">How Indicative Valuation Works</h2>
          <p class="small-text muted">
            The prototype compares your target vehicle against approved platform listings and a documented synthetic reference dataset,
            adjusting transparently for age and odometer mileage. Missing condition/document details are always flagged explicitly.
          </p>
        </div>
        <div id="vw-history-box" class="card">
          <h3 class="h3">Your Recent Evaluations</h3>
          <div id="vw-history-list" class="small-text muted">Sign in to view saved evaluations.</div>
        </div>
      </div>
    </div>
  `;
  const v = document.getElementById("vw-consent"), s = document.getElementById("vw-contact-wrap");
  v.addEventListener("change", () => {
    s.classList.toggle("hidden", !v.checked);
  }), await (async () => {
    if (G.user)
      try {
        const p = await q("/api/vehicle-want"), f = document.getElementById("vw-history-list");
        if (!p.requests.length) {
          f.textContent = "No evaluations submitted yet.";
          return;
        }
        f.innerHTML = p.requests.slice(0, 5).map(
          (d) => `
          <div style="border-top:1px solid var(--border);padding:8px 0;">
            <strong>${o(d.year)} ${o(d.make)} ${o(d.model)}</strong> — Asking ${ee(d.asking_price)}<br/>
            Indicative: ${ee(d.estimate_low)} – ${ee(d.estimate_high)} (${vt(d.estimate_date)})
            ${he(d.status, "info", "•")}
          </div>`
        ).join("");
      } catch {
      }
  })(), document.getElementById("vehicle-want-form").addEventListener("submit", async (p) => {
    if (p.preventDefault(), !G.user) {
      T("Please sign in first to evaluate and save your request.", "error"), window.appNavigate("/account");
      return;
    }
    const f = new FormData(p.target);
    let d = null;
    const g = document.getElementById("vw-photo");
    try {
      g.files && g.files[0] && (d = (await En(g.files[0], "private_doc", "vehicle_request")).file.id);
      const h = await q("/api/vehicle-want", {
        method: "POST",
        body: {
          category: f.get("category"),
          make: f.get("make"),
          model: f.get("model"),
          variant: f.get("variant") || null,
          year: Number(f.get("year")),
          odometer_km: Number(f.get("odometer_km")),
          asking_price: Number(f.get("asking_price")),
          location: f.get("location"),
          notes: f.get("notes") || null,
          seller_contact_consent: v.checked,
          seller_contact_note: f.get("seller_contact_note") || null,
          photo_file_id: d
        }
      }), k = h.valuation, m = h.request, _ = document.getElementById("vw-result-panel"), w = G.publicSettings.inspection_fee_bike;
      _.innerHTML = `
        <div class="card">
          <div class="flex-between">
            <h2 class="h2">Indicative Valuation Result</h2>
            ${he(`Confidence: ${k.confidence}`, k.confidence === "medium" ? "info" : "warn", "◐")}
          </div>
          <div class="price-tag" style="font-size:1.5rem;margin:6px 0;">
            ${ee(k.estimate_low)} – ${ee(k.estimate_high)}
          </div>
          <p class="small-text muted">Estimate Date: ${o(k.estimate_date)} • Asking Price: ${ee(m.asking_price)} (${Je(m.odometer_km)})</p>
          ${k.asking_assessment ? `<p class="alert alert-info">${o(k.asking_assessment)}</p>` : ""}
          <p class="small-text"><strong>Data Basis:</strong> ${o(k.data_basis)}</p>
          <p class="small-text"><strong>Missing / Unverified Factors:</strong></p>
          <ul class="small-text muted" style="padding-left:18px;">
            ${k.missing_info.map((L) => `<li>${o(L)}</li>`).join("")}
          </ul>
          <div class="alert alert-warn small-text">${o(k.limitations)}</div>
          <div class="flex-row" style="margin-top:12px;">
            <button type="button" id="vw-book-ppi-btn" class="btn btn-primary">🔍 Request PPI/PDI Inspection (${ee(w)})</button>
            <a href="/bikes?make=${encodeURIComponent(m.make)}" data-link class="btn btn-secondary">Browse Similar Bikes</a>
          </div>
        </div>
        ${h.similar_listings.length ? `
          <div class="card">
            <h3 class="h3">Similar Platform Motorcycles</h3>
            <div id="vw-similar-grid" class="other-grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr));padding-top:14px;">${h.similar_listings.map(Zl).join("")}</div>
          </div>` : ""}
      `, es(document.getElementById("vw-similar-grid")), Jl(document.getElementById("vw-similar-grid")), document.getElementById("vw-book-ppi-btn").addEventListener("click", async () => {
        try {
          const L = await q("/api/inspections/bookings", {
            method: "POST",
            body: {
              vehicle_request_id: m.id,
              package_type: "ppi_standard",
              preferred_date: new Date(Date.now() + 1728e5).toISOString().slice(0, 10),
              location: m.location,
              notes: `External vehicle evaluation #${m.id}: ${m.year} ${m.make} ${m.model}`,
              payment_method: "simulated_upi"
            }
          });
          T(`Simulated PPI Booking #${L.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${L.booking.id}`);
        } catch (L) {
          T(L.message, "error");
        }
      });
    } catch (h) {
      T(h.message, "error");
    }
  });
}
const id = [
  { href: "/", label: "Home" },
  { href: "/bikes", label: "Bikes" },
  { href: "/compare", label: "Compare" },
  { href: "/vehicle-want", label: "Evaluate" },
  { href: "/inspections", label: "Inspect" },
  { href: "/garage", label: "Garage" },
  { href: "/parts", label: "Parts" },
  { href: "/reverse-auction", label: "Auction" },
  { href: "/messages", label: "Messages" }
];
function qp(c, v, s) {
  return v === "/" || v === "" ? Tp(c) : v === "/bikes" || v === "/cars" ? Rp(c) : v === "/compare" ? $p(c) : /^\/listings\/\d+$/.test(v) ? Ap(c, v.split("/")[2]) : v === "/vehicle-want" ? Bp(c) : v === "/inspections" ? Ip(c) : v === "/garage" ? Pp(c) : v.startsWith("/garage/shared/") ? Np(c, v.replace("/garage/shared/", "")) : v === "/parts" ? Op(c) : v === "/reverse-auction" ? wp(c) : v === "/messages" ? Dp(c) : v === "/account" ? Ka(c, s) : v === "/dashboard/seller" ? Sp(c) : v === "/dashboard/parts-seller" ? Ep(c) : v === "/dashboard/inspector" ? xp(c) : v === "/dashboard/admin" ? Cp(c) : (c.innerHTML = `
    <div class="state-box">
      <h1 class="h2">Page Not Found</h1>
      <p class="muted">The requested route <code></code> does not exist.</p>
      <a href="/" data-link class="btn btn-primary btn-sm">Return Home</a>
    </div>`, c.querySelector("code").textContent = v, Promise.resolve());
}
function zp({ className: c = "brand-emblem" }) {
  return /* @__PURE__ */ E.createElement("svg", { className: c, viewBox: "0 0 48 44", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ E.createElement(
    "path",
    {
      d: "M24 3 41 11.5v11.5c0 9.6-7 15.8-17 18C14 38.8 7 32.6 7 23V11.5L24 3Z",
      stroke: "currentColor",
      strokeWidth: "2.5",
      strokeLinejoin: "round"
    }
  ), /* @__PURE__ */ E.createElement("path", { d: "M15 26.5 24 12l9 14.5h-4.6L24 19l-4.4 7.5H15Z", fill: "currentColor" }), /* @__PURE__ */ E.createElement("path", { d: "M18.5 30.5h11", stroke: "currentColor", strokeWidth: "2.6", strokeLinecap: "round" }));
}
function ld() {
  return /* @__PURE__ */ E.createElement("span", { className: "brand-lockup" }, /* @__PURE__ */ E.createElement(zp, null), /* @__PURE__ */ E.createElement("span", { className: "brand" }, "AUTO", /* @__PURE__ */ E.createElement("span", null, "MOTO")));
}
function Fp() {
  const [c, v] = Me.useState(!1), [s, $] = Me.useState(""), [p, f] = Me.useState([]), [d, g] = Me.useState(!1), h = Me.useRef(null), k = Me.useRef(null);
  return Me.useEffect(() => {
    const m = (w) => {
      h.current && !h.current.contains(w.target) && v(!1);
    }, _ = (w) => {
      var L;
      w.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes((L = document.activeElement) == null ? void 0 : L.tagName) ? (w.preventDefault(), v(!0), setTimeout(() => {
        var H;
        return (H = k.current) == null ? void 0 : H.focus();
      }, 20)) : w.key === "Escape" && v(!1);
    };
    return document.addEventListener("click", m), document.addEventListener("keydown", _), () => {
      document.removeEventListener("click", m), document.removeEventListener("keydown", _);
    };
  }, []), Me.useEffect(() => {
    if (!c) return;
    let m = !1;
    g(!0);
    const _ = s.trim() ? `?category=bike&q=${encodeURIComponent(s.trim())}&page_size=6` : "?category=bike&page_size=6";
    return q(`/api/listings${_}`).then((w) => {
      m || f(w.items || []);
    }).catch(() => {
      m || f([]);
    }).finally(() => {
      m || g(!1);
    }), () => {
      m = !0;
    };
  }, [c, s]), /* @__PURE__ */ E.createElement("div", { className: `nav-rech${c ? " open" : ""}`, ref: h, role: "search" }, /* @__PURE__ */ E.createElement(
    "button",
    {
      type: "button",
      className: "header-icon-btn",
      "aria-expanded": c,
      "aria-label": "Quick search motorcycles",
      title: "Search motorcycles (/)",
      onClick: () => {
        v((m) => !m), setTimeout(() => {
          var m;
          return (m = k.current) == null ? void 0 : m.focus();
        }, 20);
      }
    },
    /* @__PURE__ */ E.createElement("svg", { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true" }, /* @__PURE__ */ E.createElement("circle", { cx: "11", cy: "11", r: "7" }), /* @__PURE__ */ E.createElement("path", { d: "m20 20-3.5-3.5" }))
  ), c && /* @__PURE__ */ E.createElement("div", { className: "nr-panel", role: "region", "aria-label": "Quick search results" }, /* @__PURE__ */ E.createElement("label", { className: "nr-q" }, /* @__PURE__ */ E.createElement("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true" }, /* @__PURE__ */ E.createElement("circle", { cx: "11", cy: "11", r: "7" }), /* @__PURE__ */ E.createElement("path", { d: "m20 20-3.5-3.5" })), /* @__PURE__ */ E.createElement(
    "input",
    {
      ref: k,
      type: "search",
      value: s,
      onChange: (m) => $(m.target.value),
      placeholder: "Search KTM, Triumph, Classic 350, R15, Pune…",
      autoComplete: "off"
    }
  ), /* @__PURE__ */ E.createElement("kbd", { className: "nr-kbd" }, "ESC")), /* @__PURE__ */ E.createElement("div", { className: "nr-results" }, d ? /* @__PURE__ */ E.createElement("div", { className: "small-text muted", style: { padding: "12px 8px" } }, "Searching motorcycles…") : p.length === 0 ? /* @__PURE__ */ E.createElement("div", { className: "small-text muted", style: { padding: "12px 8px" } }, "No approved motorcycles match “", s, "”. Try ", /* @__PURE__ */ E.createElement("a", { href: "/vehicle-want", "data-link": !0, onClick: () => v(!1) }, "Evaluate Bike"), ".") : p.map((m) => {
    var L, H;
    const _ = m.vehicle, w = (H = (L = m.gallery) == null ? void 0 : L[0]) == null ? void 0 : H.url;
    return /* @__PURE__ */ E.createElement(
      "a",
      {
        key: m.id,
        href: `/listings/${m.id}`,
        "data-link": !0,
        className: "nr-res",
        onClick: () => v(!1)
      },
      w ? /* @__PURE__ */ E.createElement("img", { src: w, alt: `${_.year} ${_.make} ${_.model}` }) : /* @__PURE__ */ E.createElement("span", { className: "garage-round", style: { width: 48, height: 32, borderRadius: 4, fontSize: 10 } }, "BIKE"),
      /* @__PURE__ */ E.createElement("div", { className: "nr-res-txt" }, /* @__PURE__ */ E.createElement("strong", null, _.year, " ", _.make, " ", _.model, " ", _.variant || ""), /* @__PURE__ */ E.createElement("small", null, ee(m.asking_price), " · ", _.city, " · ", _.engine_spec || _.fuel_type))
    );
  })), /* @__PURE__ */ E.createElement("div", { className: "nr-foot" }, /* @__PURE__ */ E.createElement("span", null, p.length, " motorcycle", p.length === 1 ? "" : "s"), /* @__PURE__ */ E.createElement("div", { className: "flex-row" }, /* @__PURE__ */ E.createElement("a", { href: "/bikes", "data-link": !0, onClick: () => v(!1) }, "All Bikes"), /* @__PURE__ */ E.createElement("a", { href: "/compare", "data-link": !0, onClick: () => v(!1) }, "Compare Bikes"), /* @__PURE__ */ E.createElement("a", { href: "/parts", "data-link": !0, onClick: () => v(!1) }, "Parts Finder")))));
}
function jp() {
  const c = [];
  return Ae("individual_seller", "dealer", "admin") && c.push(["/dashboard/seller", "Seller Workspace"]), Ae("parts_seller", "admin") && c.push(["/dashboard/parts-seller", "Parts Seller Workspace"]), Ae("inspector", "garage_partner", "admin") && c.push(["/dashboard/inspector", "Inspector / Partner"]), Ae("admin") && c.push(["/dashboard/admin", "Admin Dashboard"]), c.length ? /* @__PURE__ */ E.createElement("div", { className: "role-bar" }, /* @__PURE__ */ E.createElement("div", { className: "role-bar-inner" }, /* @__PURE__ */ E.createElement("strong", null, "Workspaces"), c.map(([v, s]) => /* @__PURE__ */ E.createElement("a", { href: v, "data-link": !0, className: "btn btn-ghost btn-sm", key: v }, s)))) : null;
}
function Hp() {
  const c = Me.useRef(null), [v, s] = Me.useState(
    () => window.location.pathname + window.location.search
  ), [$, p] = Me.useState(!1), [f, d] = Me.useState(!1), [g, h] = Me.useState(!1), [k, m] = Me.useState(() => gt()), [, _] = Me.useState(0), w = v.split("?")[0], L = w === "/" || w === "", H = G.publicSettings.platform_title || "AutoSphere Moto", Q = Me.useCallback(() => {
    _((B) => B + 1);
  }, []);
  Me.useEffect(() => {
    document.documentElement.dataset.theme = "obsidian", document.body.classList.add("theme-obsidian"), document.body.classList.remove("theme-workspace", "theme-showroom");
  }, []), Me.useEffect(() => {
    const B = (se) => {
      var oe;
      m(((oe = se.detail) == null ? void 0 : oe.ids) || gt());
    };
    return window.addEventListener("autosphere:compare-change", B), window.addEventListener("storage", B), () => {
      window.removeEventListener("autosphere:compare-change", B), window.removeEventListener("storage", B);
    };
  }, []);
  const te = Me.useCallback((B) => {
    window.history.pushState({}, "", B), s(window.location.pathname + window.location.search), p(!1), d(!1), window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  Me.useEffect(() => {
    window.appNavigate = te;
    const B = () => s(window.location.pathname + window.location.search), se = (C) => {
      const z = C.target;
      if (!z.closest(".site-header") && !z.closest("#mega-menu") && d(!1), C.defaultPrevented || C.button !== 0 || C.metaKey || C.ctrlKey || C.shiftKey || C.altKey) return;
      const de = C.target.closest("a[data-link]");
      !de || de.target === "_blank" || (C.preventDefault(), te(de.getAttribute("href")));
    }, oe = (C) => {
      C.key === "Escape" && (Fe(), d(!1), p(!1));
    };
    return window.addEventListener("popstate", B), document.addEventListener("click", se), document.addEventListener("keydown", oe), dn().then(() => h(!0)), () => {
      window.removeEventListener("popstate", B), document.removeEventListener("click", se), document.removeEventListener("keydown", oe), delete window.appNavigate;
    };
  }, [te]), Me.useEffect(() => {
    if (!g || !c.current) return;
    const B = c.current;
    B.innerHTML = '<div class="state-box" style="margin:32px auto;max-width:520px;"><div class="spinner" aria-hidden="true"></div><p>Loading platform workspace...</p></div>';
    let se = !0;
    return Promise.resolve().then(() => qp(B, w, Q)).catch((oe) => {
      if (!se) return;
      const C = document.createElement("div");
      C.className = "alert alert-danger", C.textContent = oe.message || "Unable to load this page.", B.replaceChildren(C);
    }), () => {
      se = !1;
    };
  }, [v, w, g, Q]);
  const De = G.user ? G.user.full_name.split(" ")[0] : "Sign in", Oe = Ae("individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin");
  return /* @__PURE__ */ E.createElement(E.Fragment, null, /* @__PURE__ */ E.createElement("a", { href: "#main-content", className: "skip-link" }, "Skip to main content"), /* @__PURE__ */ E.createElement("header", { className: `site-header${f ? " mega-open" : ""}` }, /* @__PURE__ */ E.createElement("div", { className: "site-header-bar" }, /* @__PURE__ */ E.createElement("div", { className: "header-left" }, /* @__PURE__ */ E.createElement("a", { href: "/", "data-link": !0, "aria-label": "AutoSphere Moto Home", onClick: () => d(!1) }, /* @__PURE__ */ E.createElement(ld, null)), /* @__PURE__ */ E.createElement("span", { className: "header-moto-tag" }, "Motorcycles")), /* @__PURE__ */ E.createElement("nav", { className: "primary-nav", "aria-label": "Primary navigation" }, id.map(({ href: B, label: se }) => {
    const oe = B === "/" ? L : B === "/bikes" ? w === "/bikes" || w === "/cars" : w.startsWith(B);
    return /* @__PURE__ */ E.createElement("a", { href: B, "data-link": !0, className: `nav-link${oe ? " active" : ""}`, key: B }, /* @__PURE__ */ E.createElement("span", null, se), B === "/compare" && k.length > 0 && /* @__PURE__ */ E.createElement("span", { className: "nav-compare-pill" }, k.length));
  }), /* @__PURE__ */ E.createElement(
    "button",
    {
      type: "button",
      className: "mega-trigger",
      "aria-expanded": f,
      "aria-controls": "mega-menu",
      onClick: () => d((B) => !B)
    },
    /* @__PURE__ */ E.createElement("span", null, "More"),
    /* @__PURE__ */ E.createElement("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, /* @__PURE__ */ E.createElement("path", { d: "m6 9 6 6 6-6" }))
  )), /* @__PURE__ */ E.createElement("div", { className: "header-right" }, /* @__PURE__ */ E.createElement("div", { className: "header-icon-group" }, /* @__PURE__ */ E.createElement(Fp, null), /* @__PURE__ */ E.createElement("span", { className: "header-vsep", "aria-hidden": "true" }), /* @__PURE__ */ E.createElement(
    "a",
    {
      href: "/account",
      "data-link": !0,
      className: "header-icon-btn",
      "aria-label": G.user ? `Account: ${G.user.full_name}` : "Sign in or Register",
      title: G.user ? G.user.full_name : "Sign in"
    },
    /* @__PURE__ */ E.createElement("svg", { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, /* @__PURE__ */ E.createElement("path", { d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" }), /* @__PURE__ */ E.createElement("circle", { cx: "12", cy: "7", r: "4" })),
    /* @__PURE__ */ E.createElement("span", { className: "header-user-tag" }, De),
    G.unreadNotifications > 0 && /* @__PURE__ */ E.createElement("span", { className: "header-notif-badge" }, G.unreadNotifications)
  )), /* @__PURE__ */ E.createElement(
    "button",
    {
      type: "button",
      className: "mobile-nav-toggle",
      "aria-expanded": $,
      "aria-controls": "mobile-nav",
      onClick: () => p((B) => !B)
    },
    /* @__PURE__ */ E.createElement("span", null, $ ? "Close" : "Menu"),
    /* @__PURE__ */ E.createElement("svg", { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true" }, $ ? /* @__PURE__ */ E.createElement("path", { d: "M18 6 6 18M6 6l12 12" }) : /* @__PURE__ */ E.createElement(E.Fragment, null, /* @__PURE__ */ E.createElement("path", { d: "M4 7h16" }), /* @__PURE__ */ E.createElement("path", { d: "M4 12h16" }), /* @__PURE__ */ E.createElement("path", { d: "M4 17h16" })))
  ))), /* @__PURE__ */ E.createElement(jp, null)), f && /* @__PURE__ */ E.createElement("div", { className: "mega-menu", id: "mega-menu" }, /* @__PURE__ */ E.createElement("div", { className: "mega-inner" }, /* @__PURE__ */ E.createElement("div", { className: "mega-col" }, /* @__PURE__ */ E.createElement("span", { className: "mega-label" }, "Motorcycles"), /* @__PURE__ */ E.createElement("a", { href: "/", "data-link": !0, className: L ? "active" : "" }, "Showroom Hero"), /* @__PURE__ */ E.createElement("a", { href: "/bikes", "data-link": !0, className: w === "/bikes" ? "active" : "" }, "All Motorcycles"), /* @__PURE__ */ E.createElement("a", { href: "/compare", "data-link": !0, className: w === "/compare" ? "active" : "" }, "Compare Motorcycles"), /* @__PURE__ */ E.createElement("a", { href: "/vehicle-want", "data-link": !0, className: w === "/vehicle-want" ? "active" : "" }, "Evaluate External Bike")), /* @__PURE__ */ E.createElement("div", { className: "mega-col" }, /* @__PURE__ */ E.createElement("span", { className: "mega-label" }, "Inspect & Own"), /* @__PURE__ */ E.createElement("a", { href: "/inspections", "data-link": !0, className: w === "/inspections" ? "active" : "" }, "PPI / PDI Inspections"), /* @__PURE__ */ E.createElement("a", { href: "/garage", "data-link": !0, className: w === "/garage" ? "active" : "" }, "My Bike Garage"), /* @__PURE__ */ E.createElement("a", { href: "/parts", "data-link": !0, className: w === "/parts" ? "active" : "" }, "Motorcycle Parts Finder"), /* @__PURE__ */ E.createElement("a", { href: "/reverse-auction", "data-link": !0, className: w === "/reverse-auction" ? "active" : "" }, "Reverse Auction Quotes")), /* @__PURE__ */ E.createElement("div", { className: "mega-col" }, /* @__PURE__ */ E.createElement("span", { className: "mega-label" }, "Account & Trust"), /* @__PURE__ */ E.createElement("a", { href: "/messages", "data-link": !0, className: w === "/messages" ? "active" : "" }, "Messages & Masked Call"), /* @__PURE__ */ E.createElement("a", { href: "/account", "data-link": !0, className: w === "/account" ? "active" : "" }, "Account & Verification"), Ae("individual_seller", "dealer", "admin") && /* @__PURE__ */ E.createElement("a", { href: "/dashboard/seller", "data-link": !0 }, "Seller Workspace"), Ae("parts_seller", "admin") && /* @__PURE__ */ E.createElement("a", { href: "/dashboard/parts-seller", "data-link": !0 }, "Parts Seller Workspace"), Ae("inspector", "garage_partner", "admin") && /* @__PURE__ */ E.createElement("a", { href: "/dashboard/inspector", "data-link": !0 }, "Inspector / Partner"), Ae("admin") && /* @__PURE__ */ E.createElement("a", { href: "/dashboard/admin", "data-link": !0 }, "Admin Dashboard")), /* @__PURE__ */ E.createElement("a", { href: "/compare", "data-link": !0, className: "mega-feature" }, /* @__PURE__ */ E.createElement("div", null, /* @__PURE__ */ E.createElement("small", null, "Motorcycle Lifecycle · ₹0 Local Mode"), /* @__PURE__ */ E.createElement("strong", null, "Discover → Compare → Inspect → Own → Maintain → Resell"), /* @__PURE__ */ E.createElement("p", null, "Compare motorcycles side-by-side across price, engine cc, odometer, 12-section PPI checklists, and verified seller trust badges.")), /* @__PURE__ */ E.createElement("span", { className: "btn btn-primary btn-sm", style: { alignSelf: "flex-start" } }, "Compare Motorcycles →")))), $ && /* @__PURE__ */ E.createElement("nav", { id: "mobile-nav", className: "mobile-nav", "aria-label": "Mobile navigation" }, id.map(({ href: B, label: se }) => /* @__PURE__ */ E.createElement("a", { href: B, "data-link": !0, key: B }, se, B === "/compare" && k.length > 0 ? ` (${k.length})` : "")), /* @__PURE__ */ E.createElement("a", { href: "/account", "data-link": !0 }, "Account (", De, ")")), /* @__PURE__ */ E.createElement(
    "main",
    {
      id: "main-content",
      key: v,
      ref: c,
      className: `${L ? "is-home " : ""}container main-shell${Oe ? " has-role-bar" : ""}`,
      tabIndex: "-1"
    },
    !g && /* @__PURE__ */ E.createElement("div", { className: "state-box", style: { margin: "40px auto", maxWidth: 520 } }, /* @__PURE__ */ E.createElement("div", { className: "spinner", "aria-hidden": "true" }), /* @__PURE__ */ E.createElement("p", null, "Loading platform workspace..."))
  ), /* @__PURE__ */ E.createElement("footer", { className: "alpine-footer" }, /* @__PURE__ */ E.createElement("div", { className: "footer-horizon", "aria-hidden": "true" }, /* @__PURE__ */ E.createElement("svg", { viewBox: "0 0 1440 320", preserveAspectRatio: "none" }, /* @__PURE__ */ E.createElement("defs", null, /* @__PURE__ */ E.createElement("radialGradient", { id: "footer-glow", cx: "50%", cy: "100%", r: "75%" }, /* @__PURE__ */ E.createElement("stop", { offset: "0%", stopColor: "rgba(255, 90, 0, 0.14)" }), /* @__PURE__ */ E.createElement("stop", { offset: "60%", stopColor: "rgba(255, 90, 0, 0.04)" }), /* @__PURE__ */ E.createElement("stop", { offset: "100%", stopColor: "transparent" }))), /* @__PURE__ */ E.createElement("rect", { width: "1440", height: "320", fill: "url(#footer-glow)" }))), /* @__PURE__ */ E.createElement("div", { className: "footer-80k" }, /* @__PURE__ */ E.createElement("div", { className: "f-brand" }, /* @__PURE__ */ E.createElement("a", { href: "/", "data-link": !0, "aria-label": "AutoSphere Moto Home" }, /* @__PURE__ */ E.createElement(ld, null)), /* @__PURE__ */ E.createElement("p", null, "Unified motorcycle marketplace, side-by-side comparison & ownership lifecycle platform. Discover → Compare → Inspect → Own → Maintain → Resell.")), /* @__PURE__ */ E.createElement("div", { className: "f-cols" }, /* @__PURE__ */ E.createElement("nav", { className: "f-col", "aria-label": "Motorcycles" }, /* @__PURE__ */ E.createElement("span", { className: "f-title" }, "Motorcycles"), /* @__PURE__ */ E.createElement("ul", null, /* @__PURE__ */ E.createElement("li", null, /* @__PURE__ */ E.createElement("a", { href: "/", "data-link": !0 }, "Showroom Hero")), /* @__PURE__ */ E.createElement("li", null, /* @__PURE__ */ E.createElement("a", { href: "/bikes", "data-link": !0 }, "All Motorcycles")), /* @__PURE__ */ E.createElement("li", null, /* @__PURE__ */ E.createElement("a", { href: "/compare", "data-link": !0 }, "Compare Motorcycles")), /* @__PURE__ */ E.createElement("li", null, /* @__PURE__ */ E.createElement("a", { href: "/vehicle-want", "data-link": !0 }, "Evaluate External Bike")))), /* @__PURE__ */ E.createElement("nav", { className: "f-col", "aria-label": "Lifecycle Tools" }, /* @__PURE__ */ E.createElement("span", { className: "f-title" }, "Lifecycle & Parts"), /* @__PURE__ */ E.createElement("ul", null, /* @__PURE__ */ E.createElement("li", null, /* @__PURE__ */ E.createElement("a", { href: "/inspections", "data-link": !0 }, "PPI / PDI Reports")), /* @__PURE__ */ E.createElement("li", null, /* @__PURE__ */ E.createElement("a", { href: "/garage", "data-link": !0 }, "My Bike Garage")), /* @__PURE__ */ E.createElement("li", null, /* @__PURE__ */ E.createElement("a", { href: "/parts", "data-link": !0 }, "Motorcycle Parts Finder")), /* @__PURE__ */ E.createElement("li", null, /* @__PURE__ */ E.createElement("a", { href: "/reverse-auction", "data-link": !0 }, "Reverse Auction")))), /* @__PURE__ */ E.createElement("nav", { className: "f-col", "aria-label": "Platform" }, /* @__PURE__ */ E.createElement("span", { className: "f-title" }, "Account & Trust"), /* @__PURE__ */ E.createElement("ul", null, /* @__PURE__ */ E.createElement("li", null, /* @__PURE__ */ E.createElement("a", { href: "/messages", "data-link": !0 }, "Messages & Masked Call")), /* @__PURE__ */ E.createElement("li", null, /* @__PURE__ */ E.createElement("a", { href: "/account", "data-link": !0 }, "Account & Demo Sign-In")), /* @__PURE__ */ E.createElement("li", null, /* @__PURE__ */ E.createElement("a", { href: "/docs", target: "_blank", rel: "noreferrer" }, "OpenAPI Docs"))))), /* @__PURE__ */ E.createElement("div", { className: "f-bottom" }, /* @__PURE__ */ E.createElement("span", null, H, " · ₹0 Academic Prototype — Simulated payments, masked calls & demo motorcycle inventory only."), /* @__PURE__ */ E.createElement("span", { className: "f-legal" }, /* @__PURE__ */ E.createElement("span", null, "Indicative valuations are not certified appraisals"), /* @__PURE__ */ E.createElement("span", null, "Untested PPI items never imply passed"))))), /* @__PURE__ */ E.createElement("div", { id: "toast-region", className: "toast-region", "aria-live": "polite", "aria-atomic": "true" }), /* @__PURE__ */ E.createElement(
    "div",
    {
      id: "modal-root",
      className: "modal-backdrop hidden",
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "modal-title",
      onClick: (B) => {
        B.target === B.currentTarget && Fe();
      }
    },
    /* @__PURE__ */ E.createElement("div", { className: "modal-panel" }, /* @__PURE__ */ E.createElement("div", { className: "modal-header" }, /* @__PURE__ */ E.createElement("h2", { id: "modal-title", className: "h3" }, "Dialog"), /* @__PURE__ */ E.createElement("button", { id: "modal-close-btn", type: "button", className: "btn btn-ghost btn-sm", "aria-label": "Close dialog", onClick: Fe }, "Close")), /* @__PURE__ */ E.createElement("div", { id: "modal-body", className: "modal-body" }))
  ));
}
fp.createRoot(document.getElementById("root")).render(/* @__PURE__ */ E.createElement(Hp, null));
