'use strict';

const SETLIST = [
  { title: 'Viva', artist: 'Zimbra' },
  { title: 'Tarde Livre', artist: 'Selvagens à Procura de Lei' },
  { title: 'Serenata Existencialista', artist: 'O Grilo' },
  { title: 'Carta ao Sonhador', artist: 'Cefa' },
  { title: 'Grão de Areia', artist: 'Supercombo' },

  { title: 'Anéis de Saturno', artist: 'Dingo Bells' },
  { title: 'Sambinha', artist: 'O Grilo' },
  { title: 'Preciso me Encontrar', artist: 'Cartola' },
  { title: 'Eu Escolhi a Dor', artist: 'Cefa' },
  { title: 'Sonhador II', artist: 'Scalene' },

  { title: 'Varanda', artist: 'Projeto Rivera' },
  { title: 'Cada Acidente', artist: 'Fresno' },
  { title: 'Caça e Caçador', artist: 'Angra' },
  { title: 'Alguém Como Você', artist: 'Prysma' },
  { title: 'Sol da Manhã', artist: 'Supercombo ft. Selvagens à Procura de Lei' },

  { title: 'Piloto Automático', artist: 'Supercombo' },
  { title: 'Índios', artist: 'Legião Urbana' },
  { title: 'Sofia', artist: 'O Grilo' },
  { title: 'Xepa de Estrelas', artist: 'Supercombo' },
  { title: 'Dias de Luta, Dias de Glória', artist: 'Charlie Brown Jr.' },

  { title: ';', artist: 'Cefa' },
  { title: 'Herói do Futuro', artist: 'O Grilo' },
  { title: 'Aberturas', artist: 'Globo' },
  { title: 'Saco Cheio', artist: 'Supercombo' },
  { title: 'Mais um Dia Parte 2', artist: 'Cefa' },

  { title: '5 Minutes of Travis Scott', artist: 'Lucas Inutilismo' },
  { title: 'Fairy Tale', artist: 'Shaman' },
  { title: 'Black Hearted Soul', artist: 'Angra' },
  { title: 'Mulher de Fases', artist: 'Raimundos' },
  { title: 'Diga, Parte 2', artist: 'Fresno' },

  { title: 'Muito Prazer', artist: 'Lion Heart' },
  { title: 'Rock vai Rolar', artist: 'Lion Heart' },
  { title: 'A Noite me Chamou', artist: 'Lion Heart' },
  { title: 'Teu Olhar', artist: 'Lion Heart' },
  { title: 'O Gigante Acordou', artist: 'Lion Heart' },
];

const SONGS_PER_TIER = 5;
const FEATURED_ARTISTS = [
  'Legião Urbana', 'Charlie Brown Jr.', 'Angra', 'Fresno', 'Raimundos', 'Cartola', 'Supercombo',
  'Scalene', 'Shaman', 'O Grilo', 'Selvagens à Procura de Lei', 'Zimbra', 'Dingo Bells', 'Lion Heart',
];

const TIMELINE = [
  { when: '2005', title: 'Guitar Hero Brazucas', text: 'O primeiro título apresenta o Brasil aos mods de jogos.' },
  { when: 'Anos seguintes', title: 'Brazucas II e III', text: 'A série vira febre e lenda entre a molecada.' },
  { when: '2010', title: 'Fim da franquia', text: 'Os criadores encerram a produção de novos títulos.' },
  { when: '2021', title: 'Brazucas IV', text: 'A sequência espiritual é anunciada pelo Harpy Project.', current: true },
];
