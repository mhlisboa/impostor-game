import type { Category, Locale, Word, WordBankData } from '../../types/index.ts'
import { SEED_EN, type SeedCategory } from './seedEn.ts'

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
      ['Star Wars', 'Saga espacial com sabres de luz e a Força', 'Darth Vader'],
      ['Jurassic Park', 'Parque temático onde dinossauros voltam à vida', 'Tiranossauro Rex'],
      ['Batman', 'Vigilante mascarado que protege Gotham à noite', 'Coringa'],
      ['Frozen', 'Animação de duas irmãs em um reino congelado', 'Olaf'],
      ['Homem-Aranha', 'Herói que escala paredes e lança teias em Nova York', 'Peter Parker'],
      ['Procurando Nemo', 'Peixe-palhaço que atravessa o oceano atrás do filho', 'Dory'],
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
      ['Picolé', 'Sobremesa gelada servida no palito', 'Sorvete'],
      ['Melancia', 'Fruta grande, verde por fora e vermelha por dentro', 'Melão'],
      ['Pizza', 'Massa assada com molho e cobertura, dividida em fatias', 'Esfiha'],
      ['Hambúrguer', 'Carne grelhada servida dentro de um pão redondo', 'Cheeseburger'],
      ['Sorvete', 'Doce gelado servido na casquinha ou no pote', 'Milk-shake'],
      ['Café', 'Bebida escura e quente para acordar de manhã', 'Chá'],
      ['Espaguete', 'Massa comprida e fina servida com molho', 'Lasanha'],
      ['Sanduíche', 'Recheio servido entre duas fatias de pão', 'Misto-quente'],
      ['Chocolate', 'Doce feito a partir do cacau', 'Trufa'],
      ['Panquecas', 'Massa fina feita na frigideira, doce ou salgada', 'Waffle'],
      ['Tacos', 'Prato mexicano com massa dobrada e recheio temperado', 'Burrito'],
      ['Pipoca', 'Milho estourado indispensável para assistir a filmes', 'Amendoim'],
      ['Banana', 'Fruta amarela e curva fácil de descascar', 'Maçã'],
      ['Suco de laranja', 'Bebida cítrica muito comum no café da manhã', 'Limonada'],
      ['Biscoitos', 'Doces ou salgados crocantes que vêm em pacote', 'Bolacha recheada'],
      ['Batata frita', 'Acompanhamento crocante servido com sal ou ketchup', 'Anéis de cebola'],
    ],
  },
  {
    id: 'cat-lugares',
    name: 'Lugares',
    entries: [
      ['Praia', 'Faixa de areia à beira-mar com ondas e sol', 'Piscina'],
      ['Aeroporto', 'Local de embarque e desembarque de voos', 'Rodoviária'],
      ['Biblioteca', 'Lugar silencioso cheio de estantes de livros', 'Livraria'],
      ['Hospital', 'Local de atendimento médico e internação', 'Posto de saúde'],
      ['Academia', 'Espaço com aparelhos e pesos para treinar', 'Crossfit'],
      ['Museu', 'Espaço que preserva obras de arte e peças históricas', 'Galeria de arte'],
      ['Cassino', 'Casa de jogos de azar com roletas e cartas', 'Bingo'],
      ['Aquário', 'Lugar com grandes tanques para observar animais marinhos', 'Zoológico'],
      ['Parque de diversões', 'Local com montanha-russa, roda-gigante e brinquedos', 'Circo'],
      ['Supermercado', 'Loja grande com corredores para fazer compras do mês', 'Padaria'],
      ['Paris', 'Capital europeia famosa por uma torre de ferro e romance', 'Torre Eiffel'],
      ['Nova York', 'Metrópole americana de arranha-céus que nunca dorme', 'Times Square'],
      ['Tóquio', 'Capital japonesa repleta de luzes neon e tecnologia', 'Quioto'],
      ['Londres', 'Capital britânica dos ônibus vermelhos e do Big Ben', 'Inglaterra'],
      ['Itália', 'País europeu em formato de bota famoso pela culinária', 'Roma'],
      ['Austrália', 'País da Oceania conhecido pelos cangurus e praias', 'Sydney'],
      ['Brasil', 'Maior país da América do Sul', 'Rio de Janeiro'],
      ['Egito', 'País africano famoso pelas pirâmides e pelo rio Nilo', 'Deserto do Saara'],
      ['Havaí', 'Arquipélago vulcânico famoso pelo surfe e colares de flores', 'Caribe'],
      ['Las Vegas', 'Cidade no deserto famosa por shows, neon e apostas', 'Cassino'],
      ['Hollywood', 'Bairro americano símbolo da indústria do cinema', 'Oscar'],
      ['Disney World', 'Complexo de parques temáticos na Flórida', 'Mickey Mouse'],
    ],
  },
  {
    id: 'cat-animais',
    name: 'Animais',
    entries: [
      ['Cachorro', 'Animal doméstico conhecido como o melhor amigo do humano', 'Lobo'],
      ['Gato', 'Felino doméstico independente que mia e ronrona', 'Tigre'],
      ['Elefante', 'Maior mamífero terrestre, com tromba e orelhas grandes', 'Rinoceronte'],
      ['Leão', 'Grande felino africano famoso pela juba', 'Tigre'],
      ['Pinguim', 'Ave de regiões geladas que não voa mas nada muito bem', 'Urso polar'],
      ['Golfinho', 'Mamífero marinho inteligente que salta sobre as ondas', 'Baleia'],
      ['Macaco', 'Primata ágil que sobe em árvores', 'Gorila'],
      ['Girafa', 'Animal africano de pescoço muito comprido', 'Zebra'],
      ['Coelho', 'Animal peludo de orelhas longas que dá saltos', 'Lebre'],
      ['Cavalo', 'Animal usado em montaria e corridas', 'Pônei'],
      ['Vagalumes', 'Insetos que brilham no escuro à noite', 'Borboleta'],
    ],
  },
  {
    id: 'cat-objetos',
    name: 'Objetos',
    entries: [
      ['Protetor solar', 'Creme passado na pele para evitar queimaduras do sol', 'Bronzeador'],
      ['Chinelos', 'Calçado aberto usado em casa ou na praia', 'Sandália'],
      ['Toalha de praia', 'Pano grande estendido na areia ou usado ao sair do mar', 'Canga'],
      ['Sprinkler', 'Aspersor giratório que rega o gramado automaticamente', 'Mangueira'],
      ['Rede', 'Tecido pendurado entre dois pontos para descansar balançando', 'Cadeira de praia'],
      ['Boia de piscina', 'Objeto inflável usado para flutuar na água', 'Colchão inflável'],
      ['Bola de praia', 'Esfera inflável leve e colorida para brincar na areia', 'Frescobol'],
      ['Telefone', 'Aparelho usado para fazer ligações e mandar mensagens', 'Celular'],
      ['Cadeira', 'Móvel com encosto feito para uma pessoa sentar', 'Banqueta'],
      ['Escova de dentes', 'Objeto usado todos os dias na higiene bucal', 'Pasta de dente'],
      ['Guarda-chuva', 'Acessório dobrável aberto em dias chuvosos', 'Capa de chuva'],
      ['Óculos de sol', 'Acessório de lentes escuras para dias claros', 'Boné'],
      ['Travesseiro', 'Almofada onde se apoia a cabeça para dormir', 'Cobertor'],
      ['Carteira', 'Objeto dobrável onde se guardam dinheiro e documentos', 'Bolsa'],
      ['Espelho', 'Superfície de vidro que reflete a imagem de quem olha', 'Vidro'],
      ['Relógio', 'Objeto usado no pulso ou na parede para ver as horas', 'Despertador'],
    ],
  },
  {
    id: 'cat-lazer',
    name: 'Lazer e atividades',
    entries: [
      ['Viagem de carro', 'Trajeto longo pela estrada com amigos ou família', 'Pedágio'],
      ['Fogueira', 'Fogo aceso ao ar livre para aquecer e reunir pessoas', 'Churrasqueira'],
      ['Marcas de bronzeado', 'Contraste na pele depois de muito tempo sob o sol', 'Queimadura de sol'],
      ['Barraca de limonada', 'Pequena banca improvisada vendendo bebida gelada no calor', 'Barraquinha de praia'],
      ['Pôr do sol', 'Momento do fim da tarde em que o céu fica alaranjado', 'Nascer do sol'],
      ['Acampamento', 'Dormir em barracas em contato com a natureza', 'Trilha'],
      ['Yoga', 'Prática corporal de posturas, alongamento e respiração', 'Pilates'],
      ['Pesca', 'Atividade de capturar peixes com vara e anzol', 'Barco'],
      ['Karaokê', 'Brincadeira de cantar músicas acompanhando a letra na tela', 'Show ao vivo'],
      ['Boliche', 'Jogo em pista em que se arremessa uma bola para derrubar pinos', 'Sinuca'],
      ['Jardinagem', 'Atividade de plantar e cuidar de flores e hortas', 'Vaso de planta'],
      ['Fotografia', 'Arte ou hobby de registrar momentos com uma câmera', 'Filmagem'],
      ['Skate', 'Prancha com quatro rodinhas usada para andar e fazer manobras', 'Patins'],
    ],
  },
]

export const SEED_VERSION = 4

export const NEW_OFFICIAL_CATEGORY_IDS_V4 = [
  'cat-lugares',
  'cat-animais',
  'cat-objetos',
  'cat-lazer',
] as const

function getSeed(locale: Locale): readonly SeedCategory[] {
  return locale === 'en' ? SEED_EN : SEED
}

function buildOfficialWords(locale: Locale): Word[] {
  return getSeed(locale).flatMap((c) =>
    c.entries.map(([text, hint, relatedText], i) => ({
      id: `${c.id}-w${i + 1}`,
      text,
      categoryId: c.id,
      hint,
      relatedText,
    })),
  )
}

export function createInitialWordBank(locale: Locale = 'pt'): WordBankData {
  const seed = getSeed(locale)
  const categories: Category[] = seed.map((c) => ({
    id: c.id,
    name: c.name,
    enabled: c.entries.length > 0,
    official: true,
  }))
  const words = buildOfficialWords(locale)
  return { seedVersion: SEED_VERSION, locale, categories, words }
}

/**
 * Troca apenas os nomes das categorias oficiais e as palavras oficiais para o idioma desejado,
 * preservando categorias personalizadas, palavras criadas pelo usuário e o estado ativo/inativo.
 */
export function localizeWordBank(bank: WordBankData, locale: Locale): WordBankData {
  if (bank.locale === locale) return bank
  const seed = getSeed(locale)
  const nameById = new Map(seed.map((c) => [c.id, c.name]))
  const officialIds = new Set(OFFICIAL_CATEGORY_IDS)
  const existingIds = new Set(bank.categories.map((c) => c.id))
  const freshCategories: Category[] = seed
    .filter((c) => !existingIds.has(c.id))
    .map((c) => ({ id: c.id, name: c.name, enabled: c.entries.length > 0, official: true }))
  const combinedCategories: Category[] = [...bank.categories, ...freshCategories]
  const combinedIds = new Set(combinedCategories.map((c) => c.id))
  const words: Word[] = [
    ...bank.words.filter((w) => !(officialIds.has(w.categoryId) && w.id.startsWith(`${w.categoryId}-w`))),
    ...buildOfficialWords(locale).filter((w) => combinedIds.has(w.categoryId)),
  ]
  const categories: Category[] = combinedCategories.map((c) => {
    if (!officialIds.has(c.id)) return c
    const localizedName = nameById.get(c.id) ?? c.name
    const hasWords = words.some((w) => w.categoryId === c.id)
    return { ...c, name: localizedName, enabled: hasWords ? c.enabled : false }
  })
  return { ...bank, seedVersion: SEED_VERSION, locale, categories, words }
}

