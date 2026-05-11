import avaliacao from './assets/avaliacao.png';
import grafico from './assets/grafico.png';
import consulta from './assets/consulta.png';
import styled from 'styled-components';

interface Props {
    imagem?: string,
    children?: React.ReactNode
}

interface IImagens {
    avaliacao: string,
    grafico: string,
    consulta: string
}

const ImagemEstilizada = styled.img`
width: 25px;
height: 25px;
margin-right: 8px;
`

const TituloEstilizado = styled.h2`
 color: var(--azul-claro);
 margin: 0;
`

const ContainerEstilizado = styled.div`
 display: flex;
 align-items: center;
 gap: 8px;
`

function Titulo({ imagem, children }: Props) {

    const listaDeImagens: IImagens = {
        avaliacao: avaliacao,
        grafico: grafico,
        consulta: consulta
    }

    return (
        <ContainerEstilizado>
            {imagem && <ImagemEstilizada src={listaDeImagens[imagem as keyof IImagens]} alt="" aria-hidden="true" />}
            <TituloEstilizado>{children}</TituloEstilizado>
        </ContainerEstilizado>
    )
}
export default Titulo;