import { Router, Request, Response } from 'express';
import { nodes, nodeMap, childrenMap, AppNode } from '../data/seeder';
import cors from "cors";

const router = Router();

router.get('/api/nodes/root', cors(), (req: Request, res: Response) => {
    const rootNodes = nodes.filter(node => node.parentId === null);
    res.json(rootNodes);
});

router.get('/api/nodes/:id/children', cors(), (req: Request, res: Response) => {
    const parentId = req.params.id;
    const childIds = childrenMap.get(parentId) || [];
    const childNodes = childIds.map(id => nodeMap.get(id));
    res.json(childNodes);
});

router.get('/api/search', cors(), (req: Request, res: Response) => {
    const query = (req.query.q as string || '').toLowerCase();
    if (!query) {
        return res.status(400).json({ message: "Query parameter 'q' is required" });
    }

    const matches = [];
    for (const node of nodes) {
        if (node.name.toLowerCase().includes(query)) {
            const path = [];
            let current: AppNode | null = node;
            while (current) {
                path.unshift({ id: current.id, name: current.name });
                current = current.parentId ? nodeMap.get(current.parentId)! : null;
            }
            matches.push({ id: node.id, name: node.name, path });
        }
        if (matches.length >= 100) break;
    }
    res.json(matches);
});

export default router;