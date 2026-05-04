import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
} from "@mui/material";

type Form = {
  device_type: string;
  transfer_usd: number;
  fraud: boolean;
};

type Session = {
  id: string;
};

type Props = {
  isOpen: boolean;
  form: Form;
  setForm: (form: Form) => void;
  selectedSession: Session | null;
  onCreate: () => void;
  onUpdate: () => void;
  onDelete: () => void;
  onClose: () => void;
};

function SessionModal({
  isOpen,
  form,
  setForm,
  selectedSession,
  onCreate,
  onUpdate,
  onDelete,
  onClose,
}: Props) {
  return (
    <Dialog open={isOpen} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        {selectedSession ? "Edit Session" : "Add Session"}
      </DialogTitle>

      <DialogContent dividers>
        <Select
          fullWidth
          value={form.device_type}
          onChange={(e) => setForm({ ...form, device_type: e.target.value })}
          sx={{ mt: 2, mb: 2 }}
        >
          <MenuItem value="ios">ios</MenuItem>
          <MenuItem value="android">android</MenuItem>
          <MenuItem value="pc">pc</MenuItem>
        </Select>

        <TextField
          fullWidth
          label="Amount"
          type="number"
          value={form.transfer_usd}
          onChange={(e) =>
            setForm({
              ...form,
              transfer_usd: Number(e.target.value),
            })
          }
          sx={{ mb: 2 }}
        />

        <FormControlLabel
          control={
            <Checkbox
              checked={form.fraud}
              onChange={(e) => setForm({ ...form, fraud: e.target.checked })}
            />
          }
          label="Fraud"
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>

        {selectedSession ? (
          <Button onClick={onUpdate} variant="contained">
            Update
          </Button>
        ) : (
          <Button onClick={onCreate} variant="contained">
            Create
          </Button>
        )}

        {selectedSession && (
          <Button onClick={onDelete} color="error">
            Delete
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}

export default SessionModal;
