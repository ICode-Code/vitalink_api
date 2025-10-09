import express, { Request, Response, Router } from 'express'

import env from './Config/env';
import { Database } from './Config/db';
import CoreRouter from './Vitallink/Router/Index';
import { Reply } from './Utils/Response';


const router = Router();
const app = express();
app.use(express.json());

Database.init({
    host: env.DB_HOST,
    user: env.DB_USER,
    password: env.DB_PASS,
    database: env.DB_NAME,
    port: env.PORT
});

router.use('', CoreRouter);



app.use(Reply.Error);






app.listen(env.PORT, () => {
    console.log(`Server running at port ${env.PORT}`);
})