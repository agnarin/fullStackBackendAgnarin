import { WebSocketServer, WebSocket } from "ws";
import { quoteCache } from "../data/store";

const subscriptions = new Map<WebSocket, Set<string>>();
const symbols = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA', 'FB', 'NVDA', 'NFLX', 'ADBE', 'INTC'];

const startPublisher = () => {
        setInterval(() => {
            const symbol = symbols[Math.floor(Math.random() * symbols.length)];
            const lastQuote = quoteCache.get(symbol)?.price || 100 + Math.random() * 500;
            const price = lastQuote * (0.95 + Math.random() * 0.1);
            const ts = new Date().toISOString();
            const update = { symbol, price, ts };

            quoteCache.set(symbol, { price, ts });

            for (const [client, clientSubscriptions] of subscriptions.entries()) {
                if (clientSubscriptions.has(symbol) && client.readyState === WebSocket.OPEN) {
                    client.send(JSON.stringify(update));
                }
            }  
        }, 200);
    };

export const setupWebSocket = (wss: WebSocketServer) => {
    startPublisher();
    wss.on("connection", (ws) => {
        console.log("client connected");
        subscriptions.set(ws, new Set());

        ws.on("message", (message) => {
            try{
                const data = JSON.parse(message.toString());
                if (data.type === "subscribe" && Array.isArray(data.symbols)) {
                    const clientSubscriptions = subscriptions.get(ws);
                    if(clientSubscriptions){
                        data.symbols.forEach((symbol: string) => clientSubscriptions.add(symbol));
                    }
                }

            }catch(e){
                console.error("Error processing message:", e);
            }
        });

        ws.on("close", () => {
            console.log("Client disconnected");
            subscriptions.delete(ws);
        });

        ws.on("error", (err) => {
            console.error("WebSocket error:", err);
            subscriptions.delete(ws);
        });
    });
};
