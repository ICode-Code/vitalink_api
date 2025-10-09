import { Response, Request } from "express"
import { HttpError } from "./Common";

export const Reply = 
{
    Success(res: Response, _status_code: number, _msg: string, _payload: any) 
    {
        return res.status(_status_code).json({
            message: _msg,
            ...{_payload}
        });
    },
    Error(err: HttpError, req: Request, res: Response, next: any) 
    {
        return res.status(err.m_ErrorCode).json({
            message: err.message
        });
    }
}