import { makeAutoObservable } from "mobx";
import {
  getSessions,
  createSession,
  updateSession as updateSessionApi,
  deleteSession,
} from "../api/sessionApi";

class SessionStore {
  sessions: any[] = [];
  selectedSession: any = null;
  isModalOpen = false;

  form = {
    device_type: "ios",
    transfer_usd: 0,
    fraud: false,
  };

  constructor() {
    makeAutoObservable(this);
  }

  async loadSessions() {
    try {
      const data = await getSessions();
      this.sessions = data;
    } catch (error) {
      console.error("Error loading sessions", error);
    }
  }

  async updateSession() {
    if (!this.selectedSession) return;

    try {
      const updated = await updateSessionApi(this.selectedSession.id, this.form);

      this.sessions = this.sessions.map((s) =>
        s.id === updated.id ? updated : s,
      );

      this.selectedSession = null;
      this.resetForm();
      this.isModalOpen = false;
    } catch (error) {
      console.error("Error updating session", error);
    }
  }

  async createSession() {
    try {
      const newSession = await createSession(this.form);

      this.sessions = [...this.sessions, newSession];

      this.resetForm();
      this.isModalOpen = false;
    } catch (error) {
      console.error("Error creating session", error);
    }
  }

  async deleteSession() {
    if (!this.selectedSession) return;

    try {
      await deleteSession(this.selectedSession.id);

      this.sessions = this.sessions.filter(
        (s) => s.id !== this.selectedSession.id,
      );

      this.selectedSession = null;
      this.resetForm();
      this.isModalOpen = false;
    } catch (error) {
      console.error("Error deleting session", error);
    }
  }

  selectSession(session: any) {
    this.selectedSession = session;

    this.form = {
      device_type: session.device_type,
      transfer_usd: session.transfer_usd,
      fraud: session.fraud,
    };

    this.isModalOpen = true;
  }

  resetForm() {
    this.form = {
      device_type: "ios",
      transfer_usd: 0,
      fraud: false,
    };
  }

  openCreateModal() {
    this.selectedSession = null;
    this.resetForm();
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }
}

export const sessionStore = new SessionStore();
