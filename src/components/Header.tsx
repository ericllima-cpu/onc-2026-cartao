import React from 'react';
import { FileCode2, Settings, Sparkles, CheckCircle2 } from 'lucide-react';
import { CTPM_LOGO_URL, CTPM_LOCAL_LOGO } from '../assets/logo';

interface HeaderProps {
  onOpenPythonCode: () => void;
  onOpenSettings: () => void;
  dataSource: 'google_sheets' | 'fallback' | 'custom_url';
  totalLoaded: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenPythonCode,
  onOpenSettings,
  dataSource,
  totalLoaded,
}) => {
  return (
    <header className="w-full bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E5E2DA] text-[#2D2D2D] py-4 px-4 sm:px-8 sticky top-0 z-30 transition-all">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo & Title */}
        <div className="flex items-center gap-4 text-center md:text-left">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-1 shadow-sm border border-[#E5E2DA] flex items-center justify-center flex-shrink-0 overflow-hidden">
            <img
              src={CTPM_LOGO_URL}
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src !== CTPM_LOCAL_LOGO) {
                  target.src = CTPM_LOCAL_LOGO;
                }
              }}
              alt="Logo CTPM Argentino Madeira"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <div className="flex items-center gap-2.5 justify-center md:justify-start mb-1">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#5A5A40] bg-[#E8E6DF] px-2.5 py-0.5 rounded-full">
                CTPM • Argentino Madeira
              </span>
              <span className="text-xs text-[#8C8C7E] font-medium flex items-center gap-1.5 bg-white/80 px-2.5 py-0.5 rounded-full border border-[#E5E2DA]">
                {dataSource === 'google_sheets' ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Planilha Conectada ({totalLoaded} alunos)</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>Base Demonstrativa ({totalLoaded} cartões)</span>
                  </>
                )}
              </span>
            </div>
            <div className="flex items-baseline gap-2 justify-center md:justify-start">
              <h1 className="text-2xl sm:text-3xl font-serif italic font-bold tracking-tight text-[#1A1A1A]">
                ONC 2026
              </h1>
              <span className="text-sm font-medium text-[#8C8C7E] hidden sm:inline">
                • Cartão de Acesso • Olimpíada Nacional de Ciências
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            id="btn-ver-codigo-python"
            onClick={onOpenPythonCode}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-white hover:bg-[#F5F2ED] text-[#5A5A40] border border-[#E5E2DA] shadow-sm hover:border-[#5A5A40]/40 transition-all cursor-pointer"
            title="Ver código Python Streamlit completo"
          >
            <FileCode2 className="w-4 h-4 text-[#5A5A40]" />
            <span>Código Streamlit (Python)</span>
          </button>

          <button
            id="btn-config-sheets"
            onClick={onOpenSettings}
            className="p-2.5 rounded-xl text-[#8C8C7E] hover:text-[#1A1A1A] bg-white hover:bg-[#F5F2ED] border border-[#E5E2DA] transition-all cursor-pointer"
            title="Configurar URL do Google Sheets"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

