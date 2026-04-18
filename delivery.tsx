import { MapPin, Truck, Clock, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const deliveryInfo = [
  {
    icon: MapPin,
    title: "Локація",
    description: "Яворів, Львівська область",
  },
  {
    icon: Truck,
    title: "Безкоштовна доставка",
    description: "В радіусі 10 км від Яворова",
  },
  {
    icon: Clock,
    title: "Час",
    description: "Доставка о 14:00, забираємо о 11:00",
  },
  {
    icon: Users,
    title: "Місткість",
    description: "Максимум 6 осіб",
  },
]

export function Delivery() {
  return (
    <section id="delivery" className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Доставка
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Привеземо чан туди, де вам зручно відпочивати
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {deliveryInfo.map((item, index) => (
            <Card
              key={index}
              className="bg-card border-0 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
          <Card className="bg-card border-primary/20">
            <CardContent className="p-8">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-6 text-center">
                Вартість доставки
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-primary/5 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">0 грн</div>
                  <p className="text-foreground font-medium">До 10 км від Яворова</p>
                  <p className="text-muted-foreground text-sm mt-1">Безкоштовна доставка</p>
                </div>
                <div className="bg-accent/10 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">8 грн/км</div>
                  <p className="text-foreground font-medium">Понад 10 км</p>
                  <p className="text-muted-foreground text-sm mt-1">За кожен додатковий кілометр</p>
                </div>
              </div>
              <p className="text-center text-muted-foreground text-sm mt-6">
                Всі деталі можна узгодити з адміністратором
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
