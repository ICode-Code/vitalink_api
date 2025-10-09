import { Router, Request, Response } from "express";
import ClientRouter from './ClientRoute'
import AuthRouter from './AuthRoute'
import { AuthorizeRequestHeaders } from "../../Middlewares/AuthorizeRequest";


const router : Router = Router();


router.get('/status', (req: Request, res: Response) => {
    return res.json({
        status: "ok"
    });
}); 

router.use('auth', AuthRouter);

router.use('/', AuthorizeRequestHeaders);
router.use('client', ClientRouter);


export default router;