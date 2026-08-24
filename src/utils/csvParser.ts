import { Student, SheetParseResult } from '../types';
import { SAMPLE_STUDENTS } from '../data/defaultStudents';

/**
 * Parses raw CSV text into a structured list of Student objects
 */
export function parseCSV(csvText: string): Student[] {
  const lines = csvText.split(/\r?\n/).filter(line => line.trim().length > 0);
  if (lines.length < 2) return [];

  // Parse header line
  const headerLine = lines[0];
  const headers = parseCSVLine(headerLine).map(h => normalizeHeader(h));

  const nomeIndex = headers.findIndex(h => h.includes('NOME') || h.includes('ALUNO'));
  const matriculaIndex = headers.findIndex(h => h.includes('MATRICULA') || h.includes('MAT') || h.includes('INSCRICAO'));
  const linkIndex = headers.findIndex(h => h.includes('LINK') || h.includes('PDF') || h.includes('DRIVE') || h.includes('URL'));

  if (nomeIndex === -1 || matriculaIndex === -1) {
    throw new Error("Colunas obrigatórias 'NOME ALUNO' ou 'MATRICULA' não foram encontradas no CSV.");
  }

  const students: Student[] = [];

  for (let i = 1; i < lines.length; i++) {
    const rawCols = parseCSVLine(lines[i]);
    if (rawCols.length <= Math.max(nomeIndex, matriculaIndex)) continue;

    const nomeRaw = rawCols[nomeIndex] || '';
    const matriculaRaw = rawCols[matriculaIndex] || '';
    const linkRaw = linkIndex !== -1 ? (rawCols[linkIndex] || '') : '';

    const cleanedMatricula = String(matriculaRaw).trim().replace(/\.0$/, '');
    const cleanedNome = String(nomeRaw).trim().toUpperCase();
    const cleanedLink = String(linkRaw).trim();

    if (cleanedMatricula && cleanedNome) {
      students.push({
        nomeAluno: cleanedNome,
        matricula: cleanedMatricula,
        linkPdf: cleanedLink || '#'
      });
    }
  }

  return students;
}

function normalizeHeader(header: string): string {
  return header
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove accents
    .replace(/[^A-Z0-9_]/g, '_')
    .trim();
}

function parseCSVLine(text: string): string[] {
  const result: string[] = [];
  let cur = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"' || char === "'") {
      if (inQuotes && nextChar === char) {
        cur += char;
        i++; // skip escaped quote
      } else {
        inQuotes = !inQuotes;
      }
    } else if ((char === ',' || char === ';') && !inQuotes) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += char;
    }
  }
  result.push(cur.trim());
  return result;
}

/**
 * Fetch CSV from Google Sheets or custom URL with fallback
 */
export async function fetchStudentsData(urlCsv: string): Promise<SheetParseResult> {
  if (!urlCsv || urlCsv.trim() === '' || urlCsv.includes('EXAMPLE')) {
    return {
      students: SAMPLE_STUDENTS,
      error: null,
      timestamp: new Date(),
      source: 'fallback'
    };
  }

  try {
    // Try direct fetch
    let response = await fetch(urlCsv);
    if (!response.ok) {
      // Try CORS proxy if direct fetch fails
      const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(urlCsv)}`;
      response = await fetch(proxyUrl);
    }

    if (!response.ok) {
      throw new Error(`Servidor retornou status HTTP ${response.status}`);
    }

    const csvText = await response.text();
    const parsedStudents = parseCSV(csvText);

    if (parsedStudents.length === 0) {
      throw new Error("A planilha foi baixada, porém nenhuma linha válida com 'NOME ALUNO' e 'MATRICULA' foi identificada.");
    }

    return {
      students: parsedStudents,
      error: null,
      timestamp: new Date(),
      source: 'google_sheets'
    };
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : 'Falha desconhecida ao conectar ao Google Sheets';
    return {
      students: SAMPLE_STUDENTS, // fallback for reliable UX
      error: `Não foi possível carregar a URL em tempo real (${errorMessage}). Dados de demonstração carregados como contingência.`,
      timestamp: new Date(),
      source: 'fallback'
    };
  }
}
