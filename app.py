import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet

# =============================
# Configuração da página
# =============================
st.set_page_config(
    page_title="ValoreClub - Projeção Financeira",
    page_icon="💎",
    layout="wide",
    initial_sidebar_state="expanded"
)

# CSS customizado para paleta azul e branco
st.markdown("""
<style>
    .main-header {
        font-size: 3rem;
        font-weight: bold;
        text-align: center;
        background: linear-gradient(90deg, #1e3a8a, #3b82f6);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-bottom: 2rem;
    }
    
    .metric-card {
        background-color: #f8fafc;
        padding: 1rem;
        border-radius: 10px;
        border-left: 5px solid #3b82f6;
        margin: 0.5rem 0;
        box-shadow: 0 2px 4px rgba(59, 130, 246, 0.1);
    }
    
    .success-message {
        background-color: #dbeafe;
        color: #1e40af;
        padding: 1rem;
        border-radius: 5px;
        border: 1px solid #93c5fd;
        margin: 1rem 0;
    }
    
    .sidebar-content {
        background-color: #f1f5f9;
        padding: 1rem;
        border-radius: 10px;
        margin: 1rem 0;
        border: 1px solid #e2e8f0;
    }
    
    .stTabs [data-baseweb="tab-list"] {
        gap: 8px;
    }
    
    .stTabs [data-baseweb="tab"] {
        background-color: #f1f5f9;
        border-radius: 8px;
        color: #1e40af;
        border: 1px solid #cbd5e1;
    }
    
    .stTabs [aria-selected="true"] {
        background-color: #3b82f6;
        color: white;
    }
    
    .comparison-highlight {
        background-color: #e0f2fe;
        padding: 1rem;
        border-radius: 8px;
        border: 2px solid #3b82f6;
        margin: 1rem 0;
    }
</style>
""", unsafe_allow_html=True)

# =============================
# Função para gerar projeção COM aporte
# =============================
def gerar_projecao_com_aporte(capital_inicial, aporte, perc_min, perc_max, meses):
    dados = []
    capital_min = capital_inicial
    capital_max = capital_inicial

    for mes in range(1, meses+1):
        lucro_min = capital_min * perc_min
        lucro_max = capital_max * perc_max
        capital_final_min = capital_min + lucro_min + aporte
        capital_final_max = capital_max + lucro_max + aporte

        dados.append([
            mes,
            round(capital_min, 2),
            round(aporte, 2),
            round(lucro_min, 2),
            round(lucro_max, 2),
            round(capital_final_min, 2),
            round(capital_final_max, 2)
        ])

        capital_min = capital_final_min
        capital_max = capital_final_max

    colunas = ["Mês", "Capital Inicial", "Aporte", "Lucro Mín", "Lucro Máx", "Capital Final Mín", "Capital Final Máx"]
    return pd.DataFrame(dados, columns=colunas)

# =============================
# Função para gerar projeção SEM aporte
# =============================
def gerar_projecao_sem_aporte(capital_inicial, perc_min, perc_max, meses):
    dados = []
    capital_min = capital_inicial
    capital_max = capital_inicial

    for mes in range(1, meses+1):
        lucro_min = capital_min * perc_min
        lucro_max = capital_max * perc_max
        capital_final_min = capital_min + lucro_min
        capital_final_max = capital_max + lucro_max

        dados.append([
            mes,
            round(capital_min, 2),
            round(lucro_min, 2),
            round(lucro_max, 2),
            round(capital_final_min, 2),
            round(capital_final_max, 2)
        ])

        capital_min = capital_final_min
        capital_max = capital_final_max
    
    colunas = ["Mês", "Capital Inicial", "Lucro Mín", "Lucro Máx", "Capital Final Mín", "Capital Final Máx"]
    return pd.DataFrame(dados, columns=colunas)

# =============================
# Exportar PDF
# =============================
def exportar_pdf_completo(nome_aluno, df_com_aporte, df_sem_aporte, caminho):
    doc = SimpleDocTemplate(caminho, pagesize=A4)
    elementos = []

    styles = getSampleStyleSheet()
    titulo = Paragraph(f"ValoreClub - Projeção Financeira - {nome_aluno}", styles['Heading1'])
    elementos.append(titulo)
    elementos.append(Spacer(1, 12))

    # Tabela COM aporte
    subtitulo1 = Paragraph("Projeção COM Aporte Mensal", styles['Heading2'])
    elementos.append(subtitulo1)
    elementos.append(Spacer(1, 6))

    # Converte os valores para string formatada antes de gerar a tabela
    tabela1_data = [list(df_com_aporte.columns)] + df_com_aporte.applymap(lambda x: f"R$ {x:,.2f}" if isinstance(x, (int, float)) else x).values.tolist()
    t1 = Table(tabela1_data, colWidths=[1.5*cm, 3.5*cm, 2.5*cm, 3*cm, 3*cm, 4*cm, 4*cm])
    
    from reportlab.lib.units import cm
    t1.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.blue),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
        ('BACKGROUND', (0, 1), (-1, -1), colors.lightblue),
        ('GRID', (0, 0), (-1, -1), 1, colors.black)
    ]))
    elementos.append(t1)
    elementos.append(Spacer(1, 20))

    # Tabela SEM aporte
    subtitulo2 = Paragraph("Projeção SEM Aporte Mensal", styles['Heading2'])
    elementos.append(subtitulo2)
    elementos.append(Spacer(1, 6))

    tabela2_data = [list(df_sem_aporte.columns)] + df_sem_aporte.applymap(lambda x: f"R$ {x:,.2f}" if isinstance(x, (int, float)) else x).values.tolist()
    t2 = Table(tabela2_data, colWidths=[1.5*cm, 3.5*cm, 3*cm, 3*cm, 4*cm, 4*cm])
    t2.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.blue),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
        ('BACKGROUND', (0, 1), (-1, -1), colors.lightblue),
        ('GRID', (0, 0), (-1, -1), 1, colors.black)
    ]))
    elementos.append(t2)
    doc.build(elementos)

# =============================
# Interface Principal
# =============================

# Header principal
st.markdown('<h1 class="main-header">💎 ValoreClub - Projeção Financeira</h1>', unsafe_allow_html=True)
st.markdown("---")

# Sidebar para inputs
st.sidebar.markdown("## 📋 Configurações da Projeção")
st.sidebar.markdown('<div class="sidebar-content">', unsafe_allow_html=True)

nome = st.sidebar.text_input("👤 Nome do Investidor", "Lucas", help="Digite o nome do investidor para personalizar o relatório")

st.sidebar.markdown("### 💰 Parâmetros Financeiros")
capital_inicial = st.sidebar.number_input(
    "Capital Inicial (R$)", 
    value=6000.0, 
    step=100.0, 
    min_value=100.0,
    help="Valor inicial do investimento"
)

aporte = st.sidebar.number_input(
    "Aporte Mensal (R$)", 
    value=500.0, 
    step=100.0, 
    min_value=0.0,
    help="Valor adicional investido mensalmente"
)

st.sidebar.markdown("### 📈 Rentabilidade Esperada")
perc_min = st.sidebar.number_input(
    "Percentual Lucro Mínimo (%)", 
    value=30.0, 
    min_value=0.0, 
    max_value=1000.0,
    help="Menor rentabilidade esperada por mês"
) / 100

perc_max = st.sidebar.number_input(
    "Percentual Lucro Máximo (%)", 
    value=150.0, 
    min_value=0.0, 
    max_value=1000.0,
    help="Maior rentabilidade esperada por mês"
) / 100

meses = st.sidebar.slider(
    "📅 Período da Projeção (meses)", 
    1, 36, 6,
    help="Número de meses para calcular a projeção"
)

st.sidebar.markdown('</div>', unsafe_allow_html=True)

# Botão principal
if st.sidebar.button("🚀 Gerar Projeção", type="primary", use_container_width=True):
    # Validações
    if perc_min > perc_max:
        st.error("⚠ O percentual mínimo não pode ser maior que o máximo!")
    else:
        # Gerar dados para ambos os cenários
        df_com_aporte = gerar_projecao_com_aporte(capital_inicial, aporte, perc_min, perc_max, meses)
        df_sem_aporte = gerar_projecao_sem_aporte(capital_inicial, perc_min, perc_max, meses)
        
        # Mensagem de sucesso
        st.markdown(f'<div class="success-message">✅ Projeção gerada com sucesso para <strong>{nome}</strong>!</div>', unsafe_allow_html=True)
        
        # Métricas principais - Comparação
        st.markdown("### 📊 Comparação dos Cenários")
        
        col1, col2, col3, col4 = st.columns(4)
        
        with col1:
            st.metric(
                "💰 Capital Inicial", 
                f"R$ {capital_inicial:,.2f}",
                help="Valor inicial investido em ambos os cenários"
            )
        
        with col2:
            valor_com_aporte = df_com_aporte['Capital Final Máx'].iloc[-1]
            st.metric(
                "🚀 COM Aporte (Máx)", 
                f"R$ {valor_com_aporte:,.2f}",
                f"R$ {valor_com_aporte - capital_inicial:,.2f}",
                help="Valor final máximo COM aporte mensal"
            )
        
        with col3:
            valor_sem_aporte = df_sem_aporte['Capital Final Máx'].iloc[-1]
            st.metric(
                "📈 SEM Aporte (Máx)", 
                f"R$ {valor_sem_aporte:,.2f}",
                f"R$ {valor_sem_aporte - capital_inicial:,.2f}",
                help="Valor final máximo SEM aporte mensal"
            )
        
        with col4:
            diferenca = valor_com_aporte - valor_sem_aporte
            st.metric(
                "💡 Diferença", 
                f"R$ {diferenca:,.2f}",
                f"{((diferenca / valor_sem_aporte) * 100):.1f}% mais",
                help="Diferença entre os dois cenários"
            )
        
        # Destaque da diferença
        st.markdown(f"""
        <div class="comparison-highlight">
            <h4>🎯 Impacto do Aporte Mensal</h4>
            <p>Investindo <strong>R$ {aporte:,.2f}</strong> mensalmente por <strong>{meses} meses</strong>, 
            você terá <strong>R$ {diferenca:,.2f}</strong> a mais no final do período!</p>
            <p>Isso representa um ganho adicional de <strong>{((diferenca / valor_sem_aporte) * 100):.1f}%</strong> 
            comparado ao investimento sem aportes.</p>
        </div>
        """, unsafe_allow_html=True)
        
        st.markdown("---")
        
        # Gráfico de comparação
        st.subheader("📈 Comparação da Evolução do Capital")
        
        fig_comparison = go.Figure()
        
        # Linha COM aporte
        fig_comparison.add_trace(go.Scatter(
            x=df_com_aporte['Mês'], 
            y=df_com_aporte['Capital Final Máx'],
            mode='lines+markers',
            name='COM Aporte Mensal',
            line=dict(color='#3b82f6', width=4),
            marker=dict(size=10, color='#3b82f6')
        ))
        
        # Linha SEM aporte
        fig_comparison.add_trace(go.Scatter(
            x=df_sem_aporte['Mês'], 
            y=df_sem_aporte['Capital Final Máx'],
            mode='lines+markers',
            name='SEM Aporte Mensal',
            line=dict(color='#1e40af', width=4, dash='dash'),
            marker=dict(size=10, color='#1e40af')
        ))
        
        fig_comparison.update_layout(
            xaxis_title="Mês",
            yaxis_title="Capital (R$)",
            hovermode='x unified',
            template='plotly_white',
            height=500,
            legend=dict(
                yanchor="top",
                y=0.99,
                xanchor="left",
                x=0.01
            )
        )
        
        st.plotly_chart(fig_comparison, use_container_width=True)
        
        # Tabelas em abas
        st.markdown("---")
        st.subheader("📋 Detalhamento das Projeções")
        
        tab1, tab2 = st.tabs(["💰 COM Aporte Mensal", "📈 SEM Aporte Mensal"])
        
        with tab1:
            st.markdown("#### Projeção com aporte mensal de R$ {:,.2f}".format(aporte))
            
            # Formatação da tabela COM aporte
            df_com_aporte_display = df_com_aporte.copy()
            for col in ['Capital Inicial', 'Aporte', 'Lucro Mín', 'Lucro Máx', 'Capital Final Mín', 'Capital Final Máx']:
                df_com_aporte_display[col] = df_com_aporte_display[col].apply(lambda x: f"R$ {x:,.2f}")
            
            st.dataframe(
                df_com_aporte_display,
                use_container_width=True,
                hide_index=True
            )
        
        with tab2:
            st.markdown("#### Projeção apenas com capital inicial")
            
            # Formatação da tabela SEM aporte
            df_sem_aporte_display = df_sem_aporte.copy()
            for col in ['Capital Inicial', 'Lucro Mín', 'Lucro Máx', 'Capital Final Mín', 'Capital Final Máx']:
                df_sem_aporte_display[col] = df_sem_aporte_display[col].apply(lambda x: f"R$ {x:,.2f}")
            
            st.dataframe(
                df_sem_aporte_display,
                use_container_width=True,
                hide_index=True
            )
        
        # Botões de download
        st.markdown("---")
        st.subheader("📥 Downloads")
        
        col1, col2, col3 = st.columns([1, 1, 2])
        
        with col1:
            # Exportar Excel COM aporte
            excel_file_com = f"{nome}_projecao_com_aporte.xlsx"
            df_com_aporte.to_excel(excel_file_com, index=False, sheet_name="Com Aporte")
            with open(excel_file_com, "rb") as f:
                st.download_button(
                    "📊 Excel - COM Aporte", 
                    f, 
                    file_name=excel_file_com,
                    mime="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                    use_container_width=True
                )
        
        with col2:
            # Exportar Excel SEM aporte
            excel_file_sem = f"{nome}_projecao_sem_aporte.xlsx"
            df_sem_aporte.to_excel(excel_file_sem, index=False, sheet_name="Sem Aporte")
            with open(excel_file_sem, "rb") as f:
                st.download_button(
                    "📊 Excel - SEM Aporte", 
                    f, 
                    file_name=excel_file_sem,
                    mime="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                    use_container_width=True
                )
        
        with col3:
            # Exportar PDF completo
            pdf_file = f"{nome}_projecao_completa.pdf"
            exportar_pdf_completo(nome, df_com_aporte, df_sem_aporte, pdf_file)
            with open(pdf_file, "rb") as f:
                st.download_button(
                    "📄 PDF Completo (Ambas Projeções)", 
                    f, 
                    file_name=pdf_file,
                    mime="application/pdf",
                    use_container_width=True
                )

# Informações adicionais
st.markdown("---")
st.markdown("### ℹ Como usar")
st.info("""
1. *Configure os parâmetros* na barra lateral esquerda
2. *Defina a rentabilidade* mínima e máxima esperada
3. *Escolha o período* da projeção
4. *Clique em 'Gerar Projeção'* para ver os resultados comparativos
5. *Analise a diferença* entre investir com e sem aportes mensais
6. *Baixe os relatórios* separados ou completo em PDF
""")

st.markdown("---")
st.markdown("*💎 ValoreClub - Desenvolvido com ❤ *")