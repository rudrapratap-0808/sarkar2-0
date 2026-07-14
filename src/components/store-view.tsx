import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Heart, Minus, Plus, Search, ShoppingCart, Trash2, X } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import type { StoreDefinition, StoreProduct } from "@/lib/stores";

type CartItem = { id: string; qty: number };

function storageKey(slug: string, kind: "cart" | "wishlist" | "orders") {
  return `sarkar-store:${slug}:${kind}`;
}

function useLocalState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setValue(JSON.parse(raw) as T);
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);
  return [value, setValue] as const;
}

export function StoreView({ store }: { store: StoreDefinition }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [brand, setBrand] = useState<string>("All");
  const [maxPrice, setMaxPrice] = useState<number>(() =>
    Math.max(...store.products.map((p) => p.price)),
  );
  const [cart, setCart] = useLocalState<CartItem[]>(storageKey(store.slug, "cart"), []);
  const [wishlist, setWishlist] = useLocalState<string[]>(storageKey(store.slug, "wishlist"), []);
  const [orders, setOrders] = useLocalState<{ id: string; at: string; items: CartItem[]; total: number }[]>(
    storageKey(store.slug, "orders"),
    [],
  );
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);

  const priceCap = useMemo(
    () => Math.max(...store.products.map((p) => p.price)),
    [store.products],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return store.products.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (brand !== "All" && p.brand !== brand) return false;
      if (p.price > maxPrice) return false;
      if (q) {
        const hay = `${p.name} ${p.category} ${p.brand} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [store.products, query, category, brand, maxPrice]);

  const productById = useMemo(
    () => Object.fromEntries(store.products.map((p) => [p.id, p])) as Record<string, StoreProduct>,
    [store.products],
  );

  const cartTotal = cart.reduce((sum, i) => sum + (productById[i.id]?.price ?? 0) * i.qty, 0);
  const cartCount = cart.reduce((n, i) => n + i.qty, 0);

  function addToCart(id: string) {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (existing) return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { id, qty: 1 }];
    });
  }
  function updateQty(id: string, delta: number) {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    );
  }
  function removeFromCart(id: string) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }
  function toggleWish(id: string) {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }
  function checkout() {
    if (cart.length === 0) return;
    const order = {
      id: `${store.slug}-${Date.now()}`,
      at: new Date().toISOString(),
      items: cart,
      total: cartTotal,
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setShowCart(false);
    alert(`Order placed! Total ₹${order.total.toLocaleString("en-IN")}`);
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-white/40">Sarkar2.0 · {store.name}</p>
            <h1 className="mt-2 font-display text-5xl italic md:text-7xl">
              {store.slug === "electrical" ? "Electrical" : "Electronics"}
            </h1>
            <p className="mt-3 max-w-xl text-sm text-white/60">{store.tagline}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowWishlist(true)}
              className="liquid-glass flex items-center gap-2 rounded-full px-4 py-2 text-xs text-white"
            >
              <Heart className="h-3.5 w-3.5" /> Wishlist ({wishlist.length})
            </button>
            <button
              onClick={() => setShowCart(true)}
              className="liquid-glass flex items-center gap-2 rounded-full px-4 py-2 text-xs text-white"
            >
              <ShoppingCart className="h-3.5 w-3.5" /> Cart ({cartCount})
            </button>
          </div>
        </div>

        {/* Search + Filters */}
        <div className="liquid-glass mt-8 flex flex-wrap items-center gap-3 rounded-2xl p-3">
          <div className="flex flex-1 items-center gap-2 rounded-full bg-white/5 px-4 py-2">
            <Search className="h-4 w-4 text-white/50" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${store.name.toLowerCase()}…`}
              className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-full bg-white/5 px-4 py-2 text-xs text-white/80 focus:outline-none"
          >
            <option value="All">All categories</option>
            {store.categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="rounded-full bg-white/5 px-4 py-2 text-xs text-white/80 focus:outline-none"
          >
            <option value="All">All brands</option>
            {store.brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          <label className="flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs text-white/70">
            Max ₹{maxPrice.toLocaleString("en-IN")}
            <input
              type="range"
              min={0}
              max={priceCap}
              step={100}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="ml-2 accent-[#E53935]"
            />
          </label>
        </div>

        {/* Category chips */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            onClick={() => setCategory("All")}
            className={`rounded-full border px-3 py-1 text-xs ${
              category === "All"
                ? "border-white/70 bg-white/10 text-white"
                : "border-white/10 text-white/60 hover:text-white"
            }`}
          >
            All
          </button>
          {store.categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-3 py-1 text-xs ${
                category === c
                  ? "border-white/70 bg-white/10 text-white"
                  : "border-white/10 text-white/60 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Products */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => {
            const wished = wishlist.includes(p.id);
            return (
              <div key={p.id} className="liquid-glass flex flex-col rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-white/40">
                      {p.category} · {p.brand}
                    </div>
                    <h3 className="mt-1 text-sm font-medium text-white">{p.name}</h3>
                  </div>
                  <button
                    onClick={() => toggleWish(p.id)}
                    aria-label="Toggle wishlist"
                    className="rounded-full p-1.5 text-white/60 hover:text-white"
                  >
                    <Heart className={`h-4 w-4 ${wished ? "fill-[#E53935] text-[#E53935]" : ""}`} />
                  </button>
                </div>
                <p className="mt-3 text-xs text-white/50">{p.description}</p>
                <div className="mt-auto flex items-center justify-between pt-5">
                  <div className="font-display text-2xl italic text-white">
                    ₹{p.price.toLocaleString("en-IN")}
                  </div>
                  <button
                    onClick={() => addToCart(p.id)}
                    className="rounded-full bg-[#E53935] px-4 py-2 text-xs font-semibold text-white"
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="liquid-glass col-span-full rounded-2xl p-10 text-center text-sm text-white/50">
              No products match your filters.
            </div>
          )}
        </div>

        {/* Orders */}
        {orders.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-3xl italic">Your {store.name.toLowerCase()} orders</h2>
            <div className="mt-4 space-y-3">
              {orders.map((o) => (
                <div key={o.id} className="liquid-glass rounded-2xl p-4 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-white/70">
                      #{o.id.slice(-6)} · {new Date(o.at).toLocaleString()}
                    </div>
                    <div className="font-medium text-white">₹{o.total.toLocaleString("en-IN")}</div>
                  </div>
                  <div className="mt-2 text-xs text-white/50">
                    {o.items
                      .map((i) => `${productById[i.id]?.name ?? i.id} × ${i.qty}`)
                      .join(", ")}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-14">
          <Link to="/store" className="text-sm text-white/60 hover:text-white">
            ← Back to store
          </Link>
        </div>
      </main>

      {/* Cart drawer */}
      {showCart && (
        <Drawer title={`${store.name} cart`} onClose={() => setShowCart(false)}>
          {cart.length === 0 ? (
            <p className="text-sm text-white/50">Your cart is empty.</p>
          ) : (
            <>
              <ul className="space-y-3">
                {cart.map((i) => {
                  const p = productById[i.id];
                  if (!p) return null;
                  return (
                    <li key={i.id} className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
                      <div className="flex-1">
                        <div className="text-sm text-white">{p.name}</div>
                        <div className="text-xs text-white/50">
                          ₹{p.price.toLocaleString("en-IN")} · {p.brand}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button onClick={() => updateQty(i.id, -1)} className="rounded-full bg-white/10 p-1 text-white"><Minus className="h-3 w-3" /></button>
                        <span className="w-6 text-center text-sm">{i.qty}</span>
                        <button onClick={() => updateQty(i.id, 1)} className="rounded-full bg-white/10 p-1 text-white"><Plus className="h-3 w-3" /></button>
                      </div>
                      <button onClick={() => removeFromCart(i.id)} className="text-white/50 hover:text-white"><Trash2 className="h-4 w-4" /></button>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                <div className="text-sm text-white/70">Total</div>
                <div className="font-display text-2xl italic text-white">₹{cartTotal.toLocaleString("en-IN")}</div>
              </div>
              <button
                onClick={checkout}
                className="mt-4 w-full rounded-full bg-[#E53935] px-6 py-3 text-sm font-semibold text-white"
              >
                Checkout
              </button>
            </>
          )}
        </Drawer>
      )}

      {/* Wishlist drawer */}
      {showWishlist && (
        <Drawer title={`${store.name} wishlist`} onClose={() => setShowWishlist(false)}>
          {wishlist.length === 0 ? (
            <p className="text-sm text-white/50">Nothing saved yet.</p>
          ) : (
            <ul className="space-y-3">
              {wishlist.map((id) => {
                const p = productById[id];
                if (!p) return null;
                return (
                  <li key={id} className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
                    <div className="flex-1">
                      <div className="text-sm text-white">{p.name}</div>
                      <div className="text-xs text-white/50">₹{p.price.toLocaleString("en-IN")}</div>
                    </div>
                    <button
                      onClick={() => addToCart(id)}
                      className="rounded-full bg-white/10 px-3 py-1 text-xs text-white"
                    >
                      Add to cart
                    </button>
                    <button onClick={() => toggleWish(id)} className="text-white/50 hover:text-white">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </Drawer>
      )}

      <SiteFooter />
    </div>
  );
}

function Drawer({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div
        className="liquid-glass h-full w-full max-w-md overflow-y-auto rounded-l-3xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-2xl italic text-white">{title}</h3>
          <button onClick={onClose} className="rounded-full p-1 text-white/70 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
