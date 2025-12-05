// Definição das variáveis do DOM
const formContato = document.getElementById('form-contato');
const modalConfirmacao = document.getElementById('modal-confirmacao');
const fecharModal = document.getElementById('fechar-modal');
const btnMenuMobile = document.getElementById('btn-menu-mobile');
const menuNav = document.getElementById('menu-nav');
const btnTema = document.getElementById('btn-tema');
const iconeTema = document.getElementById('icone-tema');

/* Validação e Simulação de Envio do Formulário */

// Regex para validação de e-mail
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* Limpa todas as mensagens de erro visíveis no formulário */
function limparErros() {
    document.querySelectorAll('.mensagem-erro').forEach(el => el.textContent = '');
}

/**
 * Exibe uma mensagem de erro
 * @param {string} campoId
 * @param {string} mensagem
 */
function mostrarErro(campoId, mensagem) {
    document.getElementById(`erro-${campoId}`).textContent = mensagem;
}

/**
 * Valida todos os campos do formulário antes de simular o envio
 * @param {Event} event - O evento de submissão do formulário
 */
function validarFormulario(event) {
    // Previne o comportamento padrão (recarregar a página)
    event.preventDefault(); 
    
    // Limpa as mensagens de erro anteriores
    limparErros();

    let isValido = true;
    
    // Campos
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // Validação do Nome
    if (nome === "") {
        mostrarErro('nome', 'O campo Nome é obrigatório.');
        isValido = false;
    }

    // Validação do E-mail
    if (email === "") {
        mostrarErro('email', 'O campo E-mail é obrigatório.');
        isValido = false;
    } else if (!regexEmail.test(email)) {
        mostrarErro('email', 'Por favor, insira um endereço de e-mail válido.');
        isValido = false;
    }

    // Validação da Mensagem
    if (mensagem === "") {
        mostrarErro('mensagem', 'O campo Mensagem é obrigatório.');
        isValido = false;
    }

    // Se for válido, simula o envio
    if (isValido) {
        simularEnvio();
    }
}

/* Simula o envio do formulário, limpa os campos e exibe a modal */

function simularEnvio() {
    // Limpa os campos do formulário
    formContato.reset();
    
    // Exibe a caixa modal (mensagem de confirmação)
    modalConfirmacao.style.display = 'block'; 
}

// Adiciona o listener de submissão ao formulário
formContato.addEventListener('submit', validarFormulario);

// Listener para fechar a modal no clique do 'x'
fecharModal.addEventListener('click', () => {
    modalConfirmacao.style.display = 'none';
});

// Listener para fechar a modal no clique fora dela
window.addEventListener('click', (event) => {
    if (event.target === modalConfirmacao) {
        modalConfirmacao.style.display = 'none';
    }
});


/* Menu Responsivo */

// Implementa funcionalidade de responsivo
btnMenuMobile.addEventListener('click', () => {
    menuNav.classList.toggle('aberto');
});

// Fecha o menu móvel ao clicar em um link
document.querySelectorAll('#menu-nav a').forEach(link => {
    link.addEventListener('click', () => {
        // Remove a classe 'aberto' para esconder o menu em dispositivos móveis
        if (menuNav.classList.contains('aberto')) {
            menuNav.classList.remove('aberto');
        }
    });
});


/* Escolha de Tema (Claro/Escuro) */

// Permite alternar entre modo claro e escuro
btnTema.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    // Atualiza o ícone
    if (document.body.classList.contains('dark-mode')) {
        iconeTema.innerHTML = '&#9789;';
        localStorage.setItem('tema', 'dark');
    } else {
        iconeTema.innerHTML = '&#9728;';
        localStorage.setItem('tema', 'light');
    }
});

// Verifica o tema preferido do usuário ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    const temaSalvo = localStorage.getItem('tema');
    
    // Verifica se o usuário prefere o modo escuro no sistema operacional
    const prefereEscuro = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (temaSalvo === 'dark' || (temaSalvo === null && prefereEscuro)) {
        document.body.classList.add('dark-mode');
        iconeTema.innerHTML = '&#9789;';
    } else {
        iconeTema.innerHTML = '&#9728;';
    }
});