export const STREAMLIT_PYTHON_CODE = `# ==============================================================================
# ONC 2026 - Consulta de Cartões de Acesso (Olimpíada Nacional de Ciências)
# Desenvolvido com Streamlit + Pandas por Especialista Python Sênior
# ==============================================================================

import streamlit as st
import pandas as pd
import urllib.error
import re

# 1. Configuração da Página do Streamlit (Clean, Moderna e Responsiva)
st.set_page_config(
    page_title="ONC 2026 - Cartão de Acesso",
    page_icon="🔬",
    layout="centered",
    initial_sidebar_state="collapsed"
)

# 2. Injeção de CSS Customizado para Design Moderno, Mobile-First e Clean
st.markdown("""
<style>
    /* Estilização Geral */
    .stApp {
        background: linear-gradient(180deg, #0d1b2a 0%, #1b263b 100%);
        color: #f8fafc;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    
    /* Card do Cabeçalho */
    .header-card {
        background: rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 16px;
        padding: 24px;
        text-align: center;
        margin-bottom: 24px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    }
    
    .header-title {
        color: #38bdf8;
        font-size: 26px;
        font-weight: 800;
        letter-spacing: -0.5px;
        margin-bottom: 6px;
    }
    
    .header-subtitle {
        color: #94a3b8;
        font-size: 14px;
        margin-bottom: 0;
    }
    
    /* Botão em Destaque */
    div.stLinkButton > a {
        background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%) !important;
        color: #ffffff !important;
        font-weight: 700 !important;
        font-size: 16px !important;
        border-radius: 12px !important;
        padding: 14px 24px !important;
        border: none !important;
        box-shadow: 0 4px 15px rgba(2, 132, 199, 0.4) !important;
        transition: all 0.2s ease-in-out !important;
        text-align: center !important;
        width: 100% !important;
        display: block !important;
    }
    
    div.stLinkButton > a:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(2, 132, 199, 0.6) !important;
        background: linear-gradient(135deg, #0369a1 0%, #075985 100%) !important;
    }
    
    /* Input customizado */
    .stTextInput input {
        border-radius: 10px;
        padding: 12px;
        font-size: 16px;
        text-align: center;
        font-weight: 600;
        letter-spacing: 1px;
    }
</style>
""", unsafe_allow_html=True)

# 3. URL Pública da Planilha Google Sheets exportada como CSV
# Exemplo de formato: "https://docs.google.com/spreadsheets/d/e/SEU_ID/pub?output=csv"
URL_CSV = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTq9Z_EXAMPLE_ONC2026_CARTAO_ACESSO/pub?output=csv"


@st.cache_data(ttl=600, show_spinner=False)
def carregar_dados_onc(url: str) -> pd.DataFrame:
    """
    Carrega o CSV público do Google Sheets com cache de 10 minutos.
    Garante tratamento de exceções para evitar que erros de rede quebrem a aplicação.
    Trata a coluna MATRICULA explicitamente como String (texto).
    """
    try:
        # Lê o CSV garantindo que MATRICULA seja tratada nativamente como String
        df = pd.read_csv(
            url,
            dtype=str,
            keep_default_na=False,
            na_values=["", "#N/A", "N/A"]
        )
        
        # Normalização de nomes de colunas (remove espaços e padroniza para maiúsculas)
        df.columns = [re.sub(r'\\s+', ' ', str(col)).strip().upper() for col in df.columns]
        
        # Validação das colunas obrigatórias
        colunas_esperadas = ["NOME ALUNO", "MATRICULA", "LINK_PDF"]
        for col in colunas_esperadas:
            if col not in df.columns:
                # Tenta mapear variações comuns caso haja pequenos desvios no cabeçalho
                alternativas = {
                    "NOME ALUNO": ["NOME", "ALUNO", "NOME COMPLETO"],
                    "MATRICULA": ["MATRÍCULA", "MAT", "INSCRICAO", "INSCRIÇÃO"],
                    "LINK_PDF": ["LINK", "PDF", "CARTAO", "URL"]
                }
                for alt in alternativas.get(col, []):
                    if alt in df.columns:
                        df.rename(columns={alt: col}, inplace=True)
                        break
        
        # Tratamento da coluna MATRICULA: remove espaços em branco e caracteres invisíveis
        if "MATRICULA" in df.columns:
            df["MATRICULA"] = df["MATRICULA"].astype(str).str.strip().str.replace(r'\\.0$', '', regex=True)
        
        # Tratamento da coluna NOME ALUNO
        if "NOME ALUNO" in df.columns:
            df["NOME ALUNO"] = df["NOME ALUNO"].astype(str).str.strip().str.upper()
            
        # Tratamento do LINK_PDF
        if "LINK_PDF" in df.columns:
            df["LINK_PDF"] = df["LINK_PDF"].astype(str).str.strip()
            
        return df

    except urllib.error.URLError as e:
        raise ConnectionError(f"Erro de conexão com o Google Sheets: {e.reason}")
    except Exception as e:
        raise RuntimeError(f"Falha ao processar o arquivo de dados: {str(e)}")


# 4. Interface do Usuário (Cabeçalho Moderno)
st.markdown("""
<div class="header-card">
    <div style="font-size: 40px; margin-bottom: 8px;">🔬 📜</div>
    <div class="header-title">ONC 2026</div>
    <div class="header-subtitle">Olimpíada Nacional de Ciências • Consulta de Cartão de Acesso</div>
</div>
""", unsafe_allow_html=True)

# 5. Carregamento dos dados com tratamento de exceções
dados_carregados = False
df_alunos = pd.DataFrame()

try:
    with st.spinner("Conectando à base de dados oficial da ONC 2026..."):
        df_alunos = carregar_dados_onc(URL_CSV)
        dados_carregados = True
except ConnectionError as err_conn:
    st.error(f"⚠️ **Falha de Conexão:** Não foi possível acessar a planilha online. Verifique sua conexão ou tente novamente em instantes.")
except Exception as err_geral:
    st.error(f"⚠️ **Aviso do Sistema:** Ocorreu um problema ao carregar os cartões. Detalhes: {err_geral}")

# 6. Formulário de Consulta por Matrícula
if dados_carregados and not df_alunos.empty:
    st.write("Digite sua **Matrícula escolar ou código de inscrição** abaixo para obter seu local de prova e Cartão de Acesso:")
    
    # Campo de texto (st.text_input) com tratamento de entrada
    matricula_input = st.text_input(
        label="Número da Matrícula",
        placeholder="Ex: 20260101",
        max_chars=30,
        help="Informe apenas os números ou código fornecido pela sua escola"
    )
    
    # Processamento e Busca
    if matricula_input:
        # Tratamento da entrada do aluno: remove espaços extras no início e no final
        matricula_limpa = matricula_input.strip()
        
        # Realiza a busca no DataFrame Pandas garantindo comparação entre Strings
        resultado = df_alunos[df_alunos["MATRICULA"] == matricula_limpa]
        
        if not resultado.empty:
            # Aluno Encontrado com Sucesso!
            aluno = resultado.iloc[0]
            nome_aluno = aluno.get("NOME ALUNO", "ESTUDANTE PARTICIPANTE")
            link_pdf = aluno.get("LINK_PDF", "#")
            
            # Feedback de Sucesso
            st.success("✅ **Cartão de Acesso Localizado com Sucesso!**")
            
            # Exibição do Card do Aluno
            st.markdown(f"""
            <div style="background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.3); border-radius: 12px; padding: 20px; margin: 16px 0;">
                <p style="margin: 0; color: #a7f3d0; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.5px;">Estudante Inscrito(a)</p>
                <h3 style="margin: 4px 0 12px 0; color: #ffffff; font-size: 20px; font-weight: 700;">{nome_aluno}</h3>
                <p style="margin: 0; color: #cbd5e1; font-size: 14px;"><strong>Matrícula:</strong> {matricula_limpa}</p>
                <p style="margin: 4px 0 0 0; color: #cbd5e1; font-size: 14px;"><strong>Evento:</strong> Olimpíada Nacional de Ciências 2026</p>
            </div>
            """, unsafe_allow_html=True)
            
            # Botão em Destaque (st.link_button) apontando para o PDF no Google Drive
            if link_pdf and link_pdf != "#":
                st.link_button(
                    label="📄 ABRIR MEU CARTÃO DE ACESSO (PDF)",
                    url=link_pdf,
                    use_container_width=True,
                    help="Clique para visualizar e imprimir seu cartão com local de prova"
                )
            else:
                st.warning("ℹ️ Seu cadastro foi localizado, mas o arquivo PDF ainda está sendo gerado pela coordenação.")
                
            # Orientações rápidas para o dia da prova
            with st.expander("📌 Lembretes Importantes para o Dia da Prova"):
                st.markdown("""
                - Apresente o **Cartão de Acesso impresso** ou em formato digital no celular.
                - Tenha em mãos um **documento oficial com foto** (RG, Passaporte ou Carteira Estudantil).
                - Utilize caneta esferográfica de tinta **azul ou preta**.
                - Chegue com pelo menos **30 minutos de antecedência**.
                """)
                
        else:
            # Matrícula Não Encontrada
            st.warning("⚠️ **Matrícula não encontrada no sistema da ONC 2026.**")
            st.markdown("""
            <div style="background: rgba(245, 158, 11, 0.1); border-left: 4px solid #f59e0b; padding: 14px; border-radius: 8px; margin-top: 10px;">
                <strong style="color: #fcd34d;">O que fazer?</strong>
                <ul style="color: #e2e8f0; font-size: 14px; margin: 8px 0 0 0; padding-left: 20px;">
                    <li>Verifique se você digitou os números da sua matrícula corretamente.</li>
                    <li>Certifique-se de que não inseriu pontos, traços ou caracteres especiais.</li>
                    <li>Caso o problema persista, procure a <strong>Coordenação Pedagógica da sua escola</strong> ou o professor responsável pela ONC.</li>
                </ul>
            </div>
            """, unsafe_allow_html=True)

# 7. Rodapé informativo
st.markdown("---")
st.markdown(
    "<div style='text-align: center; color: #64748b; font-size: 12px;'>"
    "ONC 2026 • Olimpíada Nacional de Ciências • Sistema de Distribuição de Cartões de Acesso"
    "</div>",
    unsafe_allow_html=True
)
`;

export const REQUIREMENTS_TXT = `streamlit>=1.35.0
pandas>=2.2.0
`;
