
import { useEffect, useState } from 'react';

import IndicadorClima from '../../components/IndicadorClima/IndicadorClima';
import climaFetch from '../../services/climaService';

import iconeDia from '../../assets/dia.svg';
import iconeUV from '../../assets/indice-uv.svg';
import iconeNoite from '../../assets/noite.svg';
import iconePrecipitacao from '../../assets/precipitacao.svg';
import iconeRajadas from '../../assets/rajadas.svg';
import iconeSensacaoTermica from '../../assets/sensacao-termica.svg';
import iconeUmidade from '../../assets/umidade.svg';
import iconeVento from '../../assets/vento.svg';

import './Clima.css';

function obterCondicao(codigo) {
  if (codigo === 0) return 'Céu limpo';
  if ([1, 2].includes(codigo)) return 'Parcialmente nublado';
  if (codigo === 3) return 'Nublado';
  if ([45, 48].includes(codigo)) return 'Neblina';
  if ([51, 53, 55, 56, 57].includes(codigo)) return 'Garoa';
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(codigo)) return 'Chuva';
  if ([71, 73, 75, 77, 85, 86].includes(codigo)) return 'Neve';
  if ([95, 96, 99].includes(codigo)) return 'Tempestade';

  return 'Condição não identificada';
}

function formatarValor(valor) {
  if (valor === undefined || valor === null) {
    return '--';
  }

  return Number(valor).toFixed(1).replace('.', ',');
}

function obterRecomendacao(clima) {
  const vento = clima.wind_speed_10m;
  const precipitacao = clima.precipitation;
  const codigo = clima.weather_code;

  if ([95, 96, 99].includes(codigo)) {
    return 'Tempestade na região! Evite praticar esportes ao ar livre enquanto essas condições persistirem.';
  }

  if (precipitacao > 0 && vento >= 25) {
    return 'Chuva e ventos fortes! As condições podem comprometer a segurança e o andamento das partidas.';
  }

  if (precipitacao > 0) {
    return 'Há precipitação no momento. Tenha atenção às condições da quadra antes de iniciar uma partida.';
  }

  if (vento >= 40) {
    return 'Ventos muito fortes! Podem interferir bastante na trajetória da bola. Evite iniciar partidas nessas condições.';
  }

  if (vento >= 25) {
    return 'Ventos fortes! Eles podem dificultar o controle da bola durante as partidas.';
  }

  if (vento >= 15) {
    return 'Atenção aos ventos! Eles podem influenciar a trajetória da bola durante o jogo.';
  }

  return 'As condições atuais estão favoráveis para a prática de esportes ao ar livre. Bom jogo!';
}



function Clima() {

  const [dados, setDados] = useState(null);

  const getClima = async () => {
    try {
      const resposta = await climaFetch.get('', {
  params: {
    latitude: -5.24,
    longitude: -38.13,
    current: [
      'temperature_2m',
      'apparent_temperature',
      'relative_humidity_2m',
      'precipitation',
      'weather_code',
      'wind_speed_10m',
      'wind_gusts_10m',
      'is_day',
      'uv_index',
    ].join(','),
    wind_speed_unit: 'kmh',
    timezone: 'America/Fortaleza',
  },
});

setDados(resposta.data);
    } catch (error) {
      console.error('Erro ao buscar informações do clima:', error);
    }
  };

  useEffect(() => {
    getClima();
  }, []);

  const climaAtual = dados?.current;

  const condicao = climaAtual
    ? obterCondicao(climaAtual.weather_code)
    : '';

  const recomendacao = climaAtual
    ? obterRecomendacao(climaAtual)
    : '';

  return (
    <div className="clima">
      <div className="clima-conteudo">
        <header className="clima-introducao">
  <div className="clima-introducao-texto">
    <span className="clima-etiqueta">ORIENTAÇÃO ESPORTIVA</span>

    <h1>Recomendação para o atleta.</h1>
    
    <p>{recomendacao}</p>
  </div>
</header>

        {climaAtual && (
          <main className="clima-painel">
            <section className="clima-atual">

              <div className="clima-pinos-area">
                <div className="post-detalhe-pinos" aria-hidden="true">
                  <span></span>
                  <span></span>
                </div>
              </div>

              <div className="clima-atual-cabecalho">
                <div>
                  <span className="clima-secao-etiqueta">AGORA</span>
                  <h2>Condições atuais</h2>
                </div>

                <div className="clima-status">
                  <img
                    src={climaAtual.is_day ? iconeDia : iconeNoite}
                    alt=""
                    className="clima-status-icone"
                  />

                  <span>
                    {climaAtual.is_day ? 'Durante o dia' : 'Durante a noite'}
                  </span>
                </div>
              </div>

              <div className="clima-temperatura">
                <div className="clima-temperatura-principal">
                  <strong>
                    {formatarValor(climaAtual.temperature_2m)}
                    <span>°</span>
                  </strong>

                  <div className="clima-condicao">
                    <span>{condicao}</span>

                    <div className="clima-sensacao">
                      <img
                        src={iconeSensacaoTermica}
                        alt=""
                        className="clima-sensacao-icone"
                      />

                      <small>
                        Sensação térmica de{' '}
                        {formatarValor(climaAtual.apparent_temperature)}°C
                      </small>
                    </div>
                  </div>
                </div>

                <div className="clima-temperatura-local">
                  <img
                    src={climaAtual.is_day ? iconeDia : iconeNoite}
                    alt={climaAtual.is_day ? 'Durante o dia' : 'Durante a noite'}
                    className="clima-local-icone"
                  />

                  <div className="clima-local-texto">
                    <span>Tabuleiro do Norte</span>
                    <small>Ceará, Brasil</small>
                  </div>
                </div>
              </div>
            </section>

            <section className="clima-detalhes">
              <div className="clima-detalhes-cabecalho">
                <div>
                  <span className="clima-secao-etiqueta">INFORMAÇÕES</span>
                  <h2>Detalhes do clima</h2>
                </div>

                <span className="clima-detalhes-unidade">
                  Dados em tempo atual
                </span>
              </div>

              <div className="clima-indicadores">
                <IndicadorClima
  titulo="Umidade"
  valor={formatarValor(climaAtual.relative_humidity_2m)}
  unidade="%"
  descricao="Umidade do ar"
  icone={iconeUmidade}
/>

<IndicadorClima
  titulo="Vento"
  valor={formatarValor(climaAtual.wind_speed_10m)}
  unidade="km/h"
  descricao="Velocidade média atual"
  icone={iconeVento}
/>

<IndicadorClima
  titulo="Rajadas"
  valor={formatarValor(climaAtual.wind_gusts_10m)}
  unidade="km/h"
  descricao="Picos de velocidade"
  icone={iconeRajadas}
/>

<IndicadorClima
  titulo="Índice UV"
  valor={formatarValor(climaAtual.uv_index)}
  unidade=""
  descricao="Radiação ultravioleta"
  icone={iconeUV}
/>

<IndicadorClima
  titulo="Precipitação"
  valor={formatarValor(climaAtual.precipitation)}
  unidade="mm"
  descricao="Volume de chuva atual"
  icone={iconePrecipitacao}
/>
              </div>
            </section>

            

            <footer className="clima-rodape">
              <span>Fonte dos dados: Open-Meteo</span>

              <span>
                Atualizado às {climaAtual.time?.slice(11, 16) || '--:--'}
              </span>
            </footer>
          </main>
        )}
      </div>
    </div>
  );
}

export default Clima;
