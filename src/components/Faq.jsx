import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'Minha empresa abriu há pouco tempo. Já vale a pena ter um site?',
      a: 'Com certeza. Para empresas novas, o site é o maior acelerador de confiança que existe. Quando um cliente descobre você no Instagram e pesquisa seu nome no Google, encontrar um site profissional elimina a insegurança de comprar de uma empresa recente.',
    },
    {
      q: 'Eu não tenho textos prontos nem fotos profissionais. Vocês ajudam?',
      a: 'Sim! Nossa equipe realiza uma reunião rápida de briefing (30 minutos) para entender seu negócio e escreve toda a copy (textos persuasivos) orientada para vendas, além de selecionar elementos visuais de alta qualidade.',
    },
    {
      q: 'Qual a diferença entre um site comum e uma Landing Page de Alta Conversão?',
      a: 'Um site comum apenas "mostra quem você é". Uma Landing Page de Alta Conversão é construída com psicologia de vendas: headline magnética, prova social, quebra de objeções e chamadas estratégicas para levar o visitante a pedir orçamento no WhatsApp.',
    },
    {
      q: 'Vou precisar pagar mensalidade para vocês pelo site?',
      a: 'Não! Nos planos Start Digital e Growth Authority o pagamento do desenvolvimento é único. Você terá apenas os custos padrão de registro de domínio (cerca de R$ 40/ano) e hospedagem em seu próprio nome.',
    },
  ];

  return (
    <section id="faq" className="py-24 bg-zinc-950/60 border-t border-zinc-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
            Dúvidas Frequentes
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white">
            Perguntas de quem está dando o próximo passo
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-brand-card border border-zinc-800 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-semibold text-white hover:text-indigo-300 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-zinc-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-indigo-400' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-zinc-400 leading-relaxed border-t border-zinc-800/60 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
