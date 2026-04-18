import Link from "next/link"
import { Instagram, Phone } from "lucide-react"

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
    </svg>
  )
}

function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 60"
      className={className}
      fill="currentColor"
    >
      <text
        x="10"
        y="35"
        fontFamily="'Brush Script MT', cursive"
        fontSize="28"
        fontWeight="400"
      >
        Sharm
      </text>
      <text
        x="85"
        y="45"
        fontFamily="'Georgia', serif"
        fontSize="18"
        fontWeight="600"
        letterSpacing="2"
      >
        AUTOCHAN
      </text>
      <ellipse cx="170" cy="30" rx="18" ry="18" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M160 30 Q170 20 180 30 Q170 40 160 30" fill="currentColor" opacity="0.3" />
    </svg>
  )
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center">
            <Logo className="h-10 w-auto" />
          </div>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-sm">
            <a 
              href="tel:+380962732769" 
              className="flex items-center gap-2 hover:text-accent transition-colors"
            >
              <Phone className="w-4 h-4" />
              +380 96 273 27 69
            </a>
            <span className="hidden sm:block text-secondary-foreground/30">|</span>
            <span>м. Яворів, Львівська область</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com/sharm.autochan"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-secondary-foreground/20 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://tiktok.com/@sharm.autochan"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-secondary-foreground/20 transition-colors"
              aria-label="TikTok"
            >
              <TikTokIcon className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-secondary-foreground/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap justify-center gap-6 text-sm text-secondary-foreground/70">
              <Link href="#home" className="hover:text-secondary-foreground transition-colors">
                Головна
              </Link>
              <Link href="#pricing" className="hover:text-secondary-foreground transition-colors">
                Тарифи
              </Link>
              <Link href="#delivery" className="hover:text-secondary-foreground transition-colors">
                Доставка
              </Link>
              <Link href="#gallery" className="hover:text-secondary-foreground transition-colors">
                Галерея
              </Link>
              <Link href="#rules" className="hover:text-secondary-foreground transition-colors">
                Правила
              </Link>
              <Link href="#contact" className="hover:text-secondary-foreground transition-colors">
                Контакти
              </Link>
            </div>
            <p className="text-secondary-foreground/70 text-sm">
              © {currentYear} SHARM AUTOCHAN. Всі права захищено.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
