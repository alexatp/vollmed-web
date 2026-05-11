import styled from "styled-components";

const Botao = styled.button`
background-color: var(--azul-escuro);
border-radius: 8px;
padding: 12px 16px;
color: var(--branco);
border: none;
margin-top: 1em;
font-weight: 700;
line-height: 19px;
cursor: pointer;
transition: all 0.3s ease;

&:hover {
  background-color: #05558e;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

&:focus {
  outline: 3px solid var(--azul-claro);
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(76, 148, 209, 0.25);
}

&:active {
  transform: translateY(0);
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
}

&:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
  opacity: 0.6;
}
`

export default Botao;