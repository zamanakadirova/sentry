import "./instrument.js";
import express from "express";
import ownershipRoutes from "./routes/ownership.js";

const app = express();

app.use(express.json());
app.use("/ownership", ownershipRoutes);

app.listen(3000, () => {
  console.log("Server running");
});