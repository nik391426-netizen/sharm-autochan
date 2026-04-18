import { CalendarDays, Truck, Sparkles, Clock } from "lucide-react"

const steps = [
  {
    icon: CalendarDays,
    title: "Забронюйте",
    description: "Залиште заявку або зателефонуйте нам",
  },
  {
    icon: Truck,
    title: "Доставка о 14:00",
    description: "Привозимо та встановлюємо чан у вказаному місці",
  },
  {
    icon: Sparkles,
    title: "Насолоджуйтесь",
    description: "Гідромасаж, піна, аромати — все для вашого релаксу",
  },
  {
    icon: Clock,
    title: "Забираємо о 11:00",
    description: "Наступного дня ми все прибираємо та забираємо",
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 md:py-28 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Як це працює?
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Всього 4 прості кроки до незабутнього відпочинку
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative text-center">
              {/* Step Number */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-accent text-accent-foreground font-bold text-sm flex items-center justify-center">
                {index + 1}
              </div>
              
              {/* Icon */}
              <div className="w-20 h-20 rounded-full bg-primary-foreground/10 flex items-center justify-center mx-auto mb-6 mt-4">
                <step.icon className="w-10 h-10 text-primary-foreground" />
              </div>
              
              {/* Content */}
              <h3 className="font-serif text-xl font-semibold mb-3">
                {step.title}
              </h3>
              <p className="text-primary-foreground/80 leading-relaxed">
                {step.description}
              </p>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-[60%] w-[80%] border-t-2 border-dashed border-primary-foreground/30" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-primary-foreground/70 text-sm">
            Всі деталі можна узгодити з адміністратором
          </p>
        </div>
      </div>
    </section>
  )
}
