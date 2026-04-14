import { Link, useLocation } from "wouter";
import { ShoppingCart, Menu, X, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { useApp } from "@/hooks/use-app";
import { motion, AnimatePresence } from "framer-motion";
import Chatbot from "./chatbot";

export function Layout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const cartItems = useCart((state) => state.items);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const navUnlocked = useApp((state) => state.navUnlocked);

  const isLiquidPage = location === "/liquid";

  const navLinks = isLiquidPage
    ? [
        { href: "/", label: "Home" },
        { href: "#liquid-hero", label: "BMD Liquid Paint" },
        { href: "/about", label: "About Us" },
      ]
    : [
        { href: "/", label: "Home" },
        { href: "/colors", label: "Colors" },
        { href: "/try", label: "Visualizer" },
        { href: "/about", label: "About Us" },
      ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-foreground">

      <header className="sticky top-0 z-50 w-full border-b border-gray-700 bg-gray-800">
        <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">

          {/* Logo — left, text only on dark ribbon */}
          <Link href="/" className="group flex-shrink-0 flex flex-col items-center leading-none group-hover:opacity-90 transition-opacity">
            <span
              className="text-3xl font-display font-black tracking-wide"
              style={{
                backgroundImage: "linear-gradient(135deg, #7B5C00 0%, #D4A017 25%, #F5D060 50%, #D4A017 75%, #7B5C00 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              BMD
            </span>
            <span
              className="text-[10px] font-black tracking-[0.25em] uppercase"
              style={{
                backgroundImage: "linear-gradient(135deg, #7B5C00 0%, #D4A017 25%, #F5D060 50%, #D4A017 75%, #7B5C00 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Powder Paints
            </span>
          </Link>

          {/* Desktop Nav */}
          <AnimatePresence>
            {(navUnlocked && location !== "/") || isLiquidPage ? (
              <motion.nav
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
                className="hidden md:flex items-center gap-8"
              >
                {navLinks.map((link) => (
                  isLiquidPage ? (
                    <a
                      key={link.href}
                      href={link.href}
                      className="text-sm font-medium transition-colors hover:text-accent text-gray-300"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`text-sm font-medium transition-colors hover:text-accent relative ${
                        location === link.href ? "text-accent" : "text-gray-300"
                      }`}
                    >
                      {link.label}
                      {location === link.href && (
                        <motion.div
                          layoutId="underline"
                          className="absolute -bottom-7 left-0 right-0 h-0.5 bg-accent"
                        />
                      )}
                    </Link>
                  )
                ))}
              </motion.nav>
            ) : null}
          </AnimatePresence>

          {/* Right side — contact info + cart */}
          <div className="flex items-center gap-6">

            {/* Contact info — horizontal, right side, always visible on desktop */}
            <div className="hidden sm:flex items-center gap-5">
              <a
                href="mailto:info@bmdpaints.com"
                className="flex items-center gap-1.5 text-sm font-bold text-white hover:text-accent transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4 flex-shrink-0" />
                info@bmdpaints.com
              </a>
              <span className="w-px h-4 bg-gray-500" />
              <a
                href="tel:+919607942087"
                className="flex items-center gap-1.5 text-sm font-bold text-white hover:text-accent transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 flex-shrink-0" />
                +91 9607942087
              </a>
            </div>

            {/* Cart — only visible after unlock and not on home page */}
            <AnimatePresence>
              {navUnlocked && location !== "/" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                >
                  <Link href="/cart" className="relative p-2 text-gray-300 hover:text-white transition-colors">
                    <ShoppingCart className="w-6 h-6" />
                    {cartCount > 0 && (
                      <span className="absolute top-0 right-0 w-5 h-5 bg-accent text-accent-foreground rounded-full text-[10px] font-bold flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Mobile menu button — only visible after unlock and not on home page */}
            {navUnlocked && location !== "/" && (
              <button
                className="md:hidden p-2 text-white"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X /> : <Menu />}
              </button>
            )}
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && navUnlocked && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden fixed top-20 left-0 right-0 bg-background border-b border-border p-4 z-40"
          >
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-lg font-medium p-2 rounded-md ${
                    location === link.href ? "bg-muted text-accent" : "text-foreground"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 w-full">
        {children}
      </main>

      <Chatbot />
    </div>
  );
}
