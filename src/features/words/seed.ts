import type { Category, Word, WordBankData } from '../../types/index.ts'

/** [palavra, dica, palavra relacionada] */
type SeedEntry = readonly [text: string, hint: string, related: string]

interface SeedCategory {
  id: string
  name: string
  entries: readonly SeedEntry[]
}

/**
 * Banco inicial. Conteúdo próprio, curado para este projeto.
 * Não representa listas de terceiros nem é atribuído a nenhum criador.
 * Pode (e deve) ser expandido na etapa de curadoria.
 */
const SEED: readonly SeedCategory[] = [
  {
    id: 'cat-internet',
    name: 'Internet e memes',
    entries: [
      ['Cachorro caramelo', 'Vira-lata dourado, símbolo nacional', 'Gato laranja'],
      ['Pikachu', 'Personagem amarelo que solta choques elétricos', 'Charmander'],
      ['Textão', 'Post gigante de desabafo ou opinião que ninguém pediu', 'Áudio longo'],
      ['Foto de visualização única', 'Imagem que some depois de aberta', 'Print escondido'],
    ],
  },
  {
    id: 'cat-brasil',
    name: 'Cultura brasileira',
    entries: [
      ['Pão de queijo', 'Salgadinho mineiro feito com polvilho', 'Tapioca'],
      ['Tapioca', 'Goma de mandioca feita na frigideira', 'Pão de queijo'],
      ['Carnaval', 'Festa de rua com blocos e fantasias', 'Sambódromo'],
      ['Sambódromo', 'Passarela onde desfilam as escolas de samba', 'Carnaval'],
      ['Churrasco de domingo', 'Fogo, carne e conversa no quintal', 'Farofa'],
      ['Farofa', 'Acompanhamento feito de mandioca torrada', 'Churrasco de domingo'],
      ['Novela das nove', 'Drama diário depois do jornal', 'Final de novela'],
      ['Havaianas', 'Marca de chinelo conhecida no mundo todo', 'Chinelo de dedo'],
      ['Festa junina', 'Quadrilha, fogueira e comidas de milho', 'Quermesse'],
      ['Pamonha', 'Iguaria de milho verde, doce ou salgada', 'Curau'],
      ['Pelada', 'Jogo de futebol informal entre amigos', 'Futebol de várzea'],
      ['Cafezinho', 'Pausa pequena e forte oferecida a visitas', 'Coador de pano'],
    ],
  },
  {
    id: 'cat-filmes',
    name: 'Filmes e séries',
    entries: [
      ['Titanic', 'Romance a bordo de um navio famoso', 'Iceberg'],
      ['Matrix', 'Pílula vermelha ou pílula azul', 'Neo'],
      ['O Rei Leão', 'Animação sobre um filhote que precisa assumir o trono', 'Hakuna Matata'],
      ['Harry Potter', 'Menino bruxo com uma cicatriz na testa', 'Hogwarts'],
      ['Game of Thrones', 'Disputa por um trono de espadas, com dragões e inverno', 'Casa Stark'],
      ['Breaking Bad', 'Professor de química que muda de vida', 'Better Call Saul'],
      ['Stranger Things', 'Crianças, anos 80 e um mundo invertido', 'Demogorgon'],
      ['Round 6', 'Jogos infantis com consequências sérias', 'Luz vermelha, luz verde'],
      ['Vingadores', 'Heróis reunidos contra uma ameaça cósmica', 'Homem de Ferro'],
      ['Shrek', 'Ogro verde que mora num pântano', 'Burro do Shrek'],
      ['Toy Story', 'Brinquedos que ganham vida quando ninguém está olhando', 'Woody'],
      ['Os Simpsons', 'Família amarela da cidade de Springfield', 'Homer Simpson'],
      ['Chaves', 'Seriado mexicano com um menino de barril', 'Chapolin'],
    ],
  },
  {
    id: 'cat-games',
    name: 'Videogames',
    entries: [
      ['Minecraft', 'Mundo de blocos para construir e sobreviver', 'Creeper'],
      ['Mario Kart', 'Corrida com cascos e cascas de banana', 'Casco azul'],
      ['Pokémon', 'Criaturas capturadas e treinadas para batalhar', 'Pokébola'],
      ['Fortnite', 'Battle royale com construções e danças de vitória', 'Free Fire'],
      ['Free Fire', 'Battle royale de celular muito popular no Brasil', 'Fortnite'],
      ['GTA', 'Mundo aberto cheio de caos e perseguições', 'Los Santos'],
      ['Sonic', 'Ouriço azul que corre colecionando anéis', 'Anéis'],
      ['Tetris', 'Peças que caem e precisam se encaixar', 'Linha completa'],
      ['Super Mario', 'Encanador que pula em inimigos e coleta moedas', 'Bowser'],
      ['Pac-Man', 'Comilão amarelo fugindo de fantasmas coloridos', 'Fliperama'],
    ],
  },
  {
    id: 'cat-situacoes',
    name: 'Situações e expressões',
    entries: [],
  },
  {
    id: 'cat-comidas',
    name: 'Comidas e bebidas',
    entries: [
      ['Brigadeiro', 'Docinho de festa feito com leite condensado', 'Beijinho'],
      ['Coxinha', 'Salgado frito em formato de gota', 'Risole'],
      ['Feijoada', 'Prato de feijão preto com carnes', 'Torresmo'],
      ['Açaí', 'Polpa roxa servida gelada na tigela', 'Granola'],
      ['Guaraná', 'Refrigerante de uma fruta amazônica', 'Coca-Cola'],
      ['Pizza de abacaxi', 'Combinação que divide mesas de pizzaria', 'Pizza com ketchup'],
      ['Miojo', 'Refeição de emergência pronta em poucos minutos', 'Sachê de tempero'],
      ['Caipirinha', 'Drink de limão, açúcar e cachaça', 'Caipiroska'],
      ['Pão na chapa', 'Café da manhã de padaria com manteiga', 'Média'],
      ['Sushi', 'Arroz e peixe cru enrolados em alga', 'Sashimi'],
      ['Churros', 'Doce comprido com açúcar e canela', 'Doce de leite'],
      ['Chocolate quente', 'Bebida de dia frio', 'Marshmallow'],
      ['Água de coco', 'Bebida natural de praia', 'Coco verde'],
    ],
  },
]

const SEED_VERSION = 3

export function createInitialWordBank(): WordBankData {
  const categories: Category[] = SEED.map((c) => ({
    id: c.id,
    name: c.name,
    enabled: c.entries.length > 0,
    official: true,
  }))
  const words: Word[] = SEED.flatMap((c) =>
    c.entries.map(([text, hint, relatedText], i) => ({
      id: `${c.id}-w${i + 1}`,
      text,
      categoryId: c.id,
      hint,
      relatedText,
    })),
  )
  return { seedVersion: SEED_VERSION, categories, words }
}

/**
 * Atualiza bancos salvos por versões anteriores, preservando categorias e palavras do usuário.
 * v2: a lista de "Internet e memes" foi substituída.
 * v3: limpeza do banco inicial em todas as categorias oficiais (e "Situações e expressões" esvaziada).
 */
export function migrateWordBank(bank: WordBankData): WordBankData {
  if ((bank.seedVersion ?? 1) >= SEED_VERSION) return bank
  const fresh = createInitialWordBank()
  const officialIds = new Set(OFFICIAL_CATEGORY_IDS)
  const existingCategoryIds = new Set(bank.categories.map((c) => c.id))
  const words: Word[] = [
    ...bank.words.filter((w) => !(officialIds.has(w.categoryId) && w.id.startsWith(`${w.categoryId}-w`))),
    ...fresh.words.filter((w) => existingCategoryIds.has(w.categoryId)),
  ]
  const categories: Category[] = bank.categories.map((c) => {
    if (!officialIds.has(c.id)) return c
    const hasWords = words.some((w) => w.categoryId === c.id)
    return hasWords ? c : { ...c, enabled: false }
  })
  return { ...bank, seedVersion: SEED_VERSION, categories, words }
}

export const OFFICIAL_CATEGORY_IDS: readonly string[] = SEED.map((c) => c.id)
