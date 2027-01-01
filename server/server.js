import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config({
  path: path.join(path.dirname(fileURLToPath(import.meta.url)), ".env"),
});

const { default: connectDB } = await import("./configs/db.js");
const { default: adminRouter } = await import("./routes/adminRoutes.js");
const { default: blogRouter } = await import("./routes/blogRoutes.js");

const app = express();

await connectDB();

// Middlewares
app.use(cors());
app.use((req, res, next) => {
  const startedAt = Date.now();

  res.on("finish", () => {
    const method = req.method;
    const url = req.originalUrl.split("?")[0];
    const message = `[API] ${method} ${url} ${res.statusCode} (${Date.now() - startedAt}ms)`;

    if (res.statusCode >= 500) {
      console.error(message);
    } else if (res.statusCode >= 400) {
      console.warn(message);
    } else {
      console.info(message);
    }
  });

  next();
});
app.use(express.json());

// Routes
app.get("/", (req, res) => res.send("API is working 🍽️"));
app.use("/api/admin", adminRouter);
app.use("/api/blog", blogRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(
    `Server is running on port ${PORT} => http://localhost:${PORT} 🚀`
  );
});

export default app;
