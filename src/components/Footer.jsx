import React from 'react';
import { Zap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-zinc-900 py-12 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-emerald-400 flex items-center justify-center text-zinc-950 font-bold">
            <Zap className="w-4 h-4 fill-current" />
          </div>
          <span className="font-extrabold text-white tracking-tight">
            VORTEX <span className="text-emerald-400 font-semibold text-xs">GROWTH STUDIO</span>
          </span>
        </div>

        <p className="text-xs text-zinc-500 text-center">
          © {new Date().getFullYear()} Vortex Growth Studio. Todos os direitos reservados.
        </p>

        <div className="flex items-center gap-6 text-xs text-zinc-400">
          <a href="#problema" className="hover:text-white transition-colors">Método</a>
          <a href="#servicos" className="hover:text-white transition-colors">Serviços</a>
          <a href="#planos" className="hover:text-white transition-colors">Planos</a>
        </div>
      </div>
    </footer>
  );
}
