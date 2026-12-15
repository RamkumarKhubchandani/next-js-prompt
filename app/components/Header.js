"use client";
import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "./Logo";
import { Menu, X, User, LogOut, LayoutDashboard, ChevronDown, Loader2, GraduationCap, ShieldCheck } from "lucide-react";
import { cn } from "../lib/utils";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { useSession, signOut } from "next-auth/react";
import ConnectOneToOneModal from "./public/ConnectOneToOneModal";
import StickyPromoBanner from "./public/StickyPromoBanner";

const navigation = [
    { name: "Find Mentor", href: "/mentorship" },
    { name: "Job Support", href: "/job-support", badge: "HOT" },
    { name: "Training", href: "/training" },
    { name: "Services", href: "/services" },
    { name: "Events", href: "/events", isNew: true },
    { name: "Blogs", href: "/blogs" },
    { name: "Become Mentor/Dev", href: "/join" },
];

const hireLinks = [
    { name: "React Developer", href: "/hire/react-developer" },
    { name: "Next.js Developer", href: "/hire/nextjs-developer" },
    { name: "Full Stack Developer", href: "/hire/full-stack-developer" },
    { name: "TypeScript Developer", href: "/hire/typescript-developer" },
    { name: "Node.js Developer", href: "/hire/nodejs-developer" },
    { name: "Vue.js Developer", href: "/hire/vuejs-developer" },
    { name: "React Native Developer", href: "/hire/react-native-developer" },
    { name: "Redux Developer", href: "/hire/redux-developer" },
];

