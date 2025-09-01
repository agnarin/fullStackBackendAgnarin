import app from "./app";
import http from "http";
import { WebSocketServer } from "ws";
import { setupWebSocket } from "./services/websocketService";

const port = process.env.PORT || 3001;

const server = http.createServer(app);

const wss = new WebSocketServer({ server });
setupWebSocket(wss);

server.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
