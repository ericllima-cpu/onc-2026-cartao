/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { MatriculaSearch } from './components/MatriculaSearch';
import { StudentCardResult } from './components/StudentCardResult';
import { NotFoundAlert } from './components/NotFoundAlert';
import { PythonCodeModal } from './components/PythonCodeModal';
import { SettingsModal } from './components/SettingsModal';
import { DEFAULT_CSV_URL, SAMPLE_STUDENTS } from './data/defaultStudents';
import { fetchStudentsData } from './utils/csvParser';
import { Student, SheetParseResult } from './types';
import { CTPM_LOGO_URL, CTPM_LOCAL_LOGO } from './assets/logo';
import { 
  RefreshCw, 
  FileCode2, 
  Award,
  Calendar,
  AlertCircle
} from 'lucide-react';

export default function App() {
  const [csvUrl, setCsvUrl] = useState<string>(() => {
    return localStorage.getItem('onc2026_csv_url') || DEFAULT_CSV_URL;
  });
  const [students, setStudents] = useState<Student[]>(SAMPLE_STUDENTS);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState<'google_sheets' | 'fallback' | 'custom_url'>('fallback');
  
  // Search state
  const [searchedMatricula, setSearchedMatricula] = useState<string>('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  // Modals
  const [isPythonModalOpen, setIsPythonModalOpen] = useState<boolean>(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState<boolean>(false);

  // Load CSV data
  const loadData = useCallback(async (url: string) => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const result: SheetParseResult = await fetchStudentsData(url);
      setStudents(result.students);
      setLoadError(result.error);
      setDataSource(result.source);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erro ao processar dados';
      setLoadError(msg);
      setStudents(SAMPLE_STUDENTS);
      setDataSource('fallback');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData(csvUrl);
  }, [csvUrl, loadData]);

  // Handle Search by Matrícula (treats matricula strictly as string comparison after trim)
  const handleSearch = (matriculaQuery: string) => {
    const cleanQuery = matriculaQuery.trim();
    setSearchedMatricula(cleanQuery);

    if (!cleanQuery) {
      setHasSearched(false);
      setSelectedStudent(null);
      return;
    }

    setHasSearched(true);
    // Pandas-equivalent search: df[df['MATRICULA'] == matricula_limpa]
    const found = students.find((s) => {
      const cleanStudentMat = String(s.matricula).trim().replace(/\.0$/, '');
      return cleanStudentMat.toLowerCase() === cleanQuery.toLowerCase();
    });

    setSelectedStudent(found || null);
  };

  const handleSaveUrl = (newUrl: string) => {
    setCsvUrl(newUrl);
    localStorage.setItem('onc2026_csv_url', newUrl);
    loadData(newUrl);
  };

  const handleClearSearch = () => {
    setSearchedMatricula('');
    setSelectedStudent(null);
    setHasSearched(false);
  };

  return (
    <div className="min-h-screen bg-[#F5F2ED] text-[#2D2D2D] flex flex-col font-sans selection:bg-[#5A5A40] selection:text-[#F5F2ED]">
      {/* Header */}
      <Header
        onOpenPythonCode={() => setIsPythonModalOpen(true)}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
        dataSource={dataSource}
        totalLoaded={students.length}
      />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        {/* Banner with Natural Tones Design and CTPM Logo */}
        <div className="bg-white border border-[#E5E2DA] rounded-[2rem] p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
            <div className="w-16 h-16 rounded-2xl bg-[#FAF8F5] p-1.5 border border-[#E5E2DA] flex items-center justify-center flex-shrink-0 shadow-sm overflow-hidden">
              <img
                src={CTPM_LOGO_URL}
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src !== CTPM_LOCAL_LOGO) {
                    target.src = CTPM_LOCAL_LOGO;
                  }
                }}
                alt="Brasão CTPM Argentino Madeira"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-bold text-[#5A5A40] bg-[#E8E6DF] px-3 py-1 rounded-full">
                  <Award className="w-3.5 h-3.5" />
                  CTPM Argentino Madeira
                </span>
                <span className="text-xs text-[#8C8C7E] flex items-center gap-1 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-[#5A5A40]" />
                  ONC 2026 • Provas Oficiais
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-serif font-medium text-[#1A1A1A]">
                Emissão e Validação de Cartões de Acesso
              </h2>
              <p className="text-xs sm:text-sm text-[#8C8C7E] max-w-2xl leading-relaxed">
                Consulte sua inscrição oficial na Olimpíada Nacional de Ciências. Localize seu polo no CTPM, número de sala e acesse o arquivo PDF no Google Drive.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsPythonModalOpen(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FAF8F5] hover:bg-[#F5F2ED] border border-[#E5E2DA] text-xs font-semibold text-[#5A5A40] transition-all flex-shrink-0 cursor-pointer shadow-sm self-stretch sm:self-auto justify-center"
          >
            <FileCode2 className="w-4 h-4 text-[#5A5A40]" />
            <span>Código Streamlit</span>
          </button>
        </div>

        {/* Load Error Alert (if connection fails) */}
        {loadError && (
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-amber-900 flex items-start gap-3 text-xs sm:text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-amber-700 mt-0.5" />
            <div className="flex-1">
              <strong className="font-semibold block mb-0.5">Aviso de Sincronização:</strong>
              <span>{loadError}</span>
            </div>
            <button
              onClick={() => loadData(csvUrl)}
              className="px-3 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Tentar Novamente</span>
            </button>
          </div>
        )}

        {/* Search Component */}
        <MatriculaSearch
          onSearch={handleSearch}
          sampleStudents={SAMPLE_STUDENTS}
          currentQuery={searchedMatricula}
          isSearching={isLoading}
        />

        {/* Dynamic Display Area: Results or Initial State */}
        {hasSearched ? (
          selectedStudent ? (
            <StudentCardResult student={selectedStudent} />
          ) : (
            <NotFoundAlert
              searchedMatricula={searchedMatricula}
              onClear={handleClearSearch}
            />
          )
        ) : (
          /* Initial Welcome / Instructions Card */
          <div className="bg-white/90 border border-[#E5E2DA] rounded-[2.5rem] p-8 sm:p-12 text-center space-y-5 shadow-sm">
            <div className="w-20 h-20 rounded-2xl bg-[#FAF8F5] p-2 border border-[#E5E2DA] mx-auto flex items-center justify-center shadow-sm overflow-hidden">
              <img
                src={CTPM_LOGO_URL}
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src !== CTPM_LOCAL_LOGO) {
                    target.src = CTPM_LOCAL_LOGO;
                  }
                }}
                alt="Brasão CTPM Argentino Madeira"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="max-w-md mx-auto space-y-2">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#5A5A40] bg-[#E8E6DF] px-3 py-1 rounded-full inline-block">
                Colégio Tiradentes da PMMG
              </span>
              <h3 className="text-xl sm:text-2xl font-serif text-[#1A1A1A] font-medium">
                Consulta de Cartão de Acesso
              </h3>
              <p className="text-xs sm:text-sm text-[#8C8C7E] leading-relaxed">
                Digite o número da sua matrícula escolar do CTPM no campo acima ou selecione uma das matrículas de teste rápido para visualizar seu local de prova e acessar o PDF no Google Drive.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full bg-[#FAF8F5] border-t border-[#E5E2DA] py-8 px-4 text-center text-xs text-[#8C8C7E]">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 CTPM Argentino Madeira • Olimpíada Nacional de Ciências (ONC)</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsPythonModalOpen(true)}
              className="hover:text-[#1A1A1A] underline transition-colors cursor-pointer"
            >
              Código Streamlit (app.py)
            </button>
            <span>•</span>
            <button
              onClick={() => setIsSettingsModalOpen(true)}
              className="hover:text-[#1A1A1A] underline transition-colors cursor-pointer"
            >
              Configurar Google Sheets
            </button>
          </div>
        </div>
      </footer>

      {/* Python Streamlit Code Modal */}
      <PythonCodeModal
        isOpen={isPythonModalOpen}
        onClose={() => setIsPythonModalOpen(false)}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        currentUrl={csvUrl}
        onSaveUrl={handleSaveUrl}
        onReload={() => loadData(csvUrl)}
        isLoading={isLoading}
        totalStudents={students.length}
      />
    </div>
  );
}

