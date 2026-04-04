import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, ChevronRight, Truck, Shield, Package } from "lucide-react";
import { useCart, CartItem } from "@/hooks/use-cart";

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
  preloadedItems?: CartItem[];
}

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  landmark: string;
}

const INITIAL_FORM: FormData = {
  firstName: "", lastName: "", email: "", phone: "",
  address: "", city: "", state: "", pincode: "", landmark: "",
};

const INDIA_STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat",
  "Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh",
  "Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab",
  "Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh",
  "Uttarakhand","West Bengal","Delhi","Chandigarh","Puducherry",
];

export function CheckoutModal({ open, onClose, preloadedItems }: CheckoutModalProps) {
  const { items: cartItems, clearCart, total } = useCart();
  const items = preloadedItems ?? cartItems;
  const subtotal = preloadedItems
    ? preloadedItems.reduce((s, i) => s + i.price * i.quantity, 0)
    : total;
  const gst = Math.round(subtotal * 0.18);
  const grandTotal = subtotal + gst;

  const [step, setStep] = useState<"form" | "success">("form");
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = (): boolean => {
    const e: Partial<FormData> = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim()) e.lastName = "Required";
    if (!form.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = "Valid email required";
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone.replace(/\s/g, ""))) e.phone = "10-digit phone required";
    if (!form.address.trim()) e.address = "Required";
    if (!form.city.trim()) e.city = "Required";
    if (!form.state) e.state = "Required";
    if (!form.pincode.trim() || !/^\d{6}$/.test(form.pincode)) e.pincode = "6-digit pincode required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1400));
    setSubmitting(false);
    clearCart();
    setStep("success");
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => { setStep("form"); setForm(INITIAL_FORM); setErrors({}); }, 400);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            onClick={handleClose}
          />

          <motion.div
            key="modal"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4"
            onClick={e => e.stopPropagation()}
          >
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">

              {/* Header */}
              <div className="flex items-center justify-between px-7 py-5 border-b border-border bg-[#F7F8FA]">
                <div>
                  <h2 className="text-xl font-display font-black text-primary">
                    {step === "success" ? "Order Confirmed!" : "Checkout"}
                  </h2>
                  {step === "form" && (
                    <p className="text-xs text-muted-foreground mt-0.5">{items.length} item{items.length !== 1 ? "s" : ""} · ₹{grandTotal.toLocaleString()} total</p>
                  )}
                </div>
                <button onClick={handleClose} className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-primary">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {step === "success" ? (
                <SuccessView grandTotal={grandTotal} form={form} onClose={handleClose} />
              ) : (
                <div className="flex-1 overflow-y-auto">
                  <div className="flex flex-col lg:flex-row">

                    {/* LEFT: Customer Form */}
                    <div className="flex-1 p-7 space-y-5">
                      <div>
                        <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-4 flex items-center gap-2">
                          <Truck className="w-4 h-4 text-accent" /> Delivery Details
                        </h3>

                        <div className="grid grid-cols-2 gap-3">
                          <InputField label="First Name" value={form.firstName} error={errors.firstName}
                            onChange={v => handleChange("firstName", v)} placeholder="Rajesh" />
                          <InputField label="Last Name" value={form.lastName} error={errors.lastName}
                            onChange={v => handleChange("lastName", v)} placeholder="Kumar" />
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-3">
                          <InputField label="Email Address" value={form.email} error={errors.email} type="email"
                            onChange={v => handleChange("email", v)} placeholder="you@example.com" />
                          <InputField label="Phone Number" value={form.phone} error={errors.phone} type="tel"
                            onChange={v => handleChange("phone", v)} placeholder="98765 43210" />
                        </div>

                        <div className="mt-3">
                          <InputField label="Street Address" value={form.address} error={errors.address}
                            onChange={v => handleChange("address", v)} placeholder="Flat/Building, Street, Area" />
                        </div>

                        <div className="mt-3">
                          <InputField label="Landmark (optional)" value={form.landmark}
                            onChange={v => handleChange("landmark", v)} placeholder="Near Metro Station, etc." />
                        </div>

                        <div className="mt-3 grid grid-cols-3 gap-3">
                          <InputField label="City" value={form.city} error={errors.city}
                            onChange={v => handleChange("city", v)} placeholder="Mumbai" />
                          <div className="flex flex-col gap-1">
                            <label className="text-xs font-semibold text-primary/70 uppercase tracking-wide">State *</label>
                            <select
                              value={form.state}
                              onChange={e => handleChange("state", e.target.value)}
                              className={`h-10 rounded-lg border px-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-accent/40 transition ${errors.state ? "border-red-400" : "border-border"}`}
                            >
                              <option value="">Select state</option>
                              {INDIA_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                            {errors.state && <span className="text-[10px] text-red-500">{errors.state}</span>}
                          </div>
                          <InputField label="Pincode" value={form.pincode} error={errors.pincode}
                            onChange={v => handleChange("pincode", v)} placeholder="400001" maxLength={6} />
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-xs text-muted-foreground pt-2">
                        <Shield className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span>Your information is encrypted and will only be used for order delivery.</span>
                      </div>
                    </div>

                    {/* RIGHT: Order summary */}
                    <div className="w-full lg:w-72 bg-[#F7F8FA] border-t lg:border-t-0 lg:border-l border-border p-7 flex flex-col">
                      <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Package className="w-4 h-4 text-accent" /> Your Order
                      </h3>
                      <div className="space-y-3 flex-1 overflow-y-auto max-h-48 lg:max-h-none pr-1">
                        {items.map(item => (
                          <div key={item.id} className="flex items-center gap-3">
                            {item.colorHex ? (
                              <div className="w-9 h-9 rounded-md shadow-inner border flex-shrink-0" style={{ backgroundColor: item.colorHex }} />
                            ) : (
                              <div className="w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary flex-shrink-0">BMD</div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-primary truncate">{item.name}</p>
                              <p className="text-[11px] text-muted-foreground">Qty: {item.quantity}</p>
                            </div>
                            <span className="text-xs font-bold text-primary">₹{item.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>

                      <div className="border-t border-border mt-4 pt-4 space-y-2 text-xs">
                        <div className="flex justify-between text-muted-foreground">
                          <span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                          <span>GST (18%)</span><span>₹{gst.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                          <span>Shipping</span><span className="text-green-600 font-semibold">Free</span>
                        </div>
                        <div className="flex justify-between font-black text-primary text-sm pt-2 border-t border-border">
                          <span>Total</span>
                          <span className="text-accent">₹{grandTotal.toLocaleString()}</span>
                        </div>
                      </div>

                      <motion.button
                        onClick={handleSubmit}
                        disabled={submitting}
                        whileTap={{ scale: 0.97 }}
                        className="mt-5 w-full py-3.5 bg-accent text-white font-bold rounded-xl hover:bg-red-700 transition-colors flex items-center justify-center gap-2 text-sm disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-accent/20"
                      >
                        {submitting ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                              className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                            />
                            Placing Order...
                          </>
                        ) : (
                          <>Place Order <ChevronRight className="w-4 h-4" /></>
                        )}
                      </motion.button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function InputField({
  label, value, error, onChange, placeholder, type = "text", maxLength,
}: {
  label: string; value: string; error?: string; onChange: (v: string) => void;
  placeholder?: string; type?: string; maxLength?: number;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-primary/70 uppercase tracking-wide">{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        className={`h-10 rounded-lg border px-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-accent/40 transition placeholder:text-muted-foreground/50 ${error ? "border-red-400" : "border-border"}`}
      />
      {error && <span className="text-[10px] text-red-500">{error}</span>}
    </div>
  );
}

function SuccessView({ grandTotal, form, onClose }: { grandTotal: number; form: FormData; onClose: () => void }) {
  const orderId = `BMD-${Date.now().toString().slice(-7)}`;
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-16 px-8 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", damping: 14, stiffness: 200, delay: 0.1 }}
        className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6"
      >
        <CheckCircle2 className="w-10 h-10 text-green-600" />
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        <h3 className="text-3xl font-display font-black text-primary mb-2">Order Placed!</h3>
        <p className="text-muted-foreground mb-1">Thank you, <strong>{form.firstName} {form.lastName}</strong>.</p>
        <p className="text-sm text-muted-foreground mb-6">
          Confirmation sent to <strong>{form.email}</strong>
        </p>

        <div className="bg-[#F7F8FA] rounded-xl p-5 mb-6 text-left space-y-2 max-w-sm mx-auto">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Order ID</span>
            <span className="font-mono font-bold text-primary">{orderId}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Amount Paid</span>
            <span className="font-bold text-accent">₹{grandTotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Delivery To</span>
            <span className="font-semibold text-primary text-right max-w-[60%]">{form.city}, {form.state} - {form.pincode}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Est. Delivery</span>
            <span className="font-semibold text-green-600">3–5 Business Days</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="px-8 py-3 bg-accent text-white font-bold rounded-xl hover:bg-red-700 transition-colors"
        >
          Continue Shopping
        </button>
      </motion.div>
    </div>
  );
}
