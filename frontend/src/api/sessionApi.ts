import api from "./client";


export const getSessions = async () => {
    const response = await api.get("/sessions");
    return response.data;
};

export const createSession = async (session: any) => {
    const response = await api.post("/sessions", session);
    return response.data
}

export const updateSession = async (id: string, session: any) => {
    const response = await api.put(`/sessions/${id}`, session);
    return response.data;
}

export const deleteSession = async (id: string) => {
    const response = await api.delete(`/sessions/${id}`);
    return response.data;
};