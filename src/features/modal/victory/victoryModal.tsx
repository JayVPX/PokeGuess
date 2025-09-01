import { Box, Modal, Typography } from "@mui/material";
import type { PkmData } from "../../gamingScreen/gamingScreenModel";
import {
  Column,
  ModalText,
  PokemonDataLine,
  PokemonImageModal,
} from "./styled";

interface Props {
  open: boolean;
  onClose: () => void;
  PokemonData?: PkmData;
  trys: number;
}

const style = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 450,
  bgcolor: "background.paper",
  p: 4,
  borderRadius: 2,
  color: "#1e1e1e",
};

export function VictoryModal({ onClose, open, PokemonData, trys }: Props) {
  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <Typography variant="h3">Parabéns treinador!</Typography>
        <Typography variant="h4">Você acertou:</Typography>

        <PokemonDataLine>
          <PokemonImageModal>
            <img src={PokemonData?.imagem} alt="" />
          </PokemonImageModal>
          <Column>
            <ModalText>{PokemonData?.nome}</ModalText>
            <ModalText>Tentativas: {trys}</ModalText>
          </Column>
        </PokemonDataLine>
      </Box>
    </Modal>
  );
}
