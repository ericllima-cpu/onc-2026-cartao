import React, { useState } from 'react';
import { 
  X, 
  Copy, 
  Check, 
  Download, 
  FileCode, 
  Terminal, 
  BookOpen, 
  Sparkles
} from 'lucide-react';
import { STREAMLIT_PYTHON_CODE, REQUIREMENTS_TXT } from '../utils/streamlitCode';

interface PythonCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PythonCodeModal: React.FC<PythonCodeModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'app.py' | 'requirements.txt' | 'tutorial'>('app.py');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentCode = activeTab === 'app.py' ? STREAMLIT_PYTHON_CODE : REQUIREMENTS_TXT;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="bg-[#FAF8F5] border border-[#E5E2DA] w-full max-w-4xl max-h-[90vh] rounded-[2rem] shadow-2xl flex flex-col overflow-hidden text-[#2D2D2D]"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 bg-white border-b border-[#E5E2DA]">
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 bg-[#5A5A40] rounded-xl text-[#F5F2ED]">
              <FileCode className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-serif font-bold text-[#1A1A1A]">
                  Código Streamlit em Python
                </h3>
                <span className="text-[10px] font-bold uppercase tracking-widest bg-[#E8E6DF] text-[#5A5A40] px-2.5 py-0.5 rounded-full">
                  Senior Python
                </span>
              </div>
              <p className="text-xs text-[#8C8C7E]">
                Código completo com Pandas, tratamento de dados, cache e deploy
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#8C8C7E] hover:text-[#1A1A1A] hover:bg-[#F5F2ED] rounded-xl transition-colors cursor-pointer"
            title="Fechar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 bg-[#F5F2ED] border-b border-[#E5E2DA]">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('app.py')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                activeTab === 'app.py'
                  ? 'bg-[#5A5A40] text-white shadow-sm'
                  : 'bg-white text-[#5A5A40] border border-[#E5E2DA] hover:bg-[#FAF8F5]'
              }`}
            >
              app.py
            </button>
            <button
              onClick={() => setActiveTab('requirements.txt')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                activeTab === 'requirements.txt'
                  ? 'bg-[#5A5A40] text-white shadow-sm'
                  : 'bg-white text-[#5A5A40] border border-[#E5E2DA] hover:bg-[#FAF8F5]'
              }`}
            >
              requirements.txt
            </button>
            <button
              onClick={() => setActiveTab('tutorial')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'tutorial'
                  ? 'bg-[#5A5A40] text-white shadow-sm'
                  : 'bg-white text-[#5A5A40] border border-[#E5E2DA] hover:bg-[#FAF8F5]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Instruções de Execução</span>
            </button>
          </div>

          {activeTab !== 'tutorial' && (
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-[#FAF8F5] border border-[#E5E2DA] rounded-xl text-xs font-medium text-[#5A5A40] transition-colors cursor-pointer shadow-sm"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#8C8C7E]" />}
                <span>{copied ? 'Copiado!' : 'Copiar Código'}</span>
              </button>

              <button
                onClick={() => handleDownload(activeTab, currentCode)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#1A1A1A] hover:bg-black text-[#F5F2ED] rounded-xl text-xs font-semibold transition-colors cursor-pointer shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Baixar {activeTab}</span>
              </button>
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 bg-[#1A1A1A] text-[#F5F2ED] font-mono text-xs sm:text-sm">
          {activeTab === 'tutorial' ? (
            <div className="font-sans text-[#F5F2ED] space-y-5 text-sm">
              <div className="p-4 bg-[#2D2D2D] border border-[#3E3E3E] rounded-2xl space-y-2">
                <h4 className="font-bold text-[#E8E6DF] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Destaques da Implementação Sênior:</span>
                </h4>
                <ul className="list-disc list-inside space-y-1.5 text-slate-300 text-xs sm:text-sm">
                  <li><strong>@st.cache_data(ttl=600):</strong> Otimiza requisições com cache inteligente de 10 minutos.</li>
                  <li><strong>dtype=str & .astype(str).str.strip():</strong> Trata a coluna MATRICULA estritamente como texto, evitando erros de ponto flutuante (ex: 20260101.0).</li>
                  <li><strong>try/except com urllib.error.URLError:</strong> Proteção contra falhas de conexão à planilha pública.</li>
                  <li><strong>st.link_button:</strong> Botão proeminente que abre o arquivo PDF diretamente no Google Drive.</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-white text-base flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span>Como Executar Localmente</span>
                </h4>
                <ol className="list-decimal list-inside space-y-2 text-slate-300 pl-2">
                  <li>Instale os pacotes necessários:
                    <pre className="mt-1.5 p-3 bg-[#111111] rounded-xl text-emerald-300 font-mono text-xs overflow-x-auto border border-white/10">
                      pip install streamlit pandas
                    </pre>
                  </li>
                  <li>Salve o código como <code className="text-amber-300 font-mono">app.py</code>.</li>
                  <li>Execute no terminal:
                    <pre className="mt-1.5 p-3 bg-[#111111] rounded-xl text-emerald-300 font-mono text-xs overflow-x-auto border border-white/10">
                      streamlit run app.py
                    </pre>
                  </li>
                </ol>
              </div>
            </div>
          ) : (
            <pre className="text-slate-200 overflow-x-auto whitespace-pre leading-relaxed font-mono">
              <code>{currentCode}</code>
            </pre>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-white border-t border-[#E5E2DA] flex items-center justify-between text-xs text-[#8C8C7E]">
          <span>Compatível com Streamlit 1.35+ • Pandas 2.2+ • PEP8</span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#5A5A40] hover:bg-[#4A4A35] text-white font-medium rounded-xl transition-colors cursor-pointer shadow-sm"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

