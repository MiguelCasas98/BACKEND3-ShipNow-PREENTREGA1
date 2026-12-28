import mongoose from "mongoose";
import config from "./config/env.config.js";
import app from "./app.js";

const startServer = async () => {
  try {
    await mongoose.connect(config.MONGODB_URI);

    console.log("Conexión a MongoDB establecida correctamente");

    app.listen(config.PORT, () => {
      console.log(`Servidor ShipNow ejecutándose en el puerto ${config.PORT}`);
    });
  } catch (error) {
    console.error("Error al iniciar ShipNow:", error.message);
    process.exit(1);
  }
};

startServer();