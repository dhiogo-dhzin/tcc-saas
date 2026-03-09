// Navegação de Componentes
const views = {
    landing: document.getElementById('landing-page'),
    form: document.getElementById('work-form'),
    preview: document.getElementById('document-preview-section')
};

function switchView(viewName) {
    // Esconde todas as telas
    Object.values(views).forEach(view => view.classList.remove('active'));
    // Mostra a tela solicitada
    views[viewName].classList.add('active');
    // Joga a página para o topo sempre que trocar de tela
    window.scrollTo(0, 0);
}

// 1. Botões que levam para o FORMULÁRIO (Criar meu trabalho)
document.getElementById('btn-start-nav')?.addEventListener('click', () => switchView('form'));
document.getElementById('btn-start-hero')?.addEventListener('click', () => switchView('form'));

// 2. Botão que VOLTA para a LANDING PAGE (Voltar ao Início)
document.getElementById('btn-back-home')?.addEventListener('click', () => switchView('landing'));

// 3. Botão que VOLTA do PDF para o FORMULÁRIO (Voltar ao Editor)
document.getElementById('btn-back')?.addEventListener('click', () => switchView('form'));

// Recarregar a página limpando a URL ao clicar na Logo
document.getElementById('logo-home')?.addEventListener('click', () => {
    window.location.href = window.location.pathname; 
});

// Força a página a carregar sempre no topo absoluto
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

window.addEventListener('load', () => {
    window.scrollTo(0, 0);
});

// Event Listeners de Navegação

// Voltar do Formulário para a Landing Page
document.getElementById('btn-back-home').addEventListener('click', () => switchView('landing'));

// Clicar na logo também volta para a Landing Page
document.getElementById('logo-home').addEventListener('click', () => switchView('landing'));

document.getElementById('btn-start').addEventListener('click', () => switchView('form'));
document.getElementById('btn-back').addEventListener('click', () => switchView('form'));

// Gerador de Documento
document.getElementById('btn-generate').addEventListener('click', () => {
    const data = {
        autor: document.getElementById('autor').value,
        titulo: document.getElementById('titulo').value,
        instituicao: document.getElementById('instituicao').value,
        curso: document.getElementById('curso').value,
        cidade: document.getElementById('cidade').value,
        ano: document.getElementById('ano').value,
        resumo: document.getElementById('resumo').value,
        introducao: document.getElementById('introducao').value,
        desenvolvimento: document.getElementById('desenvolvimento').value,
        conclusao: document.getElementById('conclusao').value,
        referencias: document.getElementById('referencias').value
    };

    renderizarDocumento(data);
    switchView('preview');
});

// Renderizar HTML no padrão ABNT
function renderizarDocumento(data) {
    const docContainer = document.getElementById('a4-document');
    
    // Função para separar parágrafos
    const formatText = (text) => text.split('\n').map(p => `<p style="text-indent: 1.25cm; margin-bottom: 0;">${p}</p>`).join('');

    docContainer.innerHTML = `
        <div class="abnt-capa" style="min-height: 247mm;"> 
            <div>
                <p>${data.instituicao}</p>
                <p>${data.curso}</p>
            </div>
            
            <div style="margin-top: 4rem;">
                <p>${data.autor}</p>
            </div>

            <div style="margin-top: 6rem;">
                <p class="abnt-titulo-capa">${data.titulo}</p>
            </div>

            <div style="margin-top: auto;">
                <p>${data.cidade}</p>
                <p>${data.ano}</p>
            </div>
        </div>

        <div class="page-break"></div>

        <div>
            <div class="abnt-secao">Resumo</div>
            ${formatText(data.resumo)}

            <div class="abnt-secao">1 Introdução</div>
            ${formatText(data.introducao)}

            <div class="abnt-secao">2 Desenvolvimento</div>
            ${formatText(data.desenvolvimento)}

            <div class="abnt-secao">3 Conclusão</div>
            ${formatText(data.conclusao)}

            <div class="abnt-secao">Referências</div>
            <p>${data.referencias.replace(/\n/g, '<br>')}</p>
        </div>
    `;
}

// Exportar para PDF (Componente DownloadPDFButton)
document.getElementById('btn-download').addEventListener('click', () => {
    const element = document.getElementById('a4-document');
    const opt = {
        margin:       0, // As margens já estão no CSS da classe .a4-page
        filename:     'Trabalho_ABNT.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
});

// Função Extra: Gerador de Texto com IA (conectado ao backend)
async function gerarIA(section) {
    const textarea = document.getElementById(section);
    textarea.value = "Gerando texto com IA...";
    
    try {
        const response = await fetch('/api/generate-ia', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ section: section })
        });
        
        const data = await response.json();
        textarea.value = data.text;
    } catch (error) {
        textarea.value = "Erro ao conectar com a IA.";
    }
}