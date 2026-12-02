import React from 'react';
import { XCircle, CheckCircle2, Instagram, Globe } from 'lucide-react';

export default function ComparisonSection() {
  const onlyInsta = [
    'Você constrói audiência em um terreno alugado (algoritmo muda toda semana).',
    'Clientes que pesquisam seu serviço no Google encontram apenas seus concorrentes.',
    'Falta de credibilidade para fechar contratos maiores ou atender clientes exigentes.',
    'Dificuldade para explicar todos os serviços e preços sem perder tempo no Direct.',
    'Impossível rastrear corretamente campanhas avançadas de Google Ads e Meta Pixel.',
  ];

  const withSite = [
    'Ativo digital 100% seu, disponível 24h por dia como seu melhor vendedor.',
    'Apareça nas primeiras posições do Google quando alguém buscar o que você vende.',
    'Autoridade imediata: transmite profissionalismo e solidez mesmo para empresas novas.',
    'Página estruturada com quebra de objeções, depoimentos e botão direto para o WhatsApp.',
    'Pronto para escalar com Google Ads, Meta Ads e métricas reais de conversão.',
  ];

  return (
    <section id="problema" className="py-24 bg-zinc-950/60 border-y border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
            O Próximo Nível do Seu Negócio
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Por que depender só do Instagram limita o seu faturamento?
          </h2>
          <p className="mt-4 text-zinc-400 text-lg">
            O Instagram é excelente para gerar desejo, mas é péssimo para organizar informações e
            capturar quem já está pronto para comprar agora.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card Apenas Instagram */}
          <div className="rounded-3xl bg-zinc-900/50 border border-zinc-800 p-8 sm:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                <Instagram className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Empresa só com Instagram</h3>
                <p className="text-sm text-zinc-400">Crescimento lento e dependente de postagens</p>
              </div>
            </div>

            <ul className="space-y-4">
              {onlyInsta.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-zinc-300 text-sm sm:text-base">
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card Instagram + Site Estratégico */}
          <div className="rounded-3xl bg-gradient-to-b from-indigo-950/40 to-zinc-900/90 border border-indigo-500/40 p-8 sm:p-10 relative shadow-2xl shadow-indigo-950/20">
            <div className="absolute -top-3.5 right-8 px-3.5 py-1 rounded-full bg-emerald-500 text-zinc-950 font-bold text-xs uppercase tracking-wider">
              Ecossistema Validado
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Instagram + Site de Alta Conversão</h3>
                <p className="text-sm text-emerald-400">Máquina previsível de aquisição de clientes</p>
              </div>
            </div>

            <ul className="space-y-4">
              {withSite.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-zinc-100 text-sm sm:text-base">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
