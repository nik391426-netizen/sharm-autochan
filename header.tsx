"use client"

import { useState, useEffect } from "react"
import { Menu, X, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "#home", label: "Головна" },
  { href: "#benefits", label: "Переваги" },
  { href: "#pricing", label: "Тарифи" },
  { href: "#delivery", label: "Доставка" },
  { href: "#gallery", label: "Галерея" },
  { href: "#rules", label: "Важливо" },
  { href: "#contact", label: "Контакти" },
]

function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 60"
      className={cn("h-12 w-auto min-w-[180px] md:min-w-[220px]", className)}
      fill="currentColor"
      preserveAspectRatio="xMinYMid meet"
    >
      {/* Decorative circle - hot tub icon */}
      <ellipse cx="28" cy="30" rx="22" ry="22" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <ellipse cx="28" cy="32" rx="14" ry="10" fill="currentColor" opacity="0.2" />
      <path d="M18 28 Q28 18 38 28" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      
      {/* SHARM text - hand-drawn style */}
      <text
        x="60"
        y="28"
        fontFamily="Georgia, serif"
        fontSize="22"
        fontWeight="700"
        fontStyle="italic"
      >
        SHARM
      </text>
      
      {/* AUTOCHAN text - bold, fully visible */}
      <text
        x="60"
        y="50"
        fontFamily="Georgia, serif"
        fontSize="16"
        fontWeight="600"
        letterSpacing="3"
      >
        AUTOCHAN
      </text>
    </svg>
  )
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/98 backdrop-blur-md shadow-lg border-b border-border"
          : "bg-black/20 backdrop-blur-sm"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center shrink-0 pr-4 md:pr-8">
            <Logo className={cn(
              "transition-colors",
              isScrolled ? "text-foreground" : "text-white"
            )} />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-accent",
                  isScrolled ? "text-foreground" : "text-white/90"
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button 
              asChild
              variant="ghost"
              size="sm"
              className={cn(
                "gap-2",
                isScrolled 
                  ? "text-foreground hover:text-primary" 
                  : "text-white hover:text-white hover:bg-white/10"
              )}
            >
              <a href="tel:+380962732769">
                <Phone className="w-4 h-4" />
                <span className="hidden xl:inline">+380 96 273 27 69</span>
              </a>
            </Button>
            <Button 
              asChild
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-medium"
            >
              <a href="#contact">Забронювати</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              "lg:hidden p-2",
              isScrolled ? "text-foreground" : "text-white"
            )}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-background border-t">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-foreground hover:text-primary transition-colors py-2"
              >
                {item.label}
              </a>
            ))}
            <a 
              href="tel:+380962732769"
              className="flex items-center gap-2 text-primary font-medium py-2"
            >
              <Phone className="w-4 h-4" />
              +380 96 273 27 69
            </a>
            <Button 
              asChild
              className="bg-accent text-accent-foreground hover:bg-accent/90 w-full mt-2"
            >
              <a href="#contact">Забронювати</a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
