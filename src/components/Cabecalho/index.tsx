import styled from 'styled-components';
import logo from './assets/logo.png';
import perfil from './assets/perfil.png';

const CabecalhoEstilizado = styled.header`
display: flex;
align-items: center;
justify-content: space-between;
padding: 2em 4em;
`

const Container = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-around;
    flex-grow: .1;
`

const ButtonEstilizado = styled.button`
 color: var(--azul-escuro);
 font-weight: 700;
 background: none;
 border: none;
 cursor: pointer;
 font-size: 1em;
 padding: 0;

 &:hover {
   opacity: 0.8;
 }

 &:focus {
   outline: 2px solid var(--azul-escuro);
   outline-offset: 2px;
 }
`

function Cabecalho() {
    const handleLogout = () => {
        // Implementar lógica de logout aqui
        console.log('Logout realizado');
    };

    return (
        <CabecalhoEstilizado>
            <img src={logo} alt="logo da empresa Voll" />
            <Container>
                <img src={perfil} alt="foto de perfil do usuário" />
                <ButtonEstilizado onClick={handleLogout}>Sair</ButtonEstilizado>
            </Container>
        </CabecalhoEstilizado>

    )
}

export default Cabecalho;