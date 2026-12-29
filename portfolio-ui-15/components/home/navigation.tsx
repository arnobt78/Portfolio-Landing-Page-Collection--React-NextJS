"use client";

import {useEffect, useRef, useState} from "react";
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {Button} from "@/components/ui/button";
import {Menu, X} from "lucide-react";
import {cn} from "@/lib/utils";
import { ThemeToggleButton } from "../themeproviders/ThemeToggleButton";
import {navItems} from "@/lib/navigationRoutes";
import Logo from "@/components/home/Logo";

/**
 * Main site header: logo, desktop nav (from navItems), theme toggle, mobile hamburger menu.
 * Scroll state adds background/blur; active route highlighted; mobile menu closes on route change.
 */
const Navigation = () => {
    const [isOpen, setIsOpen] = useState(false);
    const menuButtonRef = useRef<HTMLButtonElement>(null);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();

    // Handle scroll to change header style (background + border when scrolled)
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu on route change (deferred to satisfy react-hooks/set-state-in-effect)
    useEffect(() => {
        queueMicrotask(() => setIsOpen(false));
    }, [pathname]);

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape" && !event.defaultPrevented) {
                setIsOpen(false);
                menuButtonRef.current?.focus();
            }
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [isOpen]);

    const isActive = (href: string) => pathname === href;

    return (
        <header
            className={cn(
                "site-header fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled ? "bg-background/80 backdrop-blur-lg border-b border-border" : "bg-transparent"
            )}
        >
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-20">

                    {/* Logo */}
                    <Logo/>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-2">
                        {navItems.map((item) => (
                            item.isCta ? (
                                <Button key={item.href} asChild
                                        className="bg-gradient-primary hover:opacity-90 border-0 shadow-primary">
                                    <Link href={item.href}>{item.label}</Link>
                                </Button>
                            ) : (
                                <Button key={item.href} asChild variant="ghost"
                                        className={cn("text-text-secondary", isActive(item.href) && "bg-secondary text-text-primary")}>
                                    <Link href={item.href}>{item.label}</Link>
                                </Button>
                            )
                        ))}
                        <ThemeToggleButton/> {/* Theme Toggle for Desktop */}
                    </nav>

                    {/* Mobile Menu Button */}
                    <div className="js-mobile-controls md:hidden flex items-center gap-2"> {/* Added flex and gap for alignment */}
                        <ThemeToggleButton/> {/* Theme Toggle for Mobile */}
                        <Button
                            variant="ghost"
                            size="icon"
                            ref={menuButtonRef}
                            aria-label={isOpen ? "Close navigation" : "Open navigation"}
                            aria-expanded={isOpen}
                            aria-controls="mobile-navigation"
                            onClick={() => setIsOpen(!isOpen)} // Toggle isOpen
                        >
                            {isOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation (Dropdown) */}
            <noscript>
                <style>{'.js-mobile-controls { display: none !important; } .site-header { position: static !important; }'}</style>
                <details className="md:hidden bg-background border-b border-border px-4 py-3">
                    <summary>Navigation</summary>
                    <nav aria-label="Mobile navigation" className="flex flex-col gap-3 py-3">
                        {navItems.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
                    </nav>
                </details>
            </noscript>
            {isOpen && (
                <div
                    id="mobile-navigation"
                    className="md:hidden bg-background/95 backdrop-blur-lg border-t border-border py-4 absolute top-20 left-0 right-0 shadow-lg">
                    <nav className="flex flex-col items-center space-y-4">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        "flex items-center gap-3 px-4 py-2 rounded-lg text-lg font-medium text-text-secondary hover:text-primary hover:bg-secondary/50 transition-colors",
                                        isActive(item.href) && "text-primary bg-secondary/30"
                                    )}
                                    onClick={() => setIsOpen(false)} // Close menu on item click
                                >
                                    <Icon className="w-6 h-6"/>
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Navigation;
