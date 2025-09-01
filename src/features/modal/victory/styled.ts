import { styled } from "styled-components";

export const PokemonImageModal = styled.div`
  width: 100px;
  height: 100px;
  background: #fff;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #1e1e1e;

  img {
    /* max-width: 100%;
    max-height: 100%; */

    height: 70%;
  }
`;

export const PokemonDataLine = styled.div`
  margin-top: 30px;
  display: flex;
  flex-direction: row;
  gap: 20px;
  align-items: center;
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 80px;
`;

export const ModalText = styled.p`
  font-size: 18px;
  font-weight: bold;
  margin: 0;
`;
