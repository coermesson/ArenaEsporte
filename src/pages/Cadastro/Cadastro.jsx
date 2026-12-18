
import ClientForm from '../../components/clientForm/ClientForm';

import beachtenis from "../../assets/beachtenis.png";
import futvolei from "../../assets/futvolei.png";
import volei from "../../assets/volei.png";

function Cadastro() {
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

  return (
    <ClientForm modalidades={modalidades} />
  );
}

export default Cadastro;
