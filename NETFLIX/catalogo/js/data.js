// Arquivo de dados para o catálogo da Netflix
// Contém as categorias e itens (filmes/séries) exibidos na página

// Exporta um array de categorias, cada uma com título e lista de itens
export const categories = [
    {
        // Título da categoria
        title: "Épicos",
        // Lista de itens nesta categoria
        items: [
            {
                // URL da imagem do poster do filme
                img: "https://upload.wikimedia.org/wikipedia/en/6/67/Forrest_Gump_poster.jpg",
                // Indica se está no top 10
                top10: true,
                // Texto do badge (rótulo especial)
                badge: "Clássico",
                // Cor do badge
                badgeColor: "red",
                // Progresso de visualização (0% neste caso)
                progress: 0,
                // Link do YouTube para o trailer
                youtube: "https://www.youtube.com/watch?v=bLvqoHBptjg"
            },
            {
                // Segundo item: Gladiador
                img: "https://aventurasnahistoria.com.br/wp-content/uploads/entretenimento/gladiador_2_VvnGVes.jpg",
                // Sem top10, badge ou progress
                progress: 0,
                youtube: "https://www.youtube.com/watch?v=cXg62-t8BWs"
            },
            {
                // Terceiro item: Senhor dos Anéis
                img: "https://i.ytimg.com/vi/OQgySPQ5M3Y/maxresdefault.jpg",
                progress: 0,
                youtube: "https://www.youtube.com/watch?v=zckJCxYxn1g"
            },
            {
                // Quarto item: Matrix
                img: "https://ingresso-a.akamaihd.net/img/cinema/cartaz/14413-destaque.jpg",
                progress: 0,
                youtube: "https://www.youtube.com/watch?v=a06zxOyQrAs"
            },
        ]
    },
    {
        // Segunda categoria: Séries
        title: "Séries",
        items: [
            {
                // Primeiro item da categoria Séries
                img: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=600&auto=format&fit=crop",
                top10: true,
                badge: "Nova temporada",
                badgeColor: "red",
                youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k"
            },
            {
                // Segundo item
                img: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=600&auto=format&fit=crop",
                top10: true,
                youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k"
            },
            {
                // Terceiro item
                img: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=600&auto=format&fit=crop",
                badge: "Novo episódio",
                badgeColor: "red",
                youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k"
            },
            {
                // Quarto item
                img: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=600&auto=format&fit=crop",
                badge: "Novidade",
                badgeColor: "red",
                youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k"
            },
        ]
    },
    {
        // Terceira categoria: Para maratonar
        title: "Para maratonar",
        items: [
            {
                // Primeiro item
                img: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=600&auto=format&fit=crop",
                top10: true,
                youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k"
            },
            {
                // Segundo item
                img: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=600&auto=format&fit=crop",
                top10: true,
                badge: "Novidade",
                badgeColor: "red",
                youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k"
            },
            {
                // Terceiro item
                img: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=600&auto=format&fit=crop",
                top10: true,
                badge: "Novo episódio",
                badgeColor: "red",
                youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k"
            },
            {
                // Quarto item
                img: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=600&auto=format&fit=crop",
                top10: true,
                badge: "Novo episódio",
                badgeColor: "red",
                youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k"
            },
        ]
    }
];
