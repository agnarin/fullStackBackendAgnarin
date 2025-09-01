import { Router , Request, Response} from "express";
import { getUsers } from "../services/userService";
import cors from "cors";

const router = Router();

router.get("/api/users", cors(),(req: Request, res: Response) => {
    const { page, pageSize, search, sortBy, sortDir } = req.query;
    // basic input validation
    const pageNum = parseInt(page as string) || 1;
    const pageSizeNum = Math.min(parseInt(pageSize as string) || 50,200);

    const result = getUsers({
        page: pageNum,
        pageSize: pageSizeNum,
        search: search as string,
        sortBy: sortBy as string,
        sortDir: sortDir as 'asc' | 'desc'
    });
    console.log(`GET /api/users - page:${pageNum} pageSize:${pageSizeNum} search:${search} sortBy:${sortBy} sortDir:${sortDir} => returned ${result.items.length} of ${result.total}`);
    res.json(result);
});
export default router;
