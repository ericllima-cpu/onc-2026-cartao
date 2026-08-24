import { Student } from '../types';

export const DEFAULT_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTq9Z_EXAMPLE_ONC2026_CARTAO_ACESSO/pub?output=csv";

export const SAMPLE_STUDENTS: Student[] = [
  {
    nomeAluno: "GABRIELA SILVEIRA SANTOS",
    matricula: "20260101",
    linkPdf: "https://drive.google.com/file/d/1A2B3C4D5E6F7G8H9I0J-SAMPLE-PDF-ONC-2026/view?usp=sharing",
    serie: "9º Ano do Ensino Fundamental",
    fase: "1ª Fase - Presencial",
    sala: "Sala 14 - Bloco B",
    horario: "13:30 às 17:30 (Horário de Brasília)",
    local: "CTPM Argentino Madeira"
  },
  {
    nomeAluno: "LUCAS MENDONÇA DE OLIVEIRA",
    matricula: "20260102",
    linkPdf: "https://drive.google.com/file/d/1B2C3D4E5F6G7H8I9J0K-SAMPLE-PDF-ONC-2026/view?usp=sharing",
    serie: "1ª Série do Ensino Médio",
    fase: "1ª Fase - Presencial",
    sala: "Sala 08 - Bloco A",
    horario: "13:30 às 17:30 (Horário de Brasília)",
    local: "CTPM Argentino Madeira"
  },
  {
    nomeAluno: "BEATRIZ ALENCAR COELHO",
    matricula: "20260103",
    linkPdf: "https://drive.google.com/file/d/1C2D3E4F5G6H7I8J9K0L-SAMPLE-PDF-ONC-2026/view?usp=sharing",
    serie: "2ª Série do Ensino Médio",
    fase: "1ª Fase - Presencial",
    sala: "Laboratório 02 - Bloco C",
    horario: "13:30 às 17:30 (Horário de Brasília)",
    local: "CTPM Argentino Madeira"
  },
  {
    nomeAluno: "MATHEUS HENRIQUE FERREIRA",
    matricula: "20260104",
    linkPdf: "https://drive.google.com/file/d/1D2E3F4G5H6I7J8K9L0M-SAMPLE-PDF-ONC-2026/view?usp=sharing",
    serie: "3ª Série do Ensino Médio",
    fase: "1ª Fase - Presencial",
    sala: "Auditório Principal",
    horario: "13:30 às 17:30 (Horário de Brasília)",
    local: "CTPM Argentino Madeira"
  },
  {
    nomeAluno: "SOPHIA MARTINS DE ANDRADE",
    matricula: "20260105",
    linkPdf: "https://drive.google.com/file/d/1E2F3G4H5I6J7K8L9M0N-SAMPLE-PDF-ONC-2026/view?usp=sharing",
    serie: "8º Ano do Ensino Fundamental",
    fase: "1ª Fase - Presencial",
    sala: "Sala 03 - Bloco A",
    horario: "13:30 às 17:30 (Horário de Brasília)",
    local: "CTPM Argentino Madeira"
  }
];

export const SAMPLE_CSV_RAW = `NOME ALUNO,MATRICULA,LINK_PDF
GABRIELA SILVEIRA SANTOS,20260101,https://drive.google.com/file/d/1A2B3C4D5E6F7G8H9I0J-SAMPLE-PDF-ONC-2026/view?usp=sharing
LUCAS MENDONÇA DE OLIVEIRA,20260102,https://drive.google.com/file/d/1B2C3D4E5F6G7H8I9J0K-SAMPLE-PDF-ONC-2026/view?usp=sharing
BEATRIZ ALENCAR COELHO,20260103,https://drive.google.com/file/d/1C2D3E4F5G6H7I8J9K0L-SAMPLE-PDF-ONC-2026/view?usp=sharing
MATHEUS HENRIQUE FERREIRA,20260104,https://drive.google.com/file/d/1D2E3F4G5H6I7J8K9L0M-SAMPLE-PDF-ONC-2026/view?usp=sharing
SOPHIA MARTINS DE ANDRADE,20260105,https://drive.google.com/file/d/1E2F3G4H5I6J7K8L9M0N-SAMPLE-PDF-ONC-2026/view?usp=sharing`;
