import { useCart } from "@/hooks/use-cart";
import { Link } from "wouter";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { CheckoutModal } from "@/components/checkout-modal";

export function CartPage() {
  const { items, removeItem, updateQuantity } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const gst = Math.round(total * 0.18);
  const grandTotal = total + gst;

  return (
    <>
      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />

      {items.length === 0 && (
        <div className="min-h-[70vh] flex flex-col items-center justify-center bg-background px-4">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
            <ShoppingBag className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-3xl font-display font-bold text-primary mb-4">Your cart is empty</h2>
          <p className="text-muted-foreground mb-8 text-center max-w-md">
            Looks like you haven't added any powder coating products or colors yet.
          </p>
          <Link href="/colors" className="px-8 py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors">
            Browse Colors
          </Link>
        </div>
      )}

      {items.length > 0 && (

      <div className="min-h-screen bg-background py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <h1 className="text-4xl font-display font-bold text-primary mb-10">Shopping Cart</h1>

          <div className="flex flex-col lg:flex-row gap-12">
            {/* Cart Items */}
            <div className="flex-1">
              <div className="bg-white rounded-xl border border-border overflow-hidden">
                <div className="hidden md:grid grid-cols-12 gap-4 p-6 bg-muted/50 border-b border-border text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  <div className="col-span-6">Product</div>
                  <div className="col-span-2 text-center">Price</div>
                  <div className="col-span-2 text-center">Quantity</div>
                  <div className="col-span-2 text-right">Total</div>
                </div>

                <div className="divide-y divide-border">
                  {items.map((item) => (
                    <div key={item.id} className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                      <div className="col-span-1 md:col-span-6 flex items-center gap-4">
                        {item.type === "color" && item.colorHex ? (
                          <div className="w-16 h-16 rounded shadow-inner border" style={{ backgroundColor: item.colorHex }} />
                        ) : (
                          <div className="w-16 h-16 rounded bg-muted flex items-center justify-center text-muted-foreground font-bold">
                            BMD
                          </div>
                        )}
                        <div>
                          <h3 className="font-bold text-primary">{item.name}</h3>
                          {item.type === "color" && (
                            <span className="text-xs text-muted-foreground font-mono">{item.ral}</span>
                          )}
                        </div>
                      </div>
                      
                      <div className="col-span-1 md:col-span-2 text-left md:text-center font-semibold text-primary">
                        ₹{item.price}
                      </div>

                      <div className="col-span-1 md:col-span-2 flex justify-start md:justify-center">
                        <div className="flex items-center border border-border rounded-md overflow-hidden">
                          <button 
                            onClick={() => updateQuantity(item.id, Math.max(10, item.quantity - 10))}
                            className="w-8 h-8 flex items-center justify-center hover:bg-muted text-primary transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <div className="w-16 text-center text-sm font-bold">{item.quantity} kg</div>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 10)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-muted text-primary transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <div className="col-span-1 md:col-span-2 flex justify-between md:justify-end items-center">
                        <span className="font-bold text-primary md:hidden">Total: </span>
                        <div className="flex items-center gap-4">
                          <span className="font-bold text-primary">₹{item.price * item.quantity}</span>
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="p-2 text-muted-foreground hover:text-accent transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-96 flex-shrink-0">
              <div className="bg-white rounded-xl border border-border p-8 sticky top-28">
                <h2 className="text-2xl font-display font-bold text-primary mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal ({items.reduce((a, i) => a + i.quantity, 0)} items)</span>
                    <span className="text-primary font-semibold">₹{total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span className="text-green-600 font-semibold">Free</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>GST (18%)</span>
                    <span className="text-primary font-semibold">₹{gst.toLocaleString()}</span>
                  </div>
                </div>

                <div className="border-t border-border pt-6 mb-8">
                  <div className="flex justify-between items-end">
                    <span className="font-bold text-primary">Total (incl. GST)</span>
                    <span className="text-3xl font-display font-bold text-accent">₹{grandTotal.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  onClick={() => setCheckoutOpen(true)}
                  className="w-full py-4 bg-accent text-white font-bold rounded-xl hover:bg-red-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-accent/20"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </button>
                
                <p className="text-xs text-center text-muted-foreground mt-4">
                  Free shipping · GST included · Secure order
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}
    </>
  );
}
