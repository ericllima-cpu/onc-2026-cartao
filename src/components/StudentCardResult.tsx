import React, { useEffect } from 'react';
import { 
  CheckCircle2, 
  FileText, 
  ExternalLink, 
  Calendar, 
  MapPin, 
  Clock, 
  ShieldCheck,
  Printer, 
  Info,
  AlertTriangle,
  Download,
  GraduationCap
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Student } from '../types';
import { CTPM_LOGO_URL, CTPM_LOCAL_LOGO } from '../assets/logo';

interface StudentCardResultProps {
  student: Student;
}

export const StudentCardResult: React.FC<StudentCardResultProps> = ({ student }) => {
  useEffect(() => {
    try {
      confetti({
        particleCount: 40,
        spread: 55,
        origin: { y: 0.65 },
        colors: ['#5A5A40', '#8C8C7E', '#1A1A1A', '#E8E6DF']
      });
    } catch {
      // ignore in test/headless
    }
  }, [student.matricula]);

  const hasValidLink = student.linkPdf && student.linkPdf !== '#' && student.linkPdf.startsWith('http');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
      {/* Main Student Card (Natural Tones) */}
      <div className="bg-white rounded-[2.5rem] p-7 sm:p-10 shadow-xl border border-[#E5E2DA] relative overflow-hidden">
        {/* Top Header with Institution Info & Logo */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#F5F2ED] relative z-10">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-[#FAF8F5] p-1 border border-[#E5E2DA] flex items-center justify-center flex-shrink-0 shadow-sm overflow-hidden">
              <img
                src={CTPM_LOGO_URL}
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src !== CTPM_LOCAL_LOGO) {
                    target.src = CTPM_LOCAL_LOGO;
                  }
                }}
                alt="CTPM Argentino Madeira"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#5A5A40] block">
                Colégio Tiradentes da PMMG
              </span>
              <h4 className="text-base sm:text-lg font-serif font-bold text-[#1A1A1A]">
                Unidade Argentino Madeira
              </h4>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="bg-green-100/90 text-green-800 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full inline-flex items-center gap-1.5 border border-green-200">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Matrícula Homologada</span>
            </div>
            <span className="text-xs font-mono font-bold bg-[#F5F5F0] text-[#5A5A40] px-3 py-1 rounded-xl border border-[#E5E2DA]">
              Matrícula: {student.matricula}
            </span>
          </div>
        </div>

        {/* Student Name and Role */}
        <div className="my-8 relative z-10 max-w-xl">
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#8C8C7E] block mb-1">
            Estudante Inscrito(a) • ONC 2026
          </span>
          <h3 className="text-3xl sm:text-4xl font-serif text-[#1A1A1A] leading-tight mb-2">
            {student.nomeAluno}
          </h3>
          <p className="text-sm sm:text-base text-[#8C8C7E] font-medium flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#5A5A40]" />
            <span>{student.serie || 'Ensino Fundamental / Médio'} • {student.fase || '1ª Fase Presencial'}</span>
          </p>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-10 py-6 border-y border-[#F5F2ED] relative z-10">
          <div>
            <p className="text-[10px] uppercase tracking-widest font-bold text-[#8C8C7E] mb-1 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#5A5A40]" />
              <span>Local de Prova & Sala</span>
            </p>
            <p className="font-semibold text-[#1A1A1A] text-base sm:text-lg">
              {student.sala ? `${student.sala} • ` : ''}{student.local || 'CTPM Argentino Madeira'}
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-widest font-bold text-[#8C8C7E] mb-1 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#5A5A40]" />
              <span>Horário de Aplicação</span>
            </p>
            <p className="font-semibold text-[#1A1A1A] text-base sm:text-lg">
              {student.horario || '13:30 às 17:30 (Horário de Brasília)'}
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-widest font-bold text-[#8C8C7E] mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#5A5A40]" />
              <span>Evento & Etapa</span>
            </p>
            <p className="font-semibold text-[#1A1A1A] text-sm sm:text-base">
              Olimpíada Nacional de Ciências 2026
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-widest font-bold text-[#8C8C7E] mb-1 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#5A5A40]" />
              <span>Status da Inscrição</span>
            </p>
            <p className="font-semibold text-emerald-700 text-sm sm:text-base flex items-center gap-1.5">
              <span>Regularmente Homologado(a)</span>
            </p>
          </div>
        </div>

        {/* Primary Action Button */}
        <div className="space-y-4 relative z-10">
          {hasValidLink ? (
            <a
              id="btn-abrir-cartao-pdf"
              href={student.linkPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-3 bg-[#1A1A1A] text-[#F5F2ED] px-8 py-5 rounded-2xl font-semibold hover:bg-black transition-all shadow-xl shadow-black/10 text-base sm:text-lg cursor-pointer"
            >
              <Download className="w-5 h-5 text-[#F5F2ED]" />
              <span>BAIXAR CARTÃO (PDF NO GOOGLE DRIVE)</span>
              <ExternalLink className="w-4 h-4 opacity-70" />
            </a>
          ) : (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-amber-800 flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 flex-shrink-0 text-amber-600" />
              <div className="text-xs sm:text-sm">
                <strong>Link em processamento:</strong> Os dados do aluno estão validados, porém o arquivo PDF no Google Drive está sendo sincronizado pela coordenação do CTPM.
              </div>
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-[#8C8C7E] pt-2 px-1">
            <span>🔗 Arquivo oficial no Google Drive</span>
            <button
              onClick={handlePrint}
              className="hover:text-[#1A1A1A] flex items-center gap-1.5 cursor-pointer transition-colors font-medium"
            >
              <Printer className="w-3.5 h-3.5 text-[#5A5A40]" />
              <span>Imprimir página</span>
            </button>
          </div>
        </div>

        {/* Guidelines Box */}
        <div className="mt-8 pt-6 border-t border-[#F5F2ED] bg-[#FAF8F5] rounded-2xl p-5 border border-[#E5E2DA] relative z-10">
          <div className="flex items-center gap-2 mb-3 text-xs uppercase tracking-widest font-bold text-[#5A5A40]">
            <Info className="w-4 h-4 text-[#5A5A40]" />
            <span>Instruções para o Dia da Prova</span>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-[#5A5A40]">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5A5A40] mt-2 flex-shrink-0" />
              <span>Apresente o <strong>Cartão de Acesso impresso</strong> ou em formato digital no smartphone.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5A5A40] mt-2 flex-shrink-0" />
              <span>Tenha em mãos um <strong>documento oficial de identificação com foto</strong> (RG, Carteira Estudantil ou Passaporte).</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5A5A40] mt-2 flex-shrink-0" />
              <span>Utilize caneta esferográfica de corpo transparente com tinta <strong>azul ou preta</strong>.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5A5A40] mt-2 flex-shrink-0" />
              <span>Chegue ao polo do CTPM com pelo menos <strong>30 minutos de antecedência</strong>.</span>
            </li>
          </ul>
        </div>

        {/* Card Footer */}
        <footer className="pt-6 border-t border-[#F5F2ED] mt-6 flex justify-between items-center text-[10px] text-[#8C8C7E] uppercase tracking-widest">
          <span>CTPM Argentino Madeira • Matrícula: {student.matricula}</span>
          <span>Coordenação ONC / PMMG</span>
        </footer>
      </div>
    </div>
  );
};

