"use client";
import React, { useContext, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Appcontext } from "../context/Appcontext";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X, LogOut, Calendar } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { token, userData, setToken } = useContext(Appcontext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(false);
    router.push("/login");
  };

  const navLinks = [
    { name: "Overview", path: "/" },
    { name: "Events", path: "/events" },
    { name: "Mutual Aid", path: "/community-help" },
    { name: "Teams", path: "/teams" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Chat", path: "/chat" },
    { name: "Support", path: "/support" },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-150 ease-out border-b ${
        scrolled 
          ? "bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-zinc-200 dark:border-zinc-800 shadow-xs py-2.5" 
          : "bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm border-zinc-200/60 dark:border-zinc-800/60 py-3"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-7 h-7 rounded-md bg-emerald-600 dark:bg-emerald-500 text-white flex items-center justify-center font-bold font-mono text-xs shadow-xs group-hover:bg-emerald-700 dark:group-hover:bg-emerald-400 transition-colors">
              H
            </div>
            <div className="flex flex-col">
              <span className="text-base font-semibold tracking-tight text-zinc-900 dark:text-white leading-none">
                HandsOn
              </span>
              <span className="text-[10px] font-mono text-neutral-400 font-medium tracking-wide">
                Community Volunteering
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 font-mono text-xs">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`
                    px-3 py-1.5 rounded-md transition-all duration-150 ease-out relative
                    ${isActive 
                      ? "text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/50 dark:border-emerald-800/40" 
                      : "text-neutral-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800/60"
                    }
                  `}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action & Theme Controls */}
          <div className="hidden md:flex items-center gap-2.5">
            {mounted && (
              <button
                type="button"
                onClick={toggleTheme}
                className="w-7 h-7 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-neutral-400 hover:text-zinc-900 dark:hover:text-white flex items-center justify-center transition-all duration-150 ease-out cursor-pointer"
                title="Toggle Theme"
                aria-label="Toggle Color Theme"
              >
                {theme === "light" ? (
                  <Moon className="w-4 h-4 stroke-[1.5]" />
                ) : (
                  <Sun className="w-4 h-4 stroke-[1.5]" />
                )}
              </button>
            )}

            {mounted && token ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-xs font-mono text-zinc-900 dark:text-zinc-200"
                >
                  <div className="w-4 h-4 rounded bg-emerald-600 dark:bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold overflow-hidden">
                    {userData?.name?.charAt(0) || "U"}
                  </div>
                  <span className="truncate max-w-[90px]">{userData?.name?.split(' ')[0] || "Account"}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-7 h-7 rounded-md border border-zinc-200 dark:border-zinc-800 text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 flex items-center justify-center transition-colors cursor-pointer"
                  title="Logout"
                  aria-label="Logout"
                >
                  <LogOut className="w-4 h-4 stroke-[1.5]" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 font-mono text-xs">
                <Link
                  href="/login"
                  className="px-2.5 py-1 text-xs font-medium text-neutral-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="btn-saas btn-primary text-xs !h-7 !px-3 rounded-md font-semibold font-mono"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-8 h-8 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-neutral-400 flex items-center justify-center cursor-pointer"
              aria-label="Toggle Color Theme"
            >
              {mounted ? (
                theme === "light" ? (
                  <Moon className="w-4 h-4 stroke-[1.5]" />
                ) : (
                  <Sun className="w-4 h-4 stroke-[1.5]" />
                )
              ) : (
                <Sun className="w-4 h-4 stroke-[1.5]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="w-8 h-8 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 flex items-center justify-center cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? (
                <X className="w-4 h-4 stroke-[1.5]" />
              ) : (
                <Menu className="w-4 h-4 stroke-[1.5]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden px-4 py-4 space-y-3 font-mono text-xs"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`
                      px-3 py-2 rounded-md font-medium transition-colors flex items-center justify-between
                      ${isActive ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-neutral-400 hover:text-zinc-900 dark:hover:text-white'}
                    `}
                  >
                    {link.name}
                    {isActive && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                  </Link>
                );
              })}
            </div>

            <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800">
              {mounted && token ? (
                <div className="flex flex-col gap-2">
                  <Link
                    href="/dashboard"
                    className="btn-saas btn-outline w-full justify-between !h-8 text-xs font-mono"
                  >
                    <span>Volunteer Dashboard</span>
                    <Calendar className="w-4 h-4 stroke-[1.5]" />
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="btn-saas text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 w-full justify-between border border-red-200/50 dark:border-red-900/30 !h-8 text-xs font-mono"
                  >
                    <span>Sign Out</span>
                    <LogOut className="w-4 h-4 stroke-[1.5]" />
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link href="/login" className="btn-saas btn-secondary text-center justify-center !h-8 text-xs font-mono">
                    Sign In
                  </Link>
                  <Link href="/signup" className="btn-saas btn-primary text-center justify-center !h-8 text-xs font-mono">
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
