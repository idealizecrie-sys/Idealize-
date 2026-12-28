// ============================================================
// CATÁLOGO DA IDEALIZE & CRIE
// Para atualizar o site, é só pedir ao Jarvs — ou editar aqui:
// nome, descrição, preço e foto de cada produto.
// Preço vazio ("") = mostra "Pedir orçamento".
// ============================================================
const WHATS = "5511959505175";

const CATEGORIAS = {
  can: "Canecas",
  cam: "Camisetas",
  cop: "Copos",
  kit: "Boas-vindas",
  med: "Sob medida",
};

const PRODUTOS = [
  { id: "c-palmeiras",   cat: "can", nome: "Caneca Torcedor Palmeiras",   desc: "Com nome personalizado. Frente e verso.", preco: "a partir de R$ 39,90", foto: "img/fsan.jpg" },
  { id: "c-santos",      cat: "can", nome: "Caneca Torcedor Santos",      desc: "Com nome personalizado. Frente e verso.", preco: "a partir de R$ 39,90", foto: "img/fcor.jpg" },
  { id: "c-corinthians", cat: "can", nome: "Caneca Torcedor Corinthians", desc: "Com nome personalizado. Frente e verso.", preco: "a partir de R$ 39,90", foto: "img/fpal.jpg" },
  { id: "c-sereia",      cat: "can", nome: "Caneca 3D Sereia",            desc: "Efeito 3D que parece sair da parede.",    preco: "a partir de R$ 39,90", foto: "img/m07.jpg" },
  { id: "c-minnie",      cat: "can", nome: "Caneca 3D Minnie",            desc: "Efeito 3D que parece sair da parede.",    preco: "a partir de R$ 39,90", foto: "img/m08.jpg" },
  { id: "c-buzz",        cat: "can", nome: "Caneca 3D Buzz",              desc: "Efeito 3D que parece sair da parede.",    preco: "a partir de R$ 39,90", foto: "img/m11.jpg" },
  { id: "c-rapunzel",    cat: "can", nome: "Caneca 3D Rapunzel",          desc: "Efeito 3D que parece sair da parede.",    preco: "a partir de R$ 39,90", foto: "img/m12.jpg" },
  { id: "c-deadpool",    cat: "can", nome: "Caneca 3D Deadpool",          desc: "Efeito 3D que parece sair da parede.",    preco: "a partir de R$ 39,90", foto: "img/m13.jpg" },
  { id: "c-mario",       cat: "can", nome: "Caneca 3D Mario",             desc: "Efeito 3D que parece sair da parede.",    preco: "a partir de R$ 39,90", foto: "img/m32.jpg" },
  { id: "c-minion",      cat: "can", nome: "Caneca 3D Minion",            desc: "Efeito 3D que parece sair da parede.",    preco: "a partir de R$ 39,90", foto: "img/m38.jpg" },
  { id: "c-bob",         cat: "can", nome: "Caneca 3D Bob Esponja",       desc: "Efeito 3D que parece sair da parede.",    preco: "a partir de R$ 39,90", foto: "img/m55.jpg" },
  { id: "c-pikachu",     cat: "can", nome: "Caneca 3D Pikachu",           desc: "Efeito 3D que parece sair da parede.",    preco: "a partir de R$ 39,90", foto: "img/m62.jpg" },
  { id: "c-girassol",    cat: "can", nome: "Caneca 3D Girassol",          desc: "Efeito 3D, ótima para presentear.",       preco: "a partir de R$ 39,90", foto: "img/m47.jpg" },
  { id: "c-tigre",       cat: "can", nome: "Caneca 3D Tigre",             desc: "Efeito 3D que parece sair da parede.",    preco: "a partir de R$ 39,90", foto: "img/m65.jpg" },
  { id: "camiseta",      cat: "cam", nome: "Camiseta Personalizada",      desc: "Frente e costas com sua arte, logo ou time.", preco: "", foto: "img/tee.jpg" },
  { id: "copo-aluminio", cat: "cop", nome: "Copo Térmico de Alumínio",    desc: "Com tampa, personalizado com nome ou logotipo.", preco: "", foto: "img/cup.jpg" },
  { id: "kit-boas-vindas", cat: "kit", nome: "Caixa de Boas-Vindas",      desc: "Kit para novo funcionário: garrafa, crachá, caneta, cartão e chocolates.", preco: "", foto: "img/kit.jpg" },
  { id: "polo",          cat: "med", nome: "Polo Institucional",          desc: "Bordada ou estampada com a marca da empresa.", preco: "", foto: "img/polo.jpg" },
  { id: "camiseta-corrida", cat: "med", nome: "Camiseta de Corrida",      desc: "Dry fit para equipes e eventos.", preco: "", foto: "img/run.jpg" },
  { id: "bone",          cat: "med", nome: "Boné Personalizado",          desc: "Com sua logo, em vários modelos.", preco: "", foto: "img/cap.jpg" },
  { id: "squeeze",       cat: "med", nome: "Squeeze Premium",             desc: "Garrafa personalizada com nome ou logo.", preco: "", foto: "img/sq.jpg" },
  { id: "cracha",        cat: "med", nome: "Crachá Personalizado",        desc: "Com cordão e identidade da empresa.", preco: "", foto: "img/bad.jpg" },
];

const EXCLUSIVOS = [
  { foto: "img/x0.jpg", legenda: "Aniversário de casamento" },
  { foto: "img/x1.jpg", legenda: "Torcedor com nome e estádio" },
  { foto: "img/x2.jpg", legenda: "Dia dos Pais" },
  { foto: "img/x3.jpg", legenda: "Agradecimento a voluntária" },
  { foto: "img/x4.jpg", legenda: "Retrato artístico com nome" },
  { foto: "img/x5.jpg", legenda: "Podcast e família" },
  { foto: "img/x6.jpg", legenda: "Viagem a dois" },
  { foto: "img/x7.jpg", legenda: "Professor e time do coração" },
  { foto: "img/x8.jpg", legenda: "Professora de Física" },
];

