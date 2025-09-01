import { Router } from "express";
import { quoteCache } from "../data/store";

const router = Router();

router.get("/ws/quotes", (req, res) => {
    const symbols = (req.query.symbols as string)?.split(',') || [];
    const snapshot: Record<string, any> = {};
    symbols.forEach(symbol => {
        if(quoteCache.has(symbol)){
            snapshot[symbol] = quoteCache.get(symbol);
        }
    });
    res.json(snapshot);
});

export default router;
