import { Box, Modal } from "@mui/material";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function HowToPlayModal({ onClose, open }: Props) {
  return (
    <Modal open={open} onClose={onClose}>
      <Box>
        <h1>oia</h1>
      </Box>
    </Modal>
  );
}
