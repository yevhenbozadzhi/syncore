import socket from "./socket";

export const joinChat = async (personId: string, personModel: string) => {
  socket.emit("join", { personId, personModel });
};

export const sendMessage = async (chatId: string, text: string) => {
  socket.emit("sendMessage", { chatId, text });
};

export const findChat = async (personId: string, personModel: string) => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/chat/find`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        body: JSON.stringify({ personId, personModel }),
      },
    );
    const data = await res.json();
    if (data.success) {
      return data.data;
    }
    return null;
  } catch (error) {
    return null;
  }
};

export const getMessages = async (chatId: string) => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/chat/${chatId}/messages`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      },
    );
    const data = await res.json();
    if (data.success) {
      return data.data;
    }
    return [];
  } catch {
    return [];
  }
};