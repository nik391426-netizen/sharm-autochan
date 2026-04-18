"use client"

import { useState } from "react"
import Image from "next/image"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

const galleryImages = [
  { src: "/images/gallery-1.jpg", alt: "Друзі насолоджуються гідромасажем у чорному чані" },
  { src: "/images/gallery-2.jpg", alt: "Потужні форсунки гідромасажу у преміум чані" },
  { src: "/images/gallery-3.jpg", alt: "Доставка мобільного чана на чорному причепі" },
  { src: "/images/gallery-4.jpg", alt: "Сімейний відпочинок у джакузі під відкритим небом" },
  { src: "/images/gallery-5.jpg", alt: "Романтичний вечір у чані на заході сонця" },
  { src: "/images/gallery-6.jpg", alt: "Нічна атмосфера з підсвіткою у чані" },
]

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <section id="gallery" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Галерея
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Подивіться на наш преміум чан з гідромасажем у дії
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(image.src)}
              className={cn(
                "relative aspect-[4/3] overflow-hidden rounded-xl group cursor-pointer shadow-md hover:shadow-xl transition-shadow",
                index === 0 && "sm:col-span-2 sm:row-span-2 sm:aspect-square"
              )}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 right-4 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {image.alt}
              </div>
            </button>
          ))}
        </div>

        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-4xl p-0 bg-transparent border-0">
            {selectedImage && (
              <div className="relative aspect-video">
                <Image
                  src={selectedImage}
                  alt="Збільшене зображення"
                  fill
                  className="object-contain rounded-xl"
                />
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