export function Header({ showNav = true }) {
    const { data: session, status } = useSession();
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [hasOpenedMobile, setHasOpenedMobile] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const [signingOut, setSigningOut] = useState(false);
    const [navLoading, setNavLoading] = useState(false);
    const [navTarget, setNavTarget] = useState(null);
    const [connectOpen, setConnectOpen] = useState(false);
    const [connectConfig, setConnectConfig] = useState({ headline: '', subhead: '', defaultNotes: '', ctaLabel: '' });
    const menuRef = useRef(null);
    const [mounted, setMounted] = useState(false);
    const [hasMentorApplication, setHasMentorApplication] = useState(false);

    useEffect(() => {
        if (session?.user) {
            fetch('/api/mentor/apply')
                .then(res => res.ok ? res.json() : null)
                .then(data => {
                    if (data?.application) {
                        setHasMentorApplication(true);
                    }
                })
                .catch(() => {});
        } else {
            setHasMentorApplication(false);
        }
    }, [session?.user]);

    useEffect(() => {
        setMounted(true);
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        function handleClickOutside(event) {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setUserMenuOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleSignOut = async () => {
        if (signingOut) return;
        setSigningOut(true);
        setUserMenuOpen(false);
        setMobileMenuOpen(false);
        try {
            await signOut({ redirect: false });
        } finally {
            window.location.assign('/login');
        }
    };

    function startNavigate(href) {
        if (!href) return;
        const targetPath = String(href).split("?")[0].split("#")[0];
        // Ignore same-page anchors like "/#features"
        if (String(href).includes("#") && (targetPath === "" || targetPath === pathname)) return;
        // If we're already there, don't show a loading indicator.
        if (pathname === targetPath) {
            setUserMenuOpen(false);
            setMobileMenuOpen(false);
            return;
        }
        setNavTarget(targetPath);
        setNavLoading(true);
        setUserMenuOpen(false);
        setMobileMenuOpen(false);
    }

    function isRouteActive(href) {
        if (!pathname || !href) return false;
        const cleanHref = String(href).split("?")[0].split("#")[0];
        if (cleanHref === "/") return pathname === "/";
        return pathname === cleanHref || pathname.startsWith(cleanHref + "/");
    }

    // Clear nav loading once the route changes to the expected destination.
    useEffect(() => {
        if (!navLoading || !navTarget) return;
        if (pathname === navTarget) {
            setNavLoading(false);
            setNavTarget(null);
        }
    }, [pathname, navLoading, navTarget]);

    // Allow other pages to open the global connect modal with custom messaging.
    useEffect(() => {
        const handler = (e) => {
            const detail = e?.detail && typeof e.detail === 'object' ? e.detail : {};
            setConnectConfig({
                headline: detail.headline || '',
                subhead: detail.subhead || '',
                defaultNotes: detail.defaultNotes || '',
                ctaLabel: detail.ctaLabel || '',
            });
            setConnectOpen(true);
        };
        window.addEventListener('open-connect-modal-global', handler);
        return () => window.removeEventListener('open-connect-modal-global', handler);
    }, []);


    return (
        <header className={cn(
            // Always keep header readable in both themes; use a glass look.
            "fixed inset-x-0 top-0 z-50 transition-all duration-300 backdrop-blur-lg border-b",
            isScrolled
                ? "bg-light-100/90 dark:bg-dark-800/90 shadow-lg border-dark-700/20 dark:border-dark-700/60"
                : "bg-light-100/70 dark:bg-dark-800/60 border-dark-700/10 dark:border-dark-700/40"
        )}>
            {/* Sitewide Top Promo Banner */}
            {mounted && <StickyPromoBanner />}

            {/* Route-loading indicator (helps users understand navigation is happening) */}
            <AnimatePresence>
                {navLoading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-x-0 top-0 h-1 bg-dark-700/60 overflow-hidden"
                    >
                        <motion.div
                            className="h-full w-1/3 bg-gradient-to-r from-transparent via-brand-primary to-transparent"
                            initial={{ x: "-100%" }}
                            animate={{ x: "300%" }}
                            transition={{ duration: 1.1, ease: "linear", repeat: Infinity }}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
            {/* Full-width header so logo can sit further left */}
            <div className="w-full px-3 sm:px-4 lg:px-6">
                <div className="grid grid-cols-[auto,1fr,auto] items-center h-16 sm:h-20 gap-3 xl:gap-6 relative">
                    <div className="flex items-center pr-2 xl:pr-4 shrink-0">
                        <Link href="/" className="shrink-0">
                            <Logo />
                        </Link>
                    </div>

                    {/* Center Navigation - Visible on all standard desktop/laptop screens (xl+) */}
                    {showNav && (
                        <nav className="hidden xl:flex min-w-0 justify-center items-center gap-x-2.5 2xl:gap-x-5">
                            {navigation.map((item) => {
                                if (item.authOnly && !session) return null;

                                // Replace "Become Mentor/Dev" with "Expert Hub" when user already has an application
                                if (hasMentorApplication && item.href === '/join') {
                                    return null;
                                }

                                // On dashboard, ONLY show "Become Mentor/Dev" in the center nav
                                if (pathname === '/dashboard' && item.href !== '/join') {
                                    return null;
                                }

                                const isActive = isRouteActive(item.href);

                                return (
                                    <motion.div key={item.name} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.9 }}>
                                        <Link
                                            href={item.href}
                                            onClick={() => {
                                                if (String(item.href).startsWith("/#")) return;
                                                startNavigate(item.href);
                                            }}
                                            className={cn(
                                                "cursor-pointer text-xs 2xl:text-sm font-semibold leading-6 whitespace-nowrap flex items-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded-sm",
                                                isActive
                                                    ? "text-brand-primary underline decoration-2 decoration-brand-primary underline-offset-8"
                                                    : "text-dark-900 dark:text-light-100 hover:text-brand-primary hover:underline hover:decoration-2 hover:decoration-brand-primary hover:underline-offset-8"
                                            )}
                                        >
                                            <span>{item.name}</span>
                                            {item.badge ? (
                                                <span className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-red-500 to-amber-500 px-1.5 py-0.5 text-[9px] font-extrabold text-white shadow-sm border border-red-400/50 leading-none ml-1 self-center">
                                                    {item.badge}
                                                </span>
                                            ) : item.isNew ? (
                                                <span className="inline-flex items-center justify-center rounded-full bg-brand-primary px-1.5 py-0.5 text-[9px] font-extrabold text-dark-900 shadow-sm border border-brand-primary/50 leading-none ml-1 self-center">
                                                    NEW
                                                </span>
                                            ) : null}
                                        </Link>
                                    </motion.div>
                                );
                            })}

                            {/* Top-level "Expert Hub" ONLY when user has a MentorApplication */}
                            {hasMentorApplication && (
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.9 }}>
                                    <Link
                                        href="/expert-dashboard"
                                        onClick={() => startNavigate("/expert-dashboard")}
                                        className={cn(
                                            "cursor-pointer text-xs 2xl:text-sm font-bold leading-6 whitespace-nowrap flex items-center px-2.5 py-1 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary",
                                            pathname === "/expert-dashboard"
                                                ? "bg-emerald-500/15 text-emerald-600 dark:text-brand-primary"
                                                : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20"
                                        )}
                                    >
                                        <span>Expert Hub</span>
                                    </Link>
                                </motion.div>
                            )}

                            {/* Hire Dropdown */}
                            <div className="relative group">
                                <button
                                    type="button"
                                    className={cn(
                                        "cursor-pointer text-xs 2xl:text-sm font-semibold leading-6 whitespace-nowrap flex items-center gap-1 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded-sm",
                                        pathname?.startsWith('/hire')
                                            ? "text-brand-primary underline decoration-2 decoration-brand-primary underline-offset-8"
                                            : "text-dark-900 dark:text-light-100 hover:text-brand-primary hover:underline hover:decoration-2 hover:decoration-brand-primary hover:underline-offset-8"
                                    )}
                                >
                                    <span>Hire</span>
                                    <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
                                </button>
                                <div className="absolute top-full left-0 pt-2 hidden group-hover:block group-focus-within:block z-50">
                                    <div className="w-56 rounded-xl bg-white dark:bg-dark-800 p-2 shadow-2xl border border-dark-700/20 dark:border-dark-700">
                                        <div className="px-3 py-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                                            Hire Freelance Developers
                                        </div>
                                        {hireLinks.map((item) => (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                prefetch={false}
                                                onClick={() => startNavigate(item.href)}
                                                className="block px-3 py-2 text-xs font-semibold rounded-lg text-dark-900 dark:text-light-100 hover:bg-dark-800/5 dark:hover:bg-dark-700 hover:text-brand-primary transition-colors"
                                            >
                                                {item.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </nav>
                    )}

                    {/* Right Side - Always shown */}
                    <div className="flex items-center gap-x-2 2xl:gap-x-3 justify-end shrink-0">
                        {/* 1:1 Connect CTA in the top header (all pages) */}
                        <button
                            type="button"
                            onClick={() => {
                                // On lesson pages, let the page-specific modal open (it has course/day context).
                                if (pathname?.startsWith('/path/')) {
                                    try { window.dispatchEvent(new CustomEvent('open-connect-modal')); } catch { }
                                    return;
                                }
                                setConnectConfig({
                                    headline: 'Book a 1:1 call',
                                    subhead: 'Get live debugging, project help, and a clear next-step roadmap.',
                                    defaultNotes: '',
                                    ctaLabel: 'Send request',
                                });
                                setConnectOpen(true);
                            }}
                            className="hidden md:inline-flex items-center justify-center px-3 2xl:px-4 py-2 rounded-full font-extrabold text-xs tracking-wider whitespace-nowrap shrink-0 text-dark-900 bg-gradient-to-r from-brand-primary via-emerald-300 to-brand-primary shadow-lg shadow-brand-primary/25 border border-brand-primary/30 hover:shadow-brand-primary/40 hover:opacity-95 transition-all active:scale-[0.98]"
                        >
                            Book Free Session
                        </button>
                        {/* WhatsApp CTA */}
                        <a
                            href="https://wa.me/918237320942?text=Hi%2C%20I%20want%20to%20book%20a%20free%20React%2FAngular%20mentorship%20session."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hidden md:inline-flex items-center justify-center gap-1.5 px-3 2xl:px-4 py-2 rounded-full font-extrabold text-xs tracking-wider whitespace-nowrap shrink-0 text-white bg-[#25D366] hover:bg-[#1ebe5d] shadow-lg shadow-green-500/25 transition-all active:scale-[0.98]"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                            WhatsApp
                        </a>
                        <ThemeSwitcher />
                        {navLoading && (
                            <div className="hidden sm:flex items-center gap-2 text-xs text-light-300">
                                <Loader2 size={14} className="animate-spin text-light-300" />
                                Loading…
                            </div>
                        )}
                        <div className="hidden md:flex items-center gap-x-2.5 2xl:gap-x-4">
                            {status === "loading" ? (
                                <div className="h-8 w-20 rounded-full bg-dark-700/10 dark:bg-dark-700/40 animate-pulse" />
                            ) : session ? (
                                <div className="relative" ref={menuRef}>
                                    <button
                                        onClick={() => setUserMenuOpen(!userMenuOpen)}
                                        className="flex items-center gap-2 text-sm font-semibold leading-6 text-dark-900 dark:text-light-100 hover:text-brand-primary transition-colors group whitespace-nowrap"
                                    >
                                        <span className="bg-dark-700 text-brand-primary w-8 h-8 rounded-full flex items-center justify-center font-bold border border-dark-600 group-hover:border-brand-primary transition-colors">
                                            {session.user.name?.charAt(0).toUpperCase()}
                                        </span>
                                        <span className="hidden 2xl:inline max-w-[120px] truncate">{session.user.name}</span>
                                        {/* Status Badge */}
                                        {session.user.plan?.includes('pro') || session.user.role === 'admin' || session.user.role === 'pro' ? (
                                            <span className="hidden lg:inline-flex items-center justify-center px-2 py-0.5 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white text-[10px] font-black uppercase tracking-wider shadow-sm">
                                                PRO
                                            </span>
                                        ) : (
                                            <span className="hidden lg:inline-flex items-center justify-center px-2 py-0.5 rounded-full bg-gray-200 dark:bg-dark-700 text-gray-500 dark:text-gray-400 text-[10px] font-black uppercase tracking-wider">
                                                FREE
                                            </span>
                                        )}
                                        <ChevronDown size={16} className={cn("transition-transform duration-200", userMenuOpen && "rotate-180")} />
                                    </button>

                                    <AnimatePresence>
                                        {userMenuOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                transition={{ duration: 0.2 }}
                                                className="absolute right-0 mt-2 w-56 origin-top-right rounded-xl bg-dark-800 shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none border border-dark-700 overflow-hidden"
                                            >
                                                <div className="px-4 py-3 border-b border-dark-700">
                                                    <p className="text-xs text-light-300">Signed in as</p>
                                                    <p className="text-sm font-medium text-white truncate">{session.user.email}</p>
                                                </div>
                                                <div className="py-1">
                                                    <Link
                                                        href="/dashboard"
                                                        onClick={() => startNavigate("/dashboard")}
                                                        className={cn(
                                                            "flex items-center px-4 py-3 text-sm transition-colors",
                                                            navLoading && navTarget === "/dashboard"
                                                                ? "text-light-100 bg-dark-700/60 cursor-wait"
                                                                : "text-light-200 hover:bg-dark-700 hover:text-white"
                                                        )}
                                                    >
                                                        <LayoutDashboard size={16} className="mr-3 text-brand-primary" />
                                                        Dashboard
                                                        {navLoading && navTarget === "/dashboard" && (
                                                            <Loader2 size={16} className="ml-auto animate-spin text-light-300" />
                                                        )}
                                                    </Link>
                                                    <Link
                                                        href="/join"
                                                        onClick={() => startNavigate("/join")}
                                                        className="flex items-center px-4 py-3 text-sm text-light-200 hover:bg-dark-700 hover:text-white transition-colors"
                                                    >
                                                        <GraduationCap size={16} className="mr-3 text-purple-400" />Become Mentor/Dev</Link>
                                                    {hasMentorApplication && (
                                                        <Link
                                                            href="/expert-dashboard"
                                                            onClick={() => {
                                                                setUserMenuOpen(false);
                                                                startNavigate("/expert-dashboard");
                                                            }}
                                                            className="flex items-center px-4 py-3 text-sm text-emerald-400 hover:bg-dark-700 hover:text-emerald-300 transition-colors font-medium"
                                                        >
                                                            <ShieldCheck size={16} className="mr-3 text-emerald-400" />My Expert Dashboard</Link>
                                                    )}
                                                    
                                                    <Link
                                                        href={session.user.username ? `/u/${session.user.username}` : '/dashboard/settings'}
                                                        onClick={() => setUserMenuOpen(false)}
                                                        className="flex items-center px-4 py-3 text-sm text-light-200 hover:bg-dark-700 hover:text-white transition-colors"
                                                    >
                                                        <User size={16} className="mr-3 text-blue-400" />
                                                        Public Profile
                                                    </Link>
                                                    <button
                                                        type="button"
                                                        disabled={signingOut}
                                                        onClick={handleSignOut}
                                                        className="flex w-full items-center px-4 py-3 text-sm text-light-200 hover:bg-dark-700 hover:text-white transition-colors text-left disabled:opacity-60"
                                                    >
                                                        <LogOut size={16} className="mr-3 text-red-400" />
                                                        {signingOut ? 'Signing out...' : 'Sign out'}
                                                    </button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ) : (
                                <>
                                    <Link href="/login" className="text-sm font-semibold leading-6 text-dark-900 dark:text-light-100 hover:text-brand-primary whitespace-nowrap shrink-0">
                                        Log in
                                    </Link>
                                    <Link href="/register" className="rounded-full bg-brand-primary px-4 py-2 text-sm font-semibold text-dark-900 hover:bg-brand-primary/90 transition-colors whitespace-nowrap shrink-0">
                                        Sign up
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Mobile Menu Trigger - Always shown */}
                        <div className="xl:hidden ml-2">
                            <button
                                type="button"
                                onClick={() => {
                                    setHasOpenedMobile(true);
                                    setMobileMenuOpen(true);
                                }}
                                className="inline-flex items-center justify-center rounded-md p-2.5 text-dark-900 dark:text-light-200 hover:bg-dark-800/10 dark:hover:bg-dark-800 transition-colors"
                            >
                                <Menu className="h-6 w-6" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>


            {/* Mobile menu */}
            {/* Mobile menu - Portalled to body to avoid z-index/transform clipping */}
            {
                mounted && hasOpenedMobile && createPortal(
                    <AnimatePresence>
                        {mobileMenuOpen && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="fixed inset-0 z-[99999] xl:hidden bg-black/60 backdrop-blur-sm flex justify-end"
                            >
                                <div className="absolute inset-0" onClick={() => setMobileMenuOpen(false)} />
                                <motion.div
                                    initial={{ x: "100%" }}
                                    animate={{ x: 0 }}
                                    exit={{ x: "100%" }}
                                    transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                                    className="relative w-[400px] max-w-[85vw] h-full bg-dark-900 shadow-2xl border-l border-dark-800 flex flex-col"
                                >
                                    <div className="px-4 sm:px-6 lg:px-8 h-full overflow-y-auto pb-6">
                                        <div className="flex h-20 items-center justify-between shrink-0">
                                            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="dark">
                                                <Logo />
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={() => setMobileMenuOpen(false)}
                                                className="inline-flex items-center justify-center rounded-md p-2.5 text-light-200 hover:bg-dark-800 transition-colors"
                                            >
                                                <X className="h-6 w-6" />
                                            </button>
                                        </div>
                                        <div className="mt-6 flow-root">
                                            <div className="-my-6 divide-y divide-dark-700">
                                                <div className="space-y-2 py-6">
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            if (pathname?.startsWith('/path/')) {
                                                                try { window.dispatchEvent(new CustomEvent('open-connect-modal')); } catch { }
                                                                setMobileMenuOpen(false);
                                                                return;
                                                            }
                                                            setMobileMenuOpen(false);
                                                            setConnectConfig({
                                                                headline: 'Book a 1:1 call',
                                                                subhead: 'Get live debugging, project help, and a clear next-step roadmap.',
                                                                defaultNotes: '',
                                                                ctaLabel: 'Send request',
                                                            });
                                                            setConnectOpen(true);
                                                        }}
                                                        className="w-full text-left -mx-3 block rounded-lg px-3 py-3 text-base font-extrabold leading-7 text-dark-900 bg-gradient-to-r from-brand-primary via-emerald-300 to-brand-primary shadow-lg shadow-brand-primary/20 border border-brand-primary/30"
                                                    >
                                                        Book Free Session (Expert Help)
                                                        <span className="block mt-1 text-xs font-semibold text-dark-900/80">
                                                            Live debugging • Project help • Career guidance
                                                        </span>
                                                    </button>
                                                    {showNav && navigation.map((item) => {
                                                        if (item.authOnly && !session) return null;
                                                        const active = isRouteActive(item.href);
                                                        return (
                                                            <Link
                                                                key={item.name}
                                                                href={item.href}
                                                                onClick={() => {
                                                                    if (String(item.href).startsWith("/#")) {
                                                                        setMobileMenuOpen(false);
                                                                        return;
                                                                    }
                                                                    startNavigate(item.href);
                                                                }}
                                                                className={cn(
                                                                    "-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 transition-colors",
                                                                    active
                                                                        ? "text-brand-primary bg-dark-800"
                                                                        : "text-light-100 hover:bg-dark-800 hover:text-brand-primary"
                                                                )}
                                                            >
                                                                <span>{item.name}</span>
                                                                {item.badge ? (
                                                                    <span className="ml-2 inline-flex items-center rounded-md bg-red-500/20 px-2 py-0.5 text-xs font-bold text-orange-400 ring-1 ring-inset ring-orange-500/30">
                                                                        {item.badge}
                                                                    </span>
                                                                ) : item.isNew ? (
                                                                    <span className="ml-2 inline-flex items-center rounded-md bg-brand-primary/10 px-2 py-0.5 text-xs font-medium text-brand-primary ring-1 ring-inset ring-brand-primary/20">
                                                                        New
                                                                    </span>
                                                                ) : null}
                                                            </Link>
                                                        );
                                                    })}
                                                    {showNav && hasMentorApplication && (
                                                        <Link
                                                            href="/expert-dashboard"
                                                            onClick={() => {
                                                                setMobileMenuOpen(false);
                                                                startNavigate("/expert-dashboard");
                                                            }}
                                                            className={cn(
                                                                "-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 transition-colors",
                                                                pathname === "/expert-dashboard"
                                                                    ? "text-brand-primary bg-dark-800"
                                                                    : "text-emerald-400 hover:bg-dark-800 hover:text-emerald-300"
                                                            )}
                                                        >
                                                            My Expert Dashboard
                                                        </Link>
                                                    )}

                                                    {/* Mobile Hire Group */}
                                                    <div className="py-2 border-t border-dark-700/60 my-2">
                                                        <p className="px-3 text-xs font-bold text-light-400 uppercase tracking-wider mb-2">Hire Freelance Developers</p>
                                                        <div className="grid grid-cols-2 gap-1">
                                                            {hireLinks.map((item) => (
                                                                <Link
                                                                    key={item.href}
                                                                    href={item.href}
                                                                    prefetch={false}
                                                                    onClick={() => {
                                                                        setMobileMenuOpen(false);
                                                                        startNavigate(item.href);
                                                                    }}
                                                                    className="block px-3 py-1.5 text-xs font-medium text-light-200 hover:text-brand-primary transition-colors"
                                                                >
                                                                    {item.name}
                                                                </Link>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="py-6">
                                                    {status === "loading" ? (
                                                        <div className="h-10 rounded-lg bg-dark-700/20 dark:bg-dark-800 animate-pulse" />
                                                    ) : session ? (
                                                        <>
                                                            <div className="flex items-center px-3 py-3 rounded-lg bg-dark-800 mb-4 border border-dark-700">
                                                                <div className="flex-shrink-0">
                                                                    <span className="h-10 w-10 rounded-full bg-brand-primary flex items-center justify-center text-dark-900 font-bold text-lg">
                                                                        {session.user.name?.charAt(0).toUpperCase()}
                                                                    </span>
                                                                </div>
                                                                <div className="ml-3">
                                                                    <div className="text-base font-medium leading-none text-white">{session.user.name}</div>
                                                                    <div className="text-sm font-medium leading-none text-light-400 mt-1">{session.user.email}</div>
                                                                </div>
                                                            </div>
                                                            <Link
                                                                href="/dashboard"
                                                                onClick={() => startNavigate("/dashboard")}
                                                                className="-mx-3 flex items-center rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-light-100 hover:bg-dark-800 hover:text-white"
                                                            >
                                                                <LayoutDashboard size={20} className="mr-3 text-brand-primary" />
                                                                Dashboard
                                                                {navLoading && navTarget === "/dashboard" && (
                                                                    <Loader2 size={18} className="ml-auto animate-spin text-light-300" />
                                                                )}
                                                            </Link>
                                                            {hasMentorApplication && (
                                                                <Link
                                                                    href="/expert-dashboard"
                                                                    onClick={() => {
                                                                        setMobileMenuOpen(false);
                                                                        startNavigate("/expert-dashboard");
                                                                    }}
                                                                    className="-mx-3 flex items-center rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-emerald-400 hover:bg-dark-800 hover:text-emerald-300"
                                                                >
                                                                    <ShieldCheck size={20} className="mr-3 text-emerald-400" />My Expert Dashboard</Link>
                                                            )}
                                                            <Link
                                                                href={session.user.username ? `/u/${session.user.username}` : '/dashboard/settings'}
                                                                onClick={() => setMobileMenuOpen(false)}
                                                                className="-mx-3 flex items-center rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-light-100 hover:bg-dark-800 hover:text-white"
                                                            >
                                                                <User size={20} className="mr-3 text-blue-400" />
                                                                Public Profile
                                                            </Link>
                                                            <button
                                                                type="button"
                                                                disabled={signingOut}
                                                                onClick={handleSignOut}
                                                                className="-mx-3 flex w-full items-center rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-light-100 hover:bg-dark-800 hover:text-white disabled:opacity-60"
                                                            >
                                                                <LogOut size={20} className="mr-3 text-red-400" />
                                                                {signingOut ? 'Signing out...' : 'Sign out'}
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Link
                                                                href="/login"
                                                                onClick={() => setMobileMenuOpen(false)}
                                                                className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-light-100 hover:bg-dark-800"
                                                            >
                                                                Log in
                                                            </Link>
                                                            <Link
                                                                href="/register"
                                                                onClick={() => setMobileMenuOpen(false)}
                                                                className="mt-2 -mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-dark-900 bg-brand-primary hover:bg-brand-primary/90 text-center"
                                                            >
                                                                Sign up
                                                            </Link>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>,
                    document.body
                )
            }

            {/* Global connect modal for non-lesson pages */}
            <ConnectOneToOneModal
                open={connectOpen}
                onClose={() => setConnectOpen(false)}
                sessionUser={session?.user}
                headline={connectConfig.headline}
                subhead={connectConfig.subhead}
                defaultNotes={connectConfig.defaultNotes}
                ctaLabel={connectConfig.ctaLabel}
            />
        </header >
    );
};
