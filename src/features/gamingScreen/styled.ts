import { div } from "framer-motion/client";
import styled from "styled-components";

export const InputLine = styled.div`
  display: flex;
  flex-direction: row;
  gap: 20px;
  align-items: center;
  justify-content: center;
`;

export const Button = styled.button`
  padding: 10px 20px;
  font-size: 16px;
  background-color: #a35bc6;
  color: #fff;
  text-align: center;
  transition: all 0.3s ease;
  border: none;
  border-radius: 6px;

  cursor: pointer;

  &:hover {
    background-color: #590781ff;
    transform: scale(1.05);
  }
`;

export const GuessesContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
  gap: 12px;
`;

export const GuessLine = styled.div`
  display: grid;
  grid-template-columns: 80px repeat(7, 100px);
  gap: 8px;
  align-items: center;
  justify-content: center;
`;

export const GuessBox = styled(div)<{ color: string }>`
  display: flex;
  width: 100px;
  height: 60px;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background-color: ${({ color }) => color || "lightgray"};
  color: #fff;
  font-size: 14px;
  font-weight: bold;
`;

export const PokemonImageBox = styled.div`
  width: 80px;
  height: 60px;
  background: #fff;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    max-width: 100%;
    max-height: 100%;
  }
`;

export const GuessHeader = styled.div`
  display: grid;
  grid-template-columns: 80px repeat(7, 100px);
  gap: 8px;
  margin: 20px auto 10px auto;
  justify-content: center;
`;

export const HeaderBox = styled.div`
  display: flex;
  background-color: #1e1e1e;
  font-weight: bold;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 8px;
  /* border-radius: 10px; */
  border-bottom: 2px solid #eaeaea;
  font-size: 16px;
  line-height: 2;
  color: #eaeaea;
`;
