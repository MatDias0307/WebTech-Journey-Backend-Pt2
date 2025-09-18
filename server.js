require("dotenv").config();
const authMiddleware = require("./middlewares/authMiddleware.js");

const express = require("express");
const app = express();
const port = 3000;

const usersRoutes = require("./routes/usersRoutes.js");
const agentsRoutes = require("./routes/agentsRoutes.js");
const casesRoutes = require("./routes/casesRoutes.js");

const setupSwagger = require("./docs/swagger.js");
const { errorHandler } = require("./utils/errorHandler.js");

app.use((req, res, next) => {
  if (["GET", "DELETE"].includes(req.method) || 
      (req.method === "POST" && req.path === "/auth/logout")) {
    next();
  } else {
    express.json()(req, res, next);
  }
});

app.use("/users", usersRoutes);
app.use("/agents", authMiddleware, agentsRoutes);
app.use("/cases", authMiddleware, casesRoutes);

setupSwagger(app);

app.use(errorHandler);

app.listen(port, () => {
  console.log(`\nServidor do departamento de polícia rodando em http://localhost:${port}`);
});