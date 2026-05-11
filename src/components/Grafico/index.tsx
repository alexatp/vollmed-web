import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import IProfissional from "../../types/IProfissional";
import IConsulta from "../../types/IConsulta";
import useDadosGrafico from "./useDadosGrafico";
import styled from "styled-components";

interface Props {
    profissionais:IProfissional[] | null,
    consultas: IConsulta[] | null
}

interface iDados {
    nome: string,
    consultas: number
}

const SecaoEstilizada = styled.section`
background-color: var(--branco);
border-radius: 16px;
`

function Grafico({ profissionais, consultas }: Props) {
    const dados: Array<iDados> = useDadosGrafico({ profissionais, consultas });

    const totalConsultas = dados.reduce((acc, item) => acc + item.consultas, 0);
    const profissionalComMaisConsultas = dados.reduce<iDados | null>((maior, atual) => {
        if (!maior || atual.consultas > maior.consultas) {
            return atual;
        }

        return maior;
    }, null);

    const detalhesPorProfissional = dados
        .map((item) => `${item.nome}: ${item.consultas} consultas`)
        .join(". ");

    const descricaoGrafico =
        dados.length > 0
            ? `Gráfico de barras de consultas por profissional. Total de consultas: ${totalConsultas}. Profissional com mais consultas: ${profissionalComMaisConsultas?.nome}, com ${profissionalComMaisConsultas?.consultas} consultas. Detalhamento: ${detalhesPorProfissional}.`
            : "Gráfico de barras de consultas por profissional sem dados disponíveis no momento.";

    return (
        <SecaoEstilizada role="img" aria-label={descricaoGrafico}>
            <ResponsiveContainer width="100%" height={350}>
                <BarChart
                    layout="vertical"
                    data={dados}
                    margin={{ top: 25, right: 40, left: 40, bottom: 20 }}
                >
                    <XAxis type="number"></XAxis>
                    <YAxis type="category" dataKey="nome"></YAxis>
                    <Bar dataKey="consultas" fill="#083860" barSize={30}></Bar>
                </BarChart>
            </ResponsiveContainer>
        </SecaoEstilizada>
    )
}
export default Grafico;