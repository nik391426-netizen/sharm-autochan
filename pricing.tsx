import { Check, Sparkles, Droplets, Leaf, Flame } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const pricingPlans = [
  {
    name: "1 День",
    price: "4 000",
    period: "грн",
    description: "Ідеальний варіант для одноденного відпочинку",
    features: [
      { icon: Sparkles, text: "Піна для джакузі" },
      { icon: Droplets, text: "Морська сіль" },
      { icon: Leaf, text: "Ефірні олії" },
      { icon: Flame, text: "Дрова для розпалу" },
    ],
    popular: false,
  },
  {
    name: "2 Дні",
    price: "7 500",
    period: "грн",
    description: "Максимум задоволення на два дні",
    features: [
      { icon: Sparkles, text: "Піна для джакузі" },
      { icon: Droplets, text: "Морська сіль" },
      { icon: Leaf, text: "Ефірні олії" },
      { icon: Flame, text: "Дрова для розпалу" },
    ],
    popular: true,
    savings: "Економія 500 грн",
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Тарифи
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Оберіть тривалість оренди — все інше вже включено
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <Card 
              key={index} 
              className={cn(
                "relative overflow-hidden transition-all duration-300 hover:shadow-xl",
                plan.popular 
                  ? "border-primary border-2 shadow-lg" 
                  : "border-border"
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-bl-lg">
                  Вигідно
                </div>
              )}
              <CardHeader className="text-center pb-2">
                <h3 className="font-serif text-2xl font-semibold text-foreground">
                  {plan.name}
                </h3>
                <p className="text-muted-foreground text-sm mt-2">
                  {plan.description}
                </p>
              </CardHeader>
              <CardContent className="text-center">
                <div className="my-6">
                  <span className="font-serif text-5xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground ml-2">{plan.period}</span>
                </div>
                {plan.savings && (
                  <div className="inline-block bg-primary/10 text-primary text-sm font-medium px-3 py-1 rounded-full mb-4">
                    {plan.savings}
                  </div>
                )}
                <div className="text-left">
                  <p className="text-sm font-medium text-foreground mb-3">Включено:</p>
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <feature.icon className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-foreground">{feature.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  asChild
                  className={cn(
                    "w-full",
                    plan.popular 
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/90"
                  )}
                  size="lg"
                >
                  <Link href="#contact">Забронювати</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 max-w-3xl mx-auto">
          <div className="bg-muted/50 rounded-xl p-6 text-center">
            <p className="text-foreground font-medium mb-2">Максимальна місткість: до 6 осіб</p>
            <p className="text-muted-foreground text-sm">
              Доставка о 14:00 у день події. Забираємо о 11:00 наступного дня.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
