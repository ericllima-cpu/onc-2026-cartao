import streamlit as st
import pandas as pd

st.set_page_config(
    page_title="Cartão de Acesso - ONC 2026", 
    page_icon="📑",
    layout="centered"
)

st.title("📑 Cartão de Acesso - ONC 2026")
st.markdown("Digite abaixo a sua **Matrícula** para localizar e baixar seu cartão de acesso para a prova online.")

URL_CSV = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTLVJzMvGLxsz2A2MjliWtyIUoYmPhkulTUbrukd3jRg6FaWnHj0Y8V9ZenEkIsAPnrmFJoeQuypTEM/pub?gid=63098360&single=true&output=csv'

@st.cache_data(ttl=60)
def carregar_dados():
    # Lê a planilha diretamente do link CSV
    df_raw = pd.read_csv(URL_CSV)
    
    # Limpa os nomes das colunas (remove espaços antes e depois)
    df_raw.columns = df_raw.columns.str.strip()
    
    # Converte a coluna MATRICULA para texto limpo
    if 'MATRICULA' in df_raw.columns:
        df_raw['MATRICULA'] = df_raw['MATRICULA'].astype(str).str.replace(r'\.0$', '', regex=True).str.strip()
    
    return df_raw

try:
    df = carregar_dados()
    
    # Exibe quais colunas foram encontradas na planilha
    st.caption(f"Colunas identificadas na planilha: {list(df.columns)}")

    matricula_input = st.text_input("Número da Matrícula:", placeholder="Ex: 154271").strip()

    if matricula_input:
        if 'MATRICULA' in df.columns:
            resultado = df[df['MATRICULA'] == matricula_input]

            if not resultado.empty:
                st.success("✅ Cartão de acesso localizado!")
                for _, row in resultado.iterrows():
                    st.subheader(f"👋 Aluno(a): {row['NOME ALUNO']}")
                    st.write(f"**Matrícula:** {row['MATRICULA']}")
                    st.link_button("📥 Baixar Cartão de Acesso (PDF)", row['LINK_PDF'], use_container_width=True)
                    st.divider()
            else:
                st.warning("⚠️ Matrícula não encontrada. Verifique os números digitados.")
        else:
            st.error("A coluna 'MATRICULA' não foi encontrada na aba publicada.")

except Exception as e:
    st.error(f"Erro ao acessar os dados: {e}")