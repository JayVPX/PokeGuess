import { Box, Modal, Typography } from "@mui/material";

interface Props {
  open: boolean;
  onClose: () => void;
}

const style = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  p: 4,
  borderRadius: 2,
};

export function VictoryModal({ onClose, open }: Props) {
  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <Typography variant="h3">Ganhou paizão</Typography>
      </Box>
    </Modal>
  );
}
