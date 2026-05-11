import Avaliacao from './components/Avaliacao';
import Botao from './components/Botao';
import Cabecalho from './components/Cabecalho';
import Container from './components/Container';
import Grafico from './components/Grafico';
import Rodape from './components/Rodape';
import Subtitulo from './components/Subtitulo';
import Tabela from './components/Tabela';
import Titulo from './components/Titulo';
import useDadosConsulta from './useDadosConsulta';
import useDadosProfissional from './useDadosProfissional';
import styled from 'styled-components';

const SkipLink = styled.a`
  position: absolute;
  top: -40px;
  left: 0;
  background: var(--azul-escuro);
  color: var(--branco);
  padding: 8px;
  text-decoration: none;
  border-radius: 0 0 4px 0;
  z-index: 100;
  font-weight: 700;

  &:focus {
    top: 0;
  }
`

const ErrorContainer = styled.div`
  background-color: #fee;
  border: 2px solid #c33;
  color: #c00;
  padding: 1em;
  margin-bottom: 1em;
  border-radius: 4px;
  font-weight: 500;
`

function App() {
  const { dados: consultas, erro: consultasErro } = useDadosConsulta();
  const { dados: profissionais, erro: profissionaisErro } = useDadosProfissional();

  const temErro = consultasErro || profissionaisErro;

  return (
    <>
      <SkipLink href="#main-content">Pular para conteúdo principal</SkipLink>
      <Cabecalho />
      {temErro && (
        <Container>
          <ErrorContainer role="alert" aria-live="assertive" aria-atomic="true">
            ⚠️ Houve um erro ao carregar os dados. Tente recarregar a página.
          </ErrorContainer>
        </Container>
      )}
      <Container id="main-content">
        <Titulo>
          Área administrativa
        </Titulo>
        <Botao>Cadastrar especialista</Botao>
        <Titulo imagem="consulta">Consultas do Dia</Titulo>
        <Tabela consultas={consultas} />
        <Titulo imagem="grafico">Consultas mensais por especialista</Titulo>
        <Subtitulo>Dezembro/22</Subtitulo>
        <Grafico consultas={consultas} profissionais={profissionais} />
        <Titulo imagem="avaliacao">Avaliações de especialistas</Titulo>
        <Avaliacao profissionais={profissionais} />
      </Container>
      <Rodape />
    </>
  );
}

export default App;
