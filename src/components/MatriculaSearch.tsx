import React, { useState, FormEvent } from 'react';
import { Search, Hash, X, Sparkles, ArrowRight } from 'lucide-react';
import { Student } from '../types';

interface MatriculaSearchProps {
  onSearch: (matricula: string) => void;
  sampleStudents: Student[];
  currentQuery: string;
  isSearching: boolean;
}

export const MatriculaSearch: React.FC<MatriculaSearchProps> = ({
  onSearch,
  sampleStudents,
  currentQuery,
  isSearching
}) => {
  const [inputVal, setInputVal] = useState(currentQuery);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const clean = inputVal.trim();
    onSearch(clean);
  };

  const handleClear = () => {
    setInputVal('');
    onSearch('');
  };

  const handleQuickSelect = (matricula: string) => {
    setInputVal(matricula);
    onSearch(matricula);
  };

  return (
    <div className="w-full bg-white rounded-[2rem] border border-[#E5E2DA] p-6 sm:p-8 shadow-sm">
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-[10px] uppercase tracking-widest font-bold text-[#8C8C7E]">
            Número de Matrícula
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif text-[#1A1A1A] font-medium tracking-tight">
          Consultar Cartão
        </h2>
        <p className="text-xs sm:text-sm text-[#8C8C7E] leading-relaxed mt-1">
          Insira os dígitos da sua matrícula sem espaços ou caracteres especiais. Caso não possua o número, consulte a secretaria da sua instituição de ensino.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#8C8C7E]">
            <Search className="w-5 h-5" />
          </div>
          <input
            id="matricula-input"
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Ex: 20260101"
            maxLength={30}
            autoComplete="off"
            className="w-full pl-12 pr-11 py-4 sm:py-5 bg-[#F5F5F0] border-none rounded-2xl text-xl sm:text-2xl font-mono font-bold tracking-wider text-[#5A5A40] placeholder:text-[#8C8C7E]/60 focus:ring-2 focus:ring-[#5A5A40] outline-none transition-all"
          />
          {inputVal && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#8C8C7E] hover:text-[#1A1A1A] cursor-pointer"
              title="Limpar campo"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <button
          id="btn-consultar-matricula"
          type="submit"
          disabled={!inputVal.trim() || isSearching}
          className="w-full flex items-center justify-center gap-3 bg-[#5A5A40] hover:bg-[#4A4A35] disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 sm:py-5 rounded-2xl font-semibold tracking-wide shadow-lg shadow-[#5A5A40]/15 transition-all text-base cursor-pointer"
        >
          <span>BUSCAR ACESSO</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* Quick Test Samples */}
      {sampleStudents.length > 0 && (
        <div className="mt-6 pt-5 border-t border-[#E5E2DA]">
          <div className="flex items-center gap-1.5 text-xs text-[#8C8C7E] font-medium mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-[#5A5A40]" />
            <span>Matrículas de demonstração para teste rápido:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {sampleStudents.slice(0, 4).map((s) => (
              <button
                key={s.matricula}
                type="button"
                onClick={() => handleQuickSelect(s.matricula)}
                className={`text-xs px-3 py-1.5 rounded-xl border font-mono transition-all cursor-pointer ${
                  inputVal.trim() === s.matricula
                    ? 'bg-[#5A5A40] border-[#5A5A40] text-[#F5F2ED] font-bold shadow-sm'
                    : 'bg-[#F5F5F0] border-[#E5E2DA] text-[#5A5A40] hover:bg-[#E8E6DF] hover:border-[#8C8C7E]'
                }`}
              >
                {s.matricula} • {s.nomeAluno.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

