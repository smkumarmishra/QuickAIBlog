import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});

const getRequestDetails = (config) => {
  const method = config?.method?.toUpperCase() || "UNKNOWN";
  const url = config?.url?.split("?")[0] || "unknown URL";
  const startedAt = config?.metadata?.startedAt;
  const duration =
    typeof startedAt === "number" ? ` (${Date.now() - startedAt}ms)` : "";

  return { method, url, duration };
};

api.interceptors.request.use((config) => {
  if (import.meta.env.DEV) {
    config.metadata = { startedAt: Date.now() };
    const { method, url } = getRequestDetails(config);
    console.info(`[API] -> ${method} ${url}`);
  }

  return config;
});

api.interceptors.response.use(
  (response) => {
    if (import.meta.env.DEV) {
      const { method, url, duration } = getRequestDetails(response.config);
      console.info(
        `[API] <- ${method} ${url} ${response.status}${duration}`
      );
    }

    return response;
  },
  (error) => {
    if (import.meta.env.DEV) {
      const { method, url, duration } = getRequestDetails(error.config);
      const status = error.response?.status;
      const statusDetails = status ? ` ${status}` : "";
      console.error(
        `[API] xx ${method} ${url}${statusDetails}${duration}: ${error.message}`
      );
    }

    return Promise.reject(error);
  }
);

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const navigate = useNavigate();

  const [token, setToken] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [input, setInput] = useState("");

  const fetchBlogs = async () => {
    try {
      const { data } = await api.get("/api/blog/all");
      data.success ? setBlogs(data.blogs) : toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchBlogs();
    const token = localStorage.getItem("token");
    if (token) {
      setToken(token);
      api.defaults.headers.common["Authorization"] = `${token}`;
    }
  }, []);

  const value = {
    axios: api,
    navigate,
    token,
    setToken,
    blogs,
    setBlogs,
    fetchBlogs,
    input,
    setInput,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  return useContext(AppContext);
};
