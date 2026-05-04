import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  TableContainer,
} from "@mui/material";

type Session = {
  id: string;
  muid: string;
  device_type: string;
  transfer_usd: number;
  fraud: boolean;
};

type Props = {
  sessions: Session[];
  onSelect: (session: Session) => void;
};

function SessionTable({ sessions, onSelect }: Props) {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>MUID</TableCell>
            <TableCell>Device</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Fraud</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {sessions.map((session) => (
            <TableRow
              key={session.id}
              hover
              onClick={() => onSelect(session)}
              sx={{
                cursor: "pointer",
                "&:hover": { backgroundColor: "#f5f5f5" },
              }}
            >
              <TableCell>{session.id}</TableCell>
              <TableCell>{session.muid}</TableCell>
              <TableCell>{session.device_type}</TableCell>
              <TableCell>${session.transfer_usd}</TableCell>
              <TableCell>{session.fraud ? "Yes" : "No"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default SessionTable;
