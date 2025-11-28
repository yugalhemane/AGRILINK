import dotenv from "dotenv";
dotenv.config();
import http from "http";
import app from "./server/app.js";
const port = Number(process.env.PORT || 4000);
const server = http.createServer(app);
server.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`AgriLink API listening on http://localhost:${port}`);
});
