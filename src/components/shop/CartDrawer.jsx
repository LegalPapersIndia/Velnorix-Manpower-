import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  Leaf,
  Info,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { getAsset } from "../../utils/getAsset";
import { getWhatsAppLink } from "../../data/siteConfig";

const rupee = (n) => `₹${n.toLocaleString("en-IN")}`;

function CartItem({ item }) {
  const { updateQty, removeItem } = useCart();
  const src = getAsset(item.imageName);

  return (
    <motion.li
      layout
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 30 }}
      className="flex gap-4 rounded-2xl border border-navy/5 bg-white p-3 shadow-sm"
    >
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-cream-dark to-cream">
        {src ? (
          <img src={src} alt={item.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Leaf size={28} className="text-olive/40" />
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h4 className="truncate font-display text-base font-semibold text-navy">
              {item.name}
            </h4>
            <p className="text-xs text-charcoal/50">
              {item.weight} &middot; {rupee(item.price)}
            </p>
          </div>
          <button
            onClick={() => removeItem(item.id)}
            aria-label={`Remove ${item.name}`}
            className="shrink-0 rounded-full p-1.5 text-charcoal/40 transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 size={16} />
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center rounded-full border border-navy/10 bg-cream">
            <button
              onClick={() => updateQty(item.id, item.qty - 1)}
              aria-label="Decrease quantity"
              className="flex h-8 w-8 items-center justify-center rounded-full text-navy transition-colors hover:bg-navy hover:text-white"
            >
              <Minus size={14} />
            </button>
            <span className="min-w-7 text-center text-sm font-semibold text-navy">
              {item.qty}
            </span>
            <button
              onClick={() => updateQty(item.id, item.qty + 1)}
              aria-label="Increase quantity"
              className="flex h-8 w-8 items-center justify-center rounded-full text-navy transition-colors hover:bg-navy hover:text-white"
            >
              <Plus size={14} />
            </button>
          </div>
          <p className="font-display text-base font-bold text-gold-dark">
            {rupee(item.price * item.qty)}
          </p>
        </div>
      </div>
    </motion.li>
  );
}

export default function CartDrawer() {
  const { items, totalItems, totalPrice, clearCart, isOpen, closeCart } =
    useCart();
  const { pathname } = useLocation();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");

  // Close drawer on route change
  useEffect(() => {
    closeCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Lock body scroll + Escape to close
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeCart]);

  const handleOrder = () => {
    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }
    const lines = items.map(
      (it, i) =>
        `${i + 1}. ${it.name} (${it.weight}) x ${it.qty} = ${rupee(
          it.price * it.qty
        )}`
    );
    const message = [
      "Hello Velnorix, I want to order from Valley Dry Fruits:",
      "",
      ...lines,
      "",
      `Total: ${rupee(totalPrice)}`,
      "",
      `Name: ${name.trim()}`,
      address.trim() ? `Address: ${address.trim()}` : null,
    ]
      .filter((l) => l !== null)
      .join("\n");

    window.open(getWhatsAppLink(message), "_blank", "noopener");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
          />

          <motion.aside
            key="cart-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
            className="fixed right-0 top-0 z-[61] flex h-dvh w-full max-w-md flex-col bg-cream shadow-2xl"
            role="dialog"
            aria-label="Shopping cart"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-navy to-navy-light px-5 py-4">
              <div className="flex items-center gap-3">
                <ShoppingBag size={22} className="text-gold-light" />
                <h3 className="font-display text-xl font-semibold text-white">
                  Your Cart
                </h3>
                {totalItems > 0 && (
                  <span className="rounded-full bg-gold px-2.5 py-0.5 text-xs font-bold text-navy">
                    {totalItems}
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold"
              >
                <X size={18} />
              </button>
            </div>

            {items.length === 0 ? (
              /* Empty state */
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-olive/10">
                  <Leaf size={44} className="text-olive" />
                </div>
                <h4 className="mt-6 font-display text-xl font-semibold text-navy">
                  Your cart is empty
                </h4>
                <p className="mt-2 text-sm text-charcoal/60">
                  Add some premium dry fruits and place your order on WhatsApp.
                </p>
                <Link
                  to="/shop"
                  onClick={closeCart}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
                >
                  Browse Products
                </Link>
              </div>
            ) : (
              <>
                {/* Items */}
                <ul className="flex-1 space-y-3 overflow-y-auto p-4">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <CartItem key={item.id} item={item} />
                    ))}
                  </AnimatePresence>
                </ul>

                {/* Footer */}
                <div className="space-y-4 border-t border-navy/10 bg-white p-5">
                  <div className="grid gap-3">
                    <div>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setError("");
                        }}
                        placeholder="Your name *"
                        className="w-full rounded-xl border border-navy/10 bg-cream px-4 py-2.5 text-sm outline-none transition-all placeholder:text-charcoal/40 focus:border-gold focus:ring-2 focus:ring-gold/30"
                      />
                      {error && (
                        <p className="mt-1 text-xs text-red-600">{error}</p>
                      )}
                    </div>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Delivery address / city (optional)"
                      className="w-full rounded-xl border border-navy/10 bg-cream px-4 py-2.5 text-sm outline-none transition-all placeholder:text-charcoal/40 focus:border-gold focus:ring-2 focus:ring-gold/30"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-charcoal/70">
                      Total
                    </span>
                    <span className="font-display text-2xl font-bold text-navy">
                      {rupee(totalPrice)}
                    </span>
                  </div>

                  <div className="flex items-start gap-2 rounded-xl bg-gold/10 px-3 py-2.5 text-xs leading-relaxed text-charcoal/70">
                    <Info size={14} className="mt-0.5 shrink-0 text-gold-dark" />
                    Final price and delivery details will be confirmed on
                    WhatsApp.
                  </div>

                  <button
                    onClick={handleOrder}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-white shadow-lg shadow-[#25D366]/30 transition-all hover:bg-[#1fb857]"
                  >
                    <MessageCircle size={20} />
                    Order on WhatsApp
                  </button>

                  <button
                    onClick={clearCart}
                    className="w-full text-center text-xs font-medium text-charcoal/50 transition-colors hover:text-red-600"
                  >
                    Clear cart
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}