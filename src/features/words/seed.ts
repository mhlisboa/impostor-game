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
      ['Rickroll', 'Pegadinha em que o link leva a uma música dos anos 80', 'Link suspeito'],
      ['Doge', 'Cachorro de raça japonesa famoso em imagens com letras coloridas', 'Cachorro caramelo'],
      ['Cachorro caramelo', 'Vira-lata dourado, símbolo nacional', 'Doge'],
      ['Nazaré confusa', 'Personagem de novela com equações flutuando ao redor da cabeça', 'Cálculo mental'],
      ['Pikachu surpreso', 'Rosto de espanto fingido de um personagem amarelo', 'Reação de choque'],
      ['Namorado distraído', 'Rapaz que olha outra pessoa enquanto a parceira o encara', 'Meme de template'],
      ['Doomscrolling', 'Rolar o feed sem parar, mesmo só vendo coisa ruim', 'Scroll infinito'],
      ['Scroll infinito', 'Feed que nunca termina e te prende', 'Doomscrolling'],
      ['Cancelamento', 'Quando a internet inteira se une contra alguém', 'Textão'],
      ['Textão', 'Post gigante de desabafo ou opinião que ninguém pediu', 'Cancelamento'],
      ['Mitar', 'Fazer algo tão bom que vira lenda', 'Lacrar'],
      ['Lacrar', 'Dar uma resposta ou atitude impecável', 'Mitar'],
      ['Flopar', 'Lançar algo e não ter nenhum retorno', 'Viralizar'],
      ['Viralizar', 'Espalhar-se por toda a internet em poucas horas', 'Flopar'],
      ['Stalkear', 'Vasculhar o perfil de alguém sem deixar rastro', 'Curtir foto antiga'],
      ['Curtir foto antiga', 'Susto de dedo escorregado ao fuçar um perfil', 'Stalkear'],
      ['Aba anônima', 'Navegação que não guarda histórico', 'Histórico do navegador'],
      ['Histórico do navegador', 'Registro de tudo que você pesquisou', 'Aba anônima'],
      ['Aceitar os cookies', 'Janelinha que todo mundo clica sem ler', 'Termos de uso'],
      ['Captcha', 'Teste para provar que você não é um robô', 'Selecionar os semáforos'],
      ['Perfil clonado', 'Alguém se passando por você e pedindo dinheiro aos seus contatos', 'Golpe do Pix'],
      ['Wi-Fi do vizinho', 'Sinal emprestado sem pedir licença', 'Senha do Wi-Fi'],
      ['Bateria em 1%', 'Tensão de quem precisa de uma tomada agora', 'Carregador emprestado'],
      ['Foto de visualização única', 'Imagem que some depois de aberta', 'Print escondido'],
      ['Live com delay', 'Transmissão ao vivo que chega atrasada no comentário', 'Chat da live'],
      ['Unboxing', 'Vídeo de alguém abrindo a caixa de um produto novo', 'Review de produto'],
      ['React', 'Vídeo de gente assistindo a outro vídeo e comentando', 'Dueto'],
      ['Emoji de caveira', 'Símbolo usado para dizer que algo foi hilário', 'Emoji chorando de rir'],
      ['Figurinha de WhatsApp', 'Imagem pequena usada para responder no chat', 'Emoji'],
      ['Deixar no vácuo', 'Ignorar a mensagem de alguém', 'Visualizou e não respondeu'],
      ['Print do grupo da família', 'Prova que viraliza quando sai de contexto', 'Corrente de WhatsApp'],
      ['FOMO', 'Medo de estar perdendo algo que todo mundo está vivendo', 'Stories dos outros'],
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
      ['Jeitinho brasileiro', 'Maneira criativa de contornar um problema', 'Gambiarra'],
      ['Gambiarra', 'Conserto improvisado que funciona, pelo menos por enquanto', 'Jeitinho brasileiro'],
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
      ['Friends', 'Seis amigos, um sofá e uma cafeteria', 'Central Perk'],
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
      ['The Legend of Zelda', 'Aventura de um herói de verde em um reino mágico', 'Link'],
      ['Among Us', 'Tripulantes de uma nave tentam descobrir quem é o infiltrado', 'Reunião de emergência'],
      ['Fortnite', 'Battle royale com construções e danças de vitória', 'Free Fire'],
      ['Free Fire', 'Battle royale de celular muito popular no Brasil', 'Fortnite'],
      ['GTA', 'Mundo aberto cheio de caos e perseguições', 'Los Santos'],
      ['Sonic', 'Ouriço azul que corre colecionando anéis', 'Anéis'],
      ['Tetris', 'Peças que caem e precisam se encaixar', 'Linha completa'],
      ['Counter-Strike', 'Rodadas de tiro com bomba para plantar e desarmar', 'Dust 2'],
      ['League of Legends', 'Campeões disputam um mapa em três rotas', 'Dota 2'],
      ['Super Mario', 'Encanador que pula em inimigos e coleta moedas', 'Bowser'],
      ['The Sims', 'Simulação da vida cotidiana de pessoas virtuais', 'Plumbob'],
      ['Pac-Man', 'Comilão amarelo fugindo de fantasmas coloridos', 'Fliperama'],
    ],
  },
  {
    id: 'cat-situacoes',
    name: 'Situações e expressões',
    entries: [
      ['Cair a ficha', 'Entender algo só depois de um tempo', 'Demorar para entender'],
      ['Chutar o balde', 'Desistir de tudo de uma vez', 'Jogar tudo para o alto'],
      ['Pagar mico', 'Passar vergonha na frente dos outros', 'Fazer papel de bobo'],
      ['Dar uma de João sem braço', 'Fingir que não tem nada a ver com o assunto', 'Se fazer de bobo'],
      ['Encher linguiça', 'Enrolar para parecer que há conteúdo', 'Enrolação'],
      ['Mensagem de madrugada', 'Ideia ruim com alta chance de arrependimento', 'Ex'],
      ['Fila do banheiro na festa', 'Espera tensa e quase sempre longa', 'Banheiro ocupado'],
      ['Entrar no quarto e esquecer o motivo', 'Branco que acontece ao mudar de cômodo', 'Memória de peixe'],
      ['Só um minutinho', 'Promessa que quase nunca se cumpre', 'Daqui a pouco'],
      ['Quebrar o gelo', 'Começar a conversa entre pessoas que não se conhecem', 'Puxar assunto'],
      ['Dormir no ponto', 'Distrair-se quando era preciso estar atento', 'Cochilar no trabalho'],
      ['Segunda-feira', 'Dia em que a semana parece pesar mais', 'Domingo à noite'],
    ],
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

const SEED_VERSION = 2

export function createInitialWordBank(): WordBankData {
  const categories: Category[] = SEED.map((c) => ({
    id: c.id,
    name: c.name,
    enabled: true,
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
 */
export function migrateWordBank(bank: WordBankData): WordBankData {
  if ((bank.seedVersion ?? 1) >= SEED_VERSION) return bank
  const fresh = createInitialWordBank()
  const replaced = 'cat-internet'
  const hasCategory = bank.categories.some((c) => c.id === replaced)
  const words = [
    ...bank.words.filter((w) => !(w.categoryId === replaced && w.id.startsWith(`${replaced}-w`))),
    ...(hasCategory ? fresh.words.filter((w) => w.categoryId === replaced) : []),
  ]
  return { ...bank, seedVersion: SEED_VERSION, words }
}

export const OFFICIAL_CATEGORY_IDS: readonly string[] = SEED.map((c) => c.id)
