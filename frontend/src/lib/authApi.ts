export const authApi = {
  login: async (email: string, password: string) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message);
      }
      localStorage.setItem("access_token", data.accessToken);
      localStorage.setItem("refresh_token", data.refreshToken);
      return data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
  register: async (
    name: string,
    email: string,
    password: string,
    confirmPassword: string,
  ) => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/signup`,
        {
          method: "POST",
          body: JSON.stringify({ name, email, password, confirmPassword }),
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message);
      }
      localStorage.setItem("access_token", data.accessToken);
      localStorage.setItem("refresh_token", data.refreshToken);
      return data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
  logout: async () => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/sessions/logout`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            refreshToken: localStorage.getItem("refresh_token"),
          }),
        },
      );
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message);
      }
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      return data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
};
