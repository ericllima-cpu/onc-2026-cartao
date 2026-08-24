import React from 'react';
import { AlertCircle, HelpCircle, Mail, ArrowLeft } from 'lucide-react';

interface NotFoundAlertProps {
  searchedMatricula: string;
  onClear: () => void;
}

export const NotFoundAlert: React.FC<NotFoundAlertProps> = ({
  searchedMatricula,
  onClear,
}) => {
  return (
    <div className="w-full bg-white border border-[#E5E2DA] rounded-[2rem] p-6 sm:p-8 shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-2xl bg-[#F5F5F0] text-[#5A5A40] border border-[#E5E2DA] flex-shrink-0">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] font-bold uppercase tracking-widest text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
              Aviso de Consulta
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif text-[#1A1A1A] mb-1">
            Matrícula &quot;<span className="font-mono text-[#5A5A40] font-bold">{searchedMatricula}</span>&quot; não foi localizada.
          </h3>
          <p className="text-xs sm:text-sm text-[#8C8C7E] mb-5 leading-relaxed">
            Não encontramos nenhum registro associado a este código numérico na base oficial da Olimpíada Nacional de Ciências 2026.
          </p>

          {/* Steps to solve */}
          <div className="p-5 bg-[#FAF8F5] rounded-2xl border border-[#E5E2DA] space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#5A5A40] flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-[#5A5A40]" />
              <span>O que você deve verificar:</span>
            </h4>
            <ul className="text-xs sm:text-sm text-[#5A5A40] space-y-2.5">
              <li className="flex items-start gap-2">
                <span className="font-bold text-[#8C8C7E]">1.</span>
                <span>
                  <strong>Revise a digitação:</strong> Certifique-se de inserir apenas os dígitos numéricos, sem espaços, pontos, traços ou letras.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-[#8C8C7E]">2.</span>
                <span>
                  <strong>Confirme seu comprovante:</strong> Verifique o número de inscrição homologado no comprovante fornecido pela sua escola.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-[#8C8C7E]">3.</span>
                <span>
                  <strong>Procure a Coordenação:</strong> Caso você tenha certeza de que está inscrito na ONC 2026, procure a <strong>Coordenação Pedagógica</strong> ou o professor responsável por Ciências na sua instituição.
                </span>
              </li>
            </ul>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#F5F2ED]">
            <button
              onClick={onClear}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#5A5A40] hover:bg-[#4A4A35] text-white text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer shadow-sm"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Tentar outro número</span>
            </button>

            <div className="flex items-center gap-4 text-xs text-[#8C8C7E]">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-[#5A5A40]" />
                <span>suporte@onciencias.org</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

