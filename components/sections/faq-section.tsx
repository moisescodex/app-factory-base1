import { WhatsAppButton } from "@/components/whatsapp-button";

export function FAQSection() {
  const faqs = [
    {
      question: "Para quem é essa solução exata?",
      answer: "Recomendado para donos de negócios e especialistas que já fecharam os primeiros projetos ou turmas e agora sentem o teto operacional. Você fatura, mas o caixa e processo patinam.",
    },
    {
      question: "Quanto tempo até o primeiro resultado tangível?",
      answer: "O diagnóstico profundo acontece nos primeiros 7 dias. Com o alinhamento das rotas, nossos parceiros começam a ver as travas sendo soltas nas primeiras semanas.",
    },
    {
      question: "Vou precisar contratar mais gente de imediato?",
      answer: "Pelo contrário. Nosso foco é otimizar o time atual e cortar gorduras tecnológicas. Se houver necessidade, desenharemos um plano enxuto com você.",
    },
    {
      question: "Qual o próximo passo?",
      answer: "Clique no botão abaixo, fale com a equipe e entenda se há um fit técnico e temporal para fecharmos esta parceria agora.",
    }
  ];

  return (
    <section className="w-full py-24 px-6 md:px-12 lg:px-24 bg-white dark:bg-black">
      <div className="max-w-4xl mx-auto space-y-16">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Ainda tem dúvidas? Veja as principais questões abaixo.
          </p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="p-8 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-100 dark:border-zinc-800 transition-colors hover:border-zinc-200 dark:hover:border-zinc-700">
              <h3 className="text-xl font-semibold mb-3 text-zinc-900 dark:text-white">{faq.question}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>

        <div className="pt-12 mt-12 flex flex-col items-center justify-center border-t border-zinc-100 dark:border-zinc-800/80">
          <h3 className="text-2xl font-bold mb-8 text-zinc-900 dark:text-white text-center">
            Pronto para sair da zona operacional com previsibilidade?
          </h3>
          <WhatsAppButton label="Garantir minha Sessão Estratégica" />
        </div>
      </div>
    </section>
  );
}
