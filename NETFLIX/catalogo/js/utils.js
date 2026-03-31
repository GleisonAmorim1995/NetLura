// Arquivo de utilitários
// Contém funções auxiliares para processar dados e gerar valores aleatórios

// Função para extrair o ID do vídeo do YouTube de uma URL
export function getYouTubeId(url) {
    // Se não há URL, retorna um ID padrão
    if (!url) return "7RUA0IOfar8";
    // Se a URL contém 'v=', extrai o ID após 'v='
    if (url.includes('v=')) {
        return url.split('v=')[1].split('&')[0];
    }
    // Caso contrário, pega a última parte da URL
    return url.split('/').pop();
}

// Função para gerar uma pontuação de compatibilidade aleatória
export function getRandomMatchScore() {
    // Retorna um número aleatório entre 80 e 99
    return Math.floor(Math.random() * 20 + 80);
}

// Função para gerar uma duração aleatória
export function getRandomDuration(hasProgress) {
    // Se tem progresso, simula temporadas de série
    return hasProgress ? '10 temporadas' : '2h ' + Math.floor(Math.random() * 59) + 'm';
}

// Função para gerar um badge de idade aleatório
export function getRandomAgeBadge() {
    // 50% de chance de ser 'A16' com classe vermelha, senão '16' sem classe
    return Math.random() > 0.5 ? { text: 'A16', class: 'red-accent' } : { text: '16', class: '' };
}
