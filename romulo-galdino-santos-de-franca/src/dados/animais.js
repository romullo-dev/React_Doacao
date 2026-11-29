// =============================================================
// animais.js — Dados dos animais do portal
// ATENÇÃO: todos os animais abaixo são FICTÍCIOS e existem apenas para
// demonstração acadêmica da disciplina Linguagem de Programação para Web I.
// =============================================================

// Array de objetos: cada objeto (entre chaves) representa um animal.
// Campos: id (identificador único, usado como key), nome, especie, idade,
// porte, localizacao, disponivel (true = disponível / false = adotado),
// imagem (caminho dentro da pasta public) e descricao.
const animais = [
  {
    id: 1,
    nome: 'Bento',
    especie: 'Cachorro',
    idade: '2 anos',
    porte: 'Médio',
    localizacao: 'Taguatinga - DF',
    disponivel: true,
    imagem: '/images/bento.svg',
    descricao:
      'Brincalhão e muito carinhoso, Bento adora passeios no fim da tarde e se dá bem com crianças. Está pronto para encher uma casa de alegria.',
  },
  {
    id: 2,
    nome: 'Luna',
    especie: 'Gata',
    idade: '1 ano',
    porte: 'Pequeno',
    localizacao: 'Águas Claras - DF',
    disponivel: true,
    imagem: '/images/luna.svg',
    descricao:
      'Tranquila e curiosa, Luna gosta de observar a janela e de cochilar perto de quem ama. É ideal para apartamentos e lares calmos.',
  },
  {
    id: 3,
    nome: 'Thor',
    especie: 'Cachorro',
    idade: '4 anos',
    porte: 'Grande',
    localizacao: 'Ceilândia - DF',
    disponivel: false,
    imagem: '/images/thor.svg',
    descricao:
      'Protetor de coração enorme, Thor já encontrou sua família e hoje vive em uma casa com quintal, cercado de muito afeto.',
  },
  {
    id: 4,
    nome: 'Amora',
    especie: 'Coelha',
    idade: '8 meses',
    porte: 'Pequeno',
    localizacao: 'Guará - DF',
    disponivel: true,
    imagem: '/images/amora.svg',
    descricao:
      'Delicada e sociável, Amora adora folhas frescas e um espaço seguro para saltitar. Procura um lar paciente e cuidadoso.',
  },
  {
    id: 5,
    nome: 'Chico',
    especie: 'Gato',
    idade: '3 anos',
    porte: 'Médio',
    localizacao: 'Sobradinho - DF',
    disponivel: false,
    imagem: '/images/chico.svg',
    descricao:
      'Companheiro e um pouco preguiçoso, Chico foi adotado e agora passa as tardes ronronando no sofá da sua nova família.',
  },
  {
    id: 6,
    nome: 'Mel',
    especie: 'Cachorra',
    idade: '6 meses',
    porte: 'Pequeno',
    localizacao: 'Brasília - DF',
    disponivel: true,
    imagem: '/images/mel.svg',
    descricao:
      'Filhote cheia de energia, Mel aprende rápido e adora brinquedos. Vai precisar de tempo, carinho e muitas brincadeiras.',
  },
];

// Exporta o array para ser importado no App.jsx
export default animais;
