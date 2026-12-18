

function IndicadorClima({ titulo, valor, unidade, descricao, icone }) {
  return (
    <div className="clima-indicador">
      <div className="clima-indicador-cabecalho">
        <img src={icone} alt="" className="clima-indicador-icone" />

        <span className="clima-indicador-titulo">{titulo}</span>
      </div>

      <div className="clima-indicador-valor">
        <strong>{valor}</strong>
        <span>{unidade}</span>
      </div>

      <span className="clima-indicador-descricao">{descricao}</span>
    </div>
  );
}

export default IndicadorClima;