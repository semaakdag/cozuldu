import express, { type Request, Response, NextFunction } from "express";
import cors from "cors";
import { registerRoutes } from "./routes";
import { setupVite, log } from "./vite";

const app = express();

app.use(cors({ origin: "*" }));
app.options("*", cors());

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;

  const originalJson = res.json.bind(res);
  let captured: any = undefined;

  res.json = ((body: any) => {
    captured = body;
    return originalJson(body);
  }) as any;

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let line = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (captured) line += ` :: ${JSON.stringify(captured)}`;
      if (line.length > 120) line = line.slice(0, 119) + "…";
      log(line);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });

  // ✅ DEV/PROD ayrımı: DEV'de setupVite, PROD'da dist/public
  const isProd = process.env.NODE_ENV === "production";

  if (!isProd) {
    await setupVite(app, server);
  } else {
    app.use(express.static("dist/public"));
    app.get("*", (_req, res) => {
      res.sendFile("dist/public/index.html", { root: process.cwd() });
    });
  }

  const port = parseInt(process.env.PORT || "5001", 10);
  server.listen(port, "127.0.0.1", () => {
  log(`serving on http://127.0.0.1:${port} (NODE_ENV=${process.env.NODE_ENV || "development"})`);
});
})();
