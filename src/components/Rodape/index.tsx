import styled from 'styled-components';
import facebook from './assets/facebook.png';
import whatsapp from './assets/whatsapp.png';
import instagran from './assets/instagram.png';
import Google from './assets/google.png';

const RodapeEstilizado = styled.footer`
height: 100%;
color: white;
padding: 1em;
background-color: var(--azul-escuro);
text-align: center;
`

const ListaEstilizada = styled.ul`
display: flex;
justify-content: space-around;
width: 10%;
margin: 1em auto;
`

const ItemEstilizado = styled.li`
list-style: none;
`

function Rodape() {
    return (
        <RodapeEstilizado>
            <ListaEstilizada>
                <ItemEstilizado>
                    <a 
                        href="https://facebook.com/voll" 
                        aria-label="Visite nossa página no Facebook"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <img src={facebook} alt="" aria-hidden="true" />
                    </a>
                </ItemEstilizado>
                <ItemEstilizado>
                    <a 
                        href="https://wa.me/+5511999999999" 
                        aria-label="Entre em contato conosco pelo WhatsApp"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <img src={whatsapp} alt="" aria-hidden="true" />
                    </a>
                </ItemEstilizado>
                <ItemEstilizado>
                    <a 
                        href="https://instagram.com/voll" 
                        aria-label="Siga-nos no Instagram"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <img src={instagran} alt="" aria-hidden="true" />
                    </a>
                </ItemEstilizado>
                <ItemEstilizado>
                    <a 
                        href="https://google.com" 
                        aria-label="Acesse nosso perfil no Google"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <img src={Google} alt="" aria-hidden="true" />
                    </a>
                </ItemEstilizado>   
            </ListaEstilizada>
            <p> 2026 Desenvolvido por Alura | Projeto fictício sem fins comerciais. </p>
        </RodapeEstilizado>
    )
}
export default Rodape;