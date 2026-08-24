import React, { useState } from 'react';
import { X, Link2, RefreshCw, Database } from 'lucide-react';
import { DEFAULT_CSV_URL } from '../data/defaultStudents';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUrl: string;
  onSaveUrl: (url: string) => void;
  onReload: () => void;
  isLoading: boolean;
  totalStudents: number;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  currentUrl,
  onSaveUrl,
  onReload,
  isLoading,
  totalStudents,
}) => {
  const [urlInput, setUrlInput] = useState(currentUrl);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveUrl(urlInput.trim());
    onClose();
  };

  const handleResetToDemo = () => {
    setUrlInput(DEFAULT_CSV_URL);
    onSaveUrl(DEFAULT_CSV_URL);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div 
        className="bg-[#FAF8F5] border border-[#E5E2DA] w-full max-w-xl rounded-[2rem] shadow-2xl overflow-hidden text-[#2D2D2D]"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between px-6 py-5 bg-white border-b border-[#E5E2DA]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#5A5A40] rounded-xl text-[#F5F2ED]">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-serif font-bold text-[#1A1A1A]">
                Fonte de Dados (URL_CSV)
              </h3>
              <p className="text-xs text-[#8C8C7E]">Planilha Google Sheets publicada como CSV</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#8C8C7E] hover:text-[#1A1A1A] hover:bg-[#F5F2ED] rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label htmlFor="csv-url-input" className="block text-xs font-bold uppercase tracking-widest text-[#5A5A40] mb-2 flex items-center gap-1.5">
              <Link2 className="w-4 h-4 text-[#5A5A40]" />
              <span>URL Pública do CSV do Google Sheets:</span>
            </label>
            <input
              id="csv-url-input"
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://docs.google.com/spreadsheets/d/e/.../pub?output=csv"
              className="w-full px-4 py-3 bg-white border border-[#E5E2DA] rounded-xl text-xs sm:text-sm font-mono text-[#5A5A40] focus:ring-2 focus:ring-[#5A5A40] outline-none"
            />
            <p className="text-xs text-[#8C8C7E] mt-2">
              Colunas obrigatórias: <strong className="text-[#1A1A1A]">NOME ALUNO</strong>, <strong className="text-[#1A1A1A]">MATRICULA</strong>, <strong className="text-[#1A1A1A]">LINK_PDF</strong>.
            </p>
          </div>

          {/* Status info */}
          <div className="p-4 bg-white rounded-xl border border-[#E5E2DA] flex items-center justify-between text-xs sm:text-sm">
            <span className="text-[#8C8C7E]">Registros carregados na sessão:</span>
            <span className="font-bold text-[#5A5A40] font-mono">{totalStudents} alunos</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={handleResetToDemo}
              className="text-xs text-[#5A5A40] hover:text-[#1A1A1A] underline font-medium cursor-pointer"
            >
              Restaurar base demonstrativa padrão
            </button>

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={onReload}
                disabled={isLoading}
                className="flex items-center gap-1.5 px-4 py-2.5 bg-white hover:bg-[#FAF8F5] text-[#5A5A40] border border-[#E5E2DA] text-xs font-semibold rounded-xl transition-colors cursor-pointer shadow-sm"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                <span>Recarregar</span>
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#5A5A40] hover:bg-[#4A4A35] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shadow-sm"
              >
                Salvar URL
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

