// Componente para criar carrosséis de filmes
// Importa a função para criar cartões
import { createCard } from './Card.js';

// Função para criar um carrossel para uma categoria
export function createCarousel(category) {
    // Cria a seção principal do carrossel
    const section = document.createElement('div');
    section.className = 'slider-section';

    // Cria o cabeçalho com título e indicadores
    const header = document.createElement('div');
    header.className = 'slider-header';

    // Cria o título da categoria
    const title = document.createElement('h2');
    title.className = 'slider-title';
    title.innerText = category.title;

    // Cria os indicadores (pontinhos para navegação)
    const indicators = document.createElement('div');
    indicators.className = 'slider-indicators';

    // Adiciona título e indicadores ao cabeçalho
    header.appendChild(title);
    header.appendChild(indicators);
    // Adiciona cabeçalho à seção
    section.appendChild(header);

    // Cria a linha de filmes
    const row = document.createElement('div');
    row.className = 'movie-row';

    // Para cada item da categoria, cria um cartão e adiciona à linha
    category.items.forEach(item => {
        const card = createCard(item);
        row.appendChild(card);
    });

    // Adiciona a linha à seção
    section.appendChild(row);
    // Retorna a seção completa
    return section;
}