/**
 * Atualiza bancos salvos por versões anteriores, preservando categorias e palavras do usuário.
 * v2: a lista de "Internet e memes" foi substituída.
 * v3: limpeza do banco inicial em todas as categorias oficiais (e "Situações e expressões" esvaziada).
 * v4: remoção de "Textão", adição de 84 palavras e 4 novas categorias oficiais (Lugares, Animais, Objetos, Lazer e atividades).
 */
export function migrateWordBank(bank: WordBankData, locale: Locale = 'pt'): WordBankData {
  if ((bank.seedVersion ?? 1) >= SEED_VERSION) {
    return bank.locale === locale ? bank : localizeWordBank(bank, locale)
  }
  const fresh = createInitialWordBank(locale)
  const officialIds = new Set(OFFICIAL_CATEGORY_IDS)
  const existingIds = new Set(bank.categories.map((c) => c.id))
  const combinedCategories: Category[] = [
    ...bank.categories,
    ...fresh.categories.filter((c) => !existingIds.has(c.id)),
  ]
  const existingCategoryIds = new Set(combinedCategories.map((c) => c.id))
  const words: Word[] = [
    ...bank.words.filter((w) => !(officialIds.has(w.categoryId) && w.id.startsWith(`${w.categoryId}-w`))),
    ...fresh.words.filter((w) => existingCategoryIds.has(w.categoryId)),
  ]
  const nameById = new Map(getSeed(locale).map((c) => [c.id, c.name]))
  const categories: Category[] = combinedCategories.map((c) => {
    if (!officialIds.has(c.id)) return c
    const hasWords = words.some((w) => w.categoryId === c.id)
    return { ...c, name: nameById.get(c.id) ?? c.name, enabled: hasWords ? c.enabled : false }
  })
  return { ...bank, seedVersion: SEED_VERSION, locale, categories, words }
}

export const OFFICIAL_CATEGORY_IDS: readonly string[] = SEED.map((c) => c.id)
