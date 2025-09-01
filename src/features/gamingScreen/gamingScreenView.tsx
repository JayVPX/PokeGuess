import { GamingModel } from "./gamingScreenModel";
import { TextField } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import {
  GuessesContainer,
  GuessLine,
  PokemonImageBox,
  GuessBox,
  GuessHeader,
  HeaderBox,
  InputLine,
  Button,
} from "./styled";
import { VictoryModal } from "../modal/victory/victoryModal";

export function GamingScreenView() {
  const {
    guessPkm,
    setGuessPkm,
    getGuessAndRenderPkm,
    randomPokemonData,
    guesses,
    columns,
    openVictory,
    setOpenVictory,
    trys,
  } = GamingModel();

  return (
    <>
      <InputLine>
        <TextField
          placeholder="Escreva o nome do pokémon"
          value={guessPkm ?? ""}
          onChange={(e) => setGuessPkm(e.target.value)}
          onKeyDown={(e) =>
            e.key === "Enter" && getGuessAndRenderPkm(randomPokemonData)
          }
          sx={{
            backgroundColor: "#ffff",
            width: "50%",
            borderRadius: "8px",
          }}
        />
        <Button onClick={() => getGuessAndRenderPkm(randomPokemonData)}>
          Enviar
        </Button>
      </InputLine>

      <GuessHeader>
        {columns.map((col) => (
          <HeaderBox key={col}>{col}</HeaderBox>
        ))}
      </GuessHeader>

      <GuessesContainer>
        {guesses.map((g, index) => {
          const isLast = index === 0;

          return (
            <AnimatePresence key={`${g.guessed.nome}-${index}`}>
              <GuessLine>
                <PokemonImageBox
                  as={motion.div}
                  initial={isLast ? { opacity: 0, y: -20 } : false}
                  animate={isLast ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  <img src={g.guessed.imagem} alt={g.guessed.nome} />
                </PokemonImageBox>

                <GuessBox
                  as={motion.div}
                  initial={isLast ? { opacity: 0, y: -20 } : false}
                  animate={isLast ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.6 }}
                  color={g.colors.tipo1}
                >
                  {g.guessed.tipo1}
                </GuessBox>

                <GuessBox
                  as={motion.div}
                  initial={isLast ? { opacity: 0, y: -20 } : false}
                  animate={isLast ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 1 }}
                  color={g.colors.tipo2}
                >
                  {g.guessed.tipo2}
                </GuessBox>

                <GuessBox
                  as={motion.div}
                  initial={isLast ? { opacity: 0, y: -20 } : false}
                  animate={isLast ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 1.4 }}
                  color={g.colors.habitat}
                >
                  {g.guessed.habitat}
                </GuessBox>

                <GuessBox
                  as={motion.div}
                  initial={isLast ? { opacity: 0, y: -20 } : false}
                  animate={isLast ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 1.8 }}
                  color={g.colors.cor}
                >
                  {g.guessed.cor}
                </GuessBox>

                <GuessBox
                  as={motion.div}
                  initial={isLast ? { opacity: 0, y: -20 } : false}
                  animate={isLast ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 2.2 }}
                  color={g.colors.geracao}
                >
                  {g.guessed.geracao}
                </GuessBox>

                <GuessBox
                  as={motion.div}
                  initial={isLast ? { opacity: 0, y: -20 } : false}
                  animate={isLast ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 2.6 }}
                  color={g.colors.altura}
                >
                  {g.guessed.altura}
                </GuessBox>

                <GuessBox
                  as={motion.div}
                  initial={isLast ? { opacity: 0, y: -20 } : false}
                  animate={isLast ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 3 }}
                  color={g.colors.peso}
                >
                  {g.guessed.peso}
                </GuessBox>
              </GuessLine>
            </AnimatePresence>
          );
        })}

        <VictoryModal
          open={openVictory}
          onClose={() => setOpenVictory(false)}
          PokemonData={randomPokemonData}
          trys={trys}
        />
      </GuessesContainer>
    </>
  );
}
