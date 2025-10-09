import { Request, Response } from "express";


export const AuthorizeRequestHeaders = (req: Request, res: Response, next : any)=>
{

    // extract the header and do the thing


    next();
}