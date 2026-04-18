import { AlertTriangle, Leaf, ShieldCheck } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function Rules() {
  return (
    <section id="rules" className="py-20 md:py-28 bg-secondary/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Важливо знати
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Правила користування для вашої безпеки та комфорту
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="bg-card border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6 text-destructive" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                    Відповідальність за обладнання
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Технічне обладнання є дорогим. У разі пошкодження клієнт несе повну вартість ремонту або заміни деталей.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Leaf className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                    Використання трав та гілочок
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Ялинові гілки, цитруси та трави можна використовувати <strong>тільки для фото</strong>. Для отримання аромату під час гідромасажу — використовуйте спеціальні мішечки (надаємо). <strong>Не кидайте трави у воду при ввімкненому гідромасажі!</strong>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 max-w-4xl mx-auto">
          <Card className="bg-accent/10 border-accent/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5 text-accent-foreground" />
                </div>
                <p className="text-foreground text-sm">
                  <strong>Порада:</strong> Якщо хочете красиві фото з ялиновими гілками чи квітами — зробіть їх спочатку, а потім увімкніть гідромасаж для релаксу. Так і фото вийдуть чудові, і форсунки залишаться цілими!
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
