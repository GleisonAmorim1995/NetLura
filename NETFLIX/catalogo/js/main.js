// Arquivo principal do catálogo
// Inicializa a página e carrega os componentes

// Importa os dados das categorias
import { categories } from './data.js';
// Importa o componente para criar carrosséis
import { createCarousel } from './components/Carousel.js';

// Aguarda o DOM carregar completamente
document.addEventListener('DOMContentLoaded', () => {
    // Obtém o nome do perfil ativo do localStorage
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    // Obtém a imagem do perfil ativo do localStorage
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    // Se ambos existem, atualiza a interface
    if (nomePerfil && imagemPerfil) {
        // Seleciona o link do perfil infantil
        const kidsLink = document.querySelector('.kids-link');
        // Seleciona o ícone do perfil
        const profileIcon = document.querySelector('.profile-icon');
        
        // Atualiza o texto do link com o nome do perfil
        if (kidsLink) kidsLink.textContent = nomePerfil;
        // Atualiza a imagem do ícone com a imagem do perfil
        if (profileIcon) profileIcon.src = imagemPerfil;
    }

    // Seleciona o container principal do conteúdo
    const container = document.getElementById('main-content');
    
    // Se o container existe, adiciona os carrosséis
    if (container) {
        // Para cada categoria, cria um carrossel e adiciona ao container
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }
});
