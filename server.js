#!/usr/bin/env -S node --env-file=.env
import express from "express";
import apiApp from "./api.js";

const app = express();

app.use(express.static("public"));
app.use("/api", apiApp);

const port = process.env.PORT;
if (port) {
  app.listen(port, () => console.log(`Listening: http://localhost:${port}`));
} else {
  console.error("You must set the PORT env variable!");
}
