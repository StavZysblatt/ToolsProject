import { useEffect } from "react";
import SessionTable from "./components/SessionTable";
import SessionModal from "./components/SessionModal";
import { sessionStore } from "./stores/sessionStore";
import { observer } from "mobx-react-lite";
import { Button, Container, Typography, Box } from "@mui/material";

const App = observer(() => {
  useEffect(() => {
    sessionStore.loadSessions();
  }, []);

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography sx={{ variant: "contained" }}>Sessions</Typography>

        <Button
          variant="contained"
          onClick={() => {
            sessionStore.openCreateModal();
          }}
        >
          Add Session
        </Button>
      </Box>
      
      <SessionTable
        sessions={sessionStore.sessions}
        onSelect={(s) => sessionStore.selectSession(s)}
      />

      <SessionModal
        isOpen={sessionStore.isModalOpen}
        form={sessionStore.form}
        setForm={(form) => (sessionStore.form = form)}
        selectedSession={sessionStore.selectedSession}
        onCreate={() => sessionStore.createSession()}
        onUpdate={() => sessionStore.updateSession()}
        onDelete={() => sessionStore.deleteSession()}
        onClose={() => sessionStore.closeModal()}
      />
    </Container>
  );
});

export default App;
