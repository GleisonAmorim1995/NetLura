/**
 * Script para alternância entre modos escuro e claro
 * Gerencia o estado do tema, persistência e interface do usuário
 */

// Constantes para evitar strings mágicas e facilitar manutenção
const THEME_KEY = 'theme'; // Chave usada no localStorage
const DARK_MODE_CLASS = 'light-mode'; // Classe CSS para modo claro (invertida para simplicidade)
const DARK_THEME = 'dark'; // Valor para tema escuro
const LIGHT_THEME = 'light'; // Valor para tema claro
const DARK_BUTTON_TEXT = '🌙'; // Ícone para modo escuro
const LIGHT_BUTTON_TEXT = '☀️'; // Ícone para modo claro

/**
 * Alterna entre os modos escuro e claro
 * Atualiza a classe do body, texto do botão e salva no localStorage
 */
function toggleThemeMode() {
    const bodyElement = document.body; // Elemento body do documento
    const toggleButton = document.getElementById('theme-toggle'); // Botão de alternância
    const isCurrentlyLightMode = bodyElement.classList.contains(DARK_MODE_CLASS); // Verifica se está no modo claro

    if (isCurrentlyLightMode) {
        // Transição para modo escuro
        bodyElement.classList.remove(DARK_MODE_CLASS); // Remove classe de modo claro
        toggleButton.textContent = DARK_BUTTON_TEXT; // Atualiza ícone do botão
        toggleButton.setAttribute('aria-label', 'Ativar modo claro'); // Atualiza acessibilidade
        saveThemePreference(DARK_THEME); // Salva preferência no localStorage
    } else {
        // Transição para modo claro
        bodyElement.classList.add(DARK_MODE_CLASS); // Adiciona classe de modo claro
        toggleButton.textContent = LIGHT_BUTTON_TEXT; // Atualiza ícone do botão
        toggleButton.setAttribute('aria-label', 'Ativar modo escuro'); // Atualiza acessibilidade
        saveThemePreference(LIGHT_THEME); // Salva preferência no localStorage
    }
}

/**
 * Carrega o tema salvo no localStorage ao carregar a página
 * Aplica a classe correspondente e atualiza o texto do botão
 */
function loadSavedTheme() {
    const savedTheme = getSavedThemePreference(); // Obtém tema salvo
    const toggleButton = document.getElementById('theme-toggle'); // Botão de alternância

    if (savedTheme === LIGHT_THEME) {
        // Aplica modo claro se salvo
        document.body.classList.add(DARK_MODE_CLASS); // Adiciona classe CSS
        toggleButton.textContent = LIGHT_BUTTON_TEXT; // Define ícone do botão
        toggleButton.setAttribute('aria-label', 'Ativar modo escuro'); // Define acessibilidade
    } else {
        // Padrão para modo escuro
        toggleButton.textContent = DARK_BUTTON_TEXT; // Define ícone do botão
        toggleButton.setAttribute('aria-label', 'Ativar modo claro'); // Define acessibilidade
    }
}

/**
 * Salva a preferência de tema no localStorage
 * @param {string} theme - O tema a ser salvo ('dark' ou 'light')
 */
function saveThemePreference(theme) {
    try {
        localStorage.setItem(THEME_KEY, theme); // Tenta salvar no localStorage
    } catch (error) {
        // Trata erro caso localStorage não esteja disponível
        console.warn('Não foi possível salvar a preferência de tema:', error);
    }
}

/**
 * Obtém a preferência de tema salva no localStorage
 * @returns {string|null} O tema salvo ou null se não encontrado
 */
function getSavedThemePreference() {
    try {
        return localStorage.getItem(THEME_KEY); // Tenta obter do localStorage
    } catch (error) {
        // Trata erro caso localStorage não esteja disponível
        console.warn('Não foi possível acessar a preferência de tema:', error);
        return null; // Retorna null em caso de erro
    }
}

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    const toggleButton = document.getElementById('theme-toggle'); // Obtém referência ao botão

    if (toggleButton) {
        // Adiciona listener de clique se o botão existir
        toggleButton.addEventListener('click', toggleThemeMode);
    } else {
        // Loga aviso se o botão não for encontrado
        console.warn('Botão de alternância de tema não encontrado');
    }

    // Carrega o tema salvo
    loadSavedTheme();
});