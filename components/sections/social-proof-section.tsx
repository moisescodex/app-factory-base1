import { Quote } from "lucide-react";

export function SocialProofSection() {
  const testimonials = [
    {
      quote: "Depois de patinar por anos tentando estruturar a venda dos nossos infoprodutos, o método nos deu oxigênio. Multiplicamos nossa base de leads sem aumentar o CPA de fato.",
      author: "Carlos E.",
      role: "CEO de EdTech",
    },
    {
      quote: "O diagnóstico no primeiro dia já pagou o investimento inteiro. Estávamos queimando caixa numa equipe de prospecção desalinhada com a entrega.",
      author: "Mariana S.",
      role: "Fundadora, Tech Solutions",
    }
  ];

  return (
    <section className="w-full py-24 px-6 md:px-12 lg:px-24 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-5xl mx-auto space-y-16">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4">
            Resultados Silenciosos e Poderosos
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Quem opera no alto escalão não faz barulho. Mas os resultados aparecem nas planilhas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="flex flex-col p-10 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm relative transition-all duration-300 hover:-translate-y-1">
              <Quote className="w-10 h-10 text-zinc-200 dark:text-zinc-800 absolute top-8 left-8" />
              <blockquote className="text-lg text-zinc-700 dark:text-zinc-300 relative z-10 font-medium leading-relaxed italic mb-8 mt-6">
                "{testimonial.quote}"
              </blockquote>
              <div className="mt-auto">
                <div className="font-semibold text-zinc-900 dark:text-white">
                  {testimonial.author}
                </div>
                <div className="text-sm text-zinc-500 dark:text-zinc-500">
                  {testimonial.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
