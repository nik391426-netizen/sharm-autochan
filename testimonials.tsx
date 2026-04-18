import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    name: "Оксана П.",
    location: "Яворів",
    text: "Замовляли чан на день народження дочки. Гідромасаж просто неймовірний! Діти були в захваті, а ми нарешті відпочили. Дякуємо Sharm Autochan за чудовий сервіс!",
    rating: 5,
  },
  {
    name: "Тарас М.",
    location: "Львів",
    text: "Брали на 2 дні для компанії друзів. Доставили вчасно, все пояснили. Чан виглядає преміум — чорний, стильний. Гідромасаж потужний. Обовʼязково повторимо!",
    rating: 5,
  },
  {
    name: "Ірина К.",
    location: "Новояворівськ",
    text: "Романтичний вечір удався на славу! Піна, ефірні олії, гарячий чан під зорями — це було незабутньо. Рекомендую всім парам!",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Відгуки наших клієнтів
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Дізнайтесь, що кажуть ті, хто вже скуштував справжній відпочинок
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card border-0 shadow-lg">
              <CardContent className="p-8">
                <Quote className="w-10 h-10 text-primary/20 mb-4" />
                <p className="text-foreground leading-relaxed mb-6">
                  {testimonial.text}
                </p>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-serif text-lg font-semibold text-primary">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
