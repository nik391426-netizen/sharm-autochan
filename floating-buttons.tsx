"use client"

import { Phone, Instagram } from "lucide-react"
import { cn } from "@/lib/utils"

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
    </svg>
  )
}

const socialLinks = [
  {
    href: "tel:+380962732769",
    icon: Phone,
    label: "Зателефонувати",
    bgColor: "bg-primary hover:bg-primary/90",
    textColor: "text-primary-foreground",
  },
  {
    href: "https://instagram.com/sharm.autochan",
    icon: Instagram,
    label: "Instagram",
    bgColor: "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 hover:opacity-90",
    textColor: "text-white",
  },
  {
    href: "https://tiktok.com/@sharm.autochan",
    icon: TikTokIcon,
    label: "TikTok",
    bgColor: "bg-black hover:bg-gray-800",
    textColor: "text-white",
  },
]

export function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {socialLinks.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target={link.href.startsWith("tel:") ? undefined : "_blank"}
          rel={link.href.startsWith("tel:") ? undefined : "noopener noreferrer"}
          className={cn(
            "w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl",
            link.bgColor,
            link.textColor
          )}
          aria-label={link.label}
        >
          <link.icon className="w-6 h-6" />
        </a>
      ))}
    </div>
  )
}
