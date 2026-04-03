import { Target, TrendingUp, ShieldCheck, Zap } from "lucide-react";

export function BenefitsSection() {
  const benefits = [
    {
      title: "Clareza Estratégica",
      description: "Entenda exatamente de onde vem o seu lead qualificado e como maximizar a conversão eliminando gargalos.",
      icon: Target,
    },
    {
      title: "Execução Rápida",
      description: "Esqueça meses de setup. Implementação das trações focadas nas métricas principais em semanas sem ruídos.",
      icon: Zap,
    },
    {
      title: "Previsibilidade",
      description: "Desenho da máquina de venda estruturada para não depender mais da sorte ou picos isolados de tráfego.",
      icon: TrendingUp,
    },
    {
      title: "Risco Mapeado",
      description: "Acompanhamento cego não existe aqui. Dados em painéis operacionais te dão o poder de pivotar com segurança.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="w-full py-24 px-6 md:px-12 lg:px-24 bg-white dark:bg-black">
      <div className="max-w-6xl mx-auto space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Por que esta é a solução definitiva?
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Nós não vendemos "ideias". Vendemos processos claros, desenhados para a realidade de quem já está faturando.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="flex flex-col items-start text-left p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800/50 hover:border-zinc-200 dark:hover:border-zinc-700 transition-colors">
                <div className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 mb-6 border border-zinc-200 dark:border-zinc-700">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-zinc-900 dark:text-white tracking-tight">
                  {benefit.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
