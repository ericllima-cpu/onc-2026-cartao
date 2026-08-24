export interface Student {
  nomeAluno: string;
  matricula: string;
  linkPdf: string;
  serie?: string;
  fase?: string;
  sala?: string;
  horario?: string;
  local?: string;
}

export interface SheetParseResult {
  students: Student[];
  error: string | null;
  timestamp: Date;
  source: 'google_sheets' | 'fallback' | 'custom_url';
}

export interface AppConfig {
  urlCsv: string;
  schoolName: string;
  editionYear: string;
  supportEmail: string;
  supportPhone: string;
}
