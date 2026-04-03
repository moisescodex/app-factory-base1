import { WhatsAppButton } from "@/components/whatsapp-button";

export function HeroSection() {
  return (
    <section className="w-full pt-32 pb-24 px-6 md:px-12 lg:px-24 flex flex-col items-center justify-center text-center bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="inline-flex items-center rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-300">
          Acesso Restrito para Empresários e Especialistas
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight text-zinc-900 dark:text-white leading-tight">
          O Próximo Nível do Seu Negócio Começa Aqui.
        </h1>
        
        <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          Sem falsas promessas, sem rodeios. Descubra a metodologia estruturada para quem já tem tração e precisa de previsibilidade de caixa sem sacrificar a operação.
        </p>

        <div className="pt-8 flex flex-col items-center justify-center space-y-4">
          <WhatsAppButton label="Quero Falar com um Especialista" />
          <p className="text-sm text-zinc-500 dark:text-zinc-500">
            * Atendimento restrito para otimização de qualidade.
          </p>
        </div>
      </div>
    </section>
  );
}
