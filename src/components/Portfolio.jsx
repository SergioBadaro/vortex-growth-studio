import React from 'react';
import { ArrowUpRight, TrendingUp } from 'lucide-react';

export default function Portfolio() {
  const cases = [
    {
      niche: 'Clínica Odontológica & Estética',
      client: 'Aura Odonto Prime',
      before: 'Apenas perfil no Instagram com 800 seguidores e agenda ociosa.',
      result: '+142 agendamentos no primeiro mês com Landing Page + Google Ads.',
      metric: '3.8x ROI',
      gradient: 'from-indigo-600/30 via-purple-600/20 to-zinc-900',
    },
    {
      niche: 'Escritório de Advocacia Empresarial',
      client: 'Mendes & Silva Associados',
      before: 'Dependia exclusivamente de indicações boca a boca.',
      result: 'Site institucional de alta autoridade gerando 18 reuniões B2B por semana.',
      metric: '+310% Leads',
      gradient: 'from-emerald-600/30 via-teal-600/20 to-zinc-900',
    },
    {
      niche: 'Arquitetura & Design de Interiores',
      client: 'Studio Nobre Arquitetura',
      before: 'Portfólio espalhado nos destaques do Instagram sem filtro de orçamento.',
      result: 'Vitrine digital interativa com qualificação automática de projetos.',
      metric: 'Ticket +65%',
      gradient: 'from-amber-500/25 via-orange-600/20 to-zinc-900',
    },
  ];

  return (
    <section id="portfolio" className="py-24 bg-zinc-950/60 border-y border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
              Resultados Reais
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Empresas que saíram do zero digital.
            </h2>
          </div>
          <p className="text-zinc-400 max-w-md text-sm sm:text-base">
            Veja como negócios recém-estruturados multiplicaram sua captação de clientes ao unir
            posicionamento profissional e velocidade.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {cases.map((item, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-brand-card border border-zinc-800 overflow-hidden flex flex-col justify-between hover:border-zinc-700 transition-all"
            >
              <div>
                <div className={`h-44 bg-gradient-to-br ${item.gradient} p-6 flex flex-col justify-between border-b border-zinc-800/80`}>
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-zinc-950/70 backdrop-blur-md text-xs font-medium text-zinc-300 border border-zinc-800">
                      {item.niche}
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs border border-emerald-500/30">
                      <TrendingUp className="w-3.5 h-3.5" />
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="text-2xl font-extrabold text-white">{item.client}</h3>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Cenário Inicial
                    </p>
                    <p className="text-sm text-zinc-300 mt-1">{item.before}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                      Transformação Vortex
                    </p>
                    <p className="text-sm text-white font-medium mt-1">{item.result}</p>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6">
                <a
                  href="#diagnostico"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-400 hover:text-indigo-300"
                >
                  Quero um resultado assim
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
