Object.defineProperty(exports, "__esModule", {
  value: true
});
const n = (e, t) => `${e.id}-${t}`;
exports.default = new class {
  constructor() {
    this.nextId = 0;
    this.storage = {};
    this.owners = {};
    this.electronIds = new WeakMap();
  }
  add(e, t, r) {
    const o = this.saveToStorage(r);
    const i = n(e, t);
    let a = this.owners[i];
    if (!a) {
      a = this.owners[i] = new Map();
      this.registerDeleteListener(e, t);
    }
    if (!a.has(o)) {
      a.set(o, 0);
      this.storage[o].count++;
    }
    a.set(o, a.get(o) + 1);
    return o;
  }
  get(e) {
    const t = this.storage[e];
    if (t != null) {
      return t.object;
    }
  }
  remove(e, t, r) {
    const o = n(e, t);
    const i = this.owners[o];
    if (i && i.has(r)) {
      const e = i.get(r) - 1;
      if (e <= 0) {
        i.delete(r);
        this.dereference(r);
      } else {
        i.set(r, e);
      }
    }
  }
  clear(e, t) {
    const r = n(e, t);
    const o = this.owners[r];
    if (o) {
      for (const e of o.keys()) {
        this.dereference(e);
      }
      delete this.owners[r];
    }
  }
  saveToStorage(e) {
    let t = this.electronIds.get(e);
    if (!t) {
      t = ++this.nextId;
      this.storage[t] = {
        count: 0,
        object: e
      };
      this.electronIds.set(e, t);
    }
    return t;
  }
  dereference(e) {
    const t = this.storage[e];
    if (t != null) {
      t.count -= 1;
      if (t.count === 0) {
        this.electronIds.delete(t.object);
        delete this.storage[e];
      }
    }
  }
  registerDeleteListener(e, t) {
    const n = t.split("-")[0];
    const r = (o, i) => {
      if (i && i.toString() === n) {
        e.removeListener("render-view-deleted", r);
        this.clear(e, t);
      }
    };
    e.on("render-view-deleted", r);
  }
}();