// WeakRef / FinalizationRegistry shim for Chrome < 84
// Holds strong references — objects won't be garbage-collected, but the API works.
if (typeof WeakRef === 'undefined') {
  globalThis.WeakRef = function WeakRef(target) {
    this._t = target
  }
  globalThis.WeakRef.prototype.deref = function () {
    return this._t
  }
}

if (typeof FinalizationRegistry === 'undefined') {
  globalThis.FinalizationRegistry = function FinalizationRegistry() {}
  globalThis.FinalizationRegistry.prototype.register = function () {}
  globalThis.FinalizationRegistry.prototype.unregister = function () {}
}
