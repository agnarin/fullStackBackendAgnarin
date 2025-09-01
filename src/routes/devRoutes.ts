import { Router, Request, Response } from "express";
import { generateData, generateTreeData, nodes , nodeMap, childrenMap } from '../data/seeder';
import { setAndProcessData } from '../data/store';
import { count } from "console";
import cors from "cors";
const router = Router();

router.post('/api/seed',cors(), (req: Request, res: Response) => {
    const userCount = parseInt(req.query.users as string) || 50000;
    const orderCount = parseInt(req.query.orders as string) || 500000;
    const productCount = parseInt(req.query.products as string) || 10000;

    console.log(`Seeding data with ${userCount} users...`);
    const data = generateData(userCount, orderCount, productCount);
    setAndProcessData(data);

    // response with counts as required
    res.status(201).json({
        message: "Database seeded successfully",
        counts: { user: data.users.length, order: data.orders.length, product: data.products.length }
    });
});

router.post('/api/seed-tree',cors(), (req: Request, res: Response) => {
    const breadth = parseInt(req.query.breadth as string) || 10;
    const depth = parseInt(req.query.depth as string) || 4;

    console.log(`Seeding tree data with breadth ${breadth} and depth ${depth}...`);
    const newNodes = generateTreeData(breadth, depth);
    nodes.length = 0;
    nodes.push(...newNodes);
    nodeMap.clear();
    childrenMap.clear();

    for(const node of nodes) {
        nodeMap.set(node.id, node);
        if (node.parentId) {
            if (!childrenMap.has(node.parentId)) {
                childrenMap.set(node.parentId, []);
            }
            childrenMap.get(node.parentId)!.push(node.id);
        }
    }

    res.status(201).json({
        message: "Tree data seeded successfully",
        count: nodes.length
    });
});
export default router;