// ---- Modelos personalizados (GIFs de trabalhos reais) ----
const MODELOS = [
  { nome: "Caneca Amigo Secreto — Grinch", desc: "Arte completa em volta da caneca, com nome e frase.", foto: "gifs/gif-caneca-grinch-amigo-secreto.gif" },
  { nome: "Caneca Família", desc: "\"Família é onde o amor mora\" — com as fotos da família.", foto: "gifs/gif-caneca-familia-amor-mora.gif" },
  { nome: "Caneca do Casal", desc: "Foto do casal e arte romântica em volta da caneca.", foto: "gifs/gif-caneca-diego-e-luana.gif" },
  { nome: "Caneca Torcedor com Foto", desc: "Time do coração, nome e foto na mesma caneca.", foto: "gifs/gif-caneca-marlon-palmeiras.gif" },
  { nome: "Caneca Profissão", desc: "Homenagem para formatura e profissionais.", foto: "gifs/gif-caneca-dra-julia.gif" },
  { nome: "Caneca Fã — Show", desc: "Para quem ama um artista: foto, nome e ídolo.", foto: "gifs/gif-caneca-marlete-xororo.gif" },
  { nome: "Camiseta de Evento", desc: "Frente e costas para igreja, escola ou empresa.", foto: "gifs/gif-camiseta-comusou-2027.gif" },
  { nome: "Arte Motivacional", desc: "Frase e arte exclusivas para caneca e camiseta.", foto: "gifs/gif-a-gente-da-conta.gif" },
  { nome: "Caneca com Foto", desc: "Sua foto impressa em volta da caneca inteira.", foto: "gifs/gif-video-caneca-sobrinho.gif" },
  { nome: "Pronta para Presentear", desc: "Canecas embaladas com carinho, prontas para entregar.", foto: "gifs/gif-video-canecas-base-giratoria.gif" },
];

// ---- Gravação a laser (preço sob orçamento) ----
const LASER = [
  { nome: "Copo térmico tipo Stanley", desc: "Nome, logo ou desenho gravado. Já tem o copo? Gravamos o seu também.", foto: "laser/copo-termico-gravado.jpg" },
  { nome: "Garrafa térmica", desc: "Nome na vertical ou logo da empresa, em várias cores.", foto: "laser/garrafa-termica-gravada.jpg" },
  { nome: "Chaveiro de madeira", desc: "Nome, data ou logo — lembrancinha em quantidade.", foto: "laser/chaveiro-madeira.jpg" },
  { nome: "Tábua de corte e churrasco", desc: "Nome do churrasqueiro, frase ou logo gravados na madeira.", foto: "laser/tabua-corte-gravada.jpg" },
  { nome: "Porta-copos de madeira", desc: "Kit com iniciais, logo ou data — ótimo para padrinhos.", foto: "laser/porta-copos.jpg" },
  { nome: "Placa e letreiro em MDF", desc: "Boas-vindas, nome do bebê, placa da loja e QR Code Pix.", foto: "laser/placa-mdf.jpg" },
  { nome: "Caneta de metal", desc: "Nome ou logo gravado — brinde corporativo clássico.", foto: "laser/caneta-metal.jpg" },
  { nome: "Abridor de garrafa", desc: "Cabo de madeira gravado com nome ou frase.", foto: "laser/abridor-garrafa.jpg" },
  { nome: "Troféu e placa de homenagem", desc: "Formatura, funcionário do mês e premiações.", foto: "laser/trofeu-acrilico.jpg" },
  { nome: "Caixa de madeira", desc: "Nome do casal e data — vinho, lembranças e kit padrinhos.", foto: "laser/caixa-madeira.jpg" },
  { nome: "Carteira de couro", desc: "Nome, iniciais ou foto gravados no couro.", foto: "laser/carteira-couro.jpg" },
  { nome: "Medalha personalizada", desc: "Escola, igreja, corrida e campeonato, com fita.", foto: "laser/medalha.jpg" },
  { nome: "Luminária LED", desc: "Foto, nome e data que acendem — presente para casal.", foto: "laser/luminaria-acrilico.jpg" },
  { nome: "Quadro com foto em madeira", desc: "Sua foto gravada na madeira, com nome e data.", foto: "laser/quadro-foto-madeira.jpg" },
];

// ---- Novos modelos de caneca (preço sob orçamento) ----
const CANECAS_NOVAS = [
  { nome: "Caneca Mágica", desc: "Preta: a foto aparece quando entra a bebida quente.", foto: "canecas/caneca-magica.jpg" },
  { nome: "Caneca Alça de Coração", desc: "Alça colorida em formato de coração.", foto: "canecas/caneca-alca-coracao.jpg" },
  { nome: "Interior e Alça Coloridos", desc: "Várias cores para combinar com a arte.", foto: "canecas/caneca-interior-colorido.jpg" },
  { nome: "Caneca com Colher", desc: "Colher encaixada na alça — kit café e chá.", foto: "canecas/caneca-com-colher.jpg" },
  { nome: "Caneca de Chopp Jateada", desc: "Vidro jateado com nome ou logo.", foto: "canecas/caneca-chopp-jateada.jpg" },
  { nome: "Caneca de Porcelana", desc: "Acabamento fino para presente premium.", foto: "canecas/caneca-porcelana.jpg" },
  { nome: "Caneca Térmica Inox", desc: "Com tampa e canudo; nome gravado a laser.", foto: "canecas/caneca-termica-inox.jpg" },
];
