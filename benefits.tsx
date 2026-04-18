import { Truck, Sparkles, Waves, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const benefits = [
  {
    icon: Truck,
    title: "Мобільність",
    description: "Чорний преміум чан на чорному причепі — привеземо у будь-яке місце в межах Львівщини",
  },
  {
    icon: Waves,
    title: "Гідромасаж / Джакузі",
    description: "Круглий чан з потужним гідромасажем для максимального релаксу та оздоровлення",
  },
  {
    icon: Sparkles,
    title: "Все включено",
    description: "Піна, морська сіль, ефірні олії та дрова — все у вартості оренди",
  },
  {
    icon: Users,
    title: "Максимум 6 осіб",
    description: "Комфортне розміщення для сімейного відпочинку чи веселої компанії друзів",
  },
]

export function Benefits() {
  return (
    <section id="benefits" className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Чому обирають Sharm Autochan?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Преміум відпочинок з гідромасажем — там, де вам зручно
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <Card 
              key={index} 
              className="bg-card border-0 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
