
import About from '../../components/about/About';
import Categories from '../../components/categories/Categories';
import Differentials from '../../components/differentials/Differentials';
import Hero from '../../components/hero/Hero';

import './Home.css';

// Imagens das modalidades
import beachtenis from "../../assets/beachtenis.png";
import futvolei from "../../assets/futvolei.png";
import volei from "../../assets/volei.png";
// Ícones dos diferenciais
import bemestar from '../../assets/bemestar.svg';
import convivencia from '../../assets/convivencia.svg';
import variedade from '../../assets/variedade.svg';


import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function Home() {
  const modalidades = [
    {
      id: 1,
      nome: 'Vôlei de Praia',
      descricao: 'Trabalho em equipe, estratégia e diversão em partidas na areia.',
      imagem: volei,
    },
    {
      id: 2,
      nome: 'Futevôlei',
      descricao: 'Uma combinação de futebol e vôlei que desafia suas habilidades.',
      imagem: futvolei,
    },
    {
      id: 3,
      nome: 'Beach Tennis',
      descricao: 'Movimente-se e divirta-se em partidas dinâmicas com raquete e bola.',
      imagem: beachtenis,
    },
  ];

  const diferenciais = [
    {
      id: 1,
      titulo: 'Variedade',
      descricao: 'Três modalidades esportivas em um só lugar.',
      imagem: variedade,
    },
    {
      id: 2,
      titulo: 'Bem-estar',
      descricao: 'Esporte, lazer e qualidade de vida.',
      imagem: bemestar,
    },
    {
      id: 3,
      titulo: 'Convivência',
      descricao: 'Um espaço para praticar e compartilhar.',
      imagem: convivencia,
    },
  ];

  const location = useLocation();

useEffect(() => {
  if (!location.hash) return;

  const id = location.hash.replace('#', '');

  const elemento = document.getElementById(id);

  if (elemento) {
    elemento.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }
}, [location.hash]);

  return (
    <div className="conteudo-principal">
      <Hero
        destaque="ESPORTE • LAZER • DIVERSÃO"
        titulo="ARENA"
        nome="ESPORTE"
        descricao="Um espaço para você viver o melhor do esporte de areia."
      />

      <About
        indroducao="Somos uma equipe dedicada a oferecer a melhor experiência em esportes de areia, combinando qualidade, diversão e um ambiente acolhedor para todos os praticantes."
      />

      <Categories modalidades={modalidades} />

      <Differentials diferenciais={diferenciais} />
    </div>
  );
}

export default Home;
