


export class HttpError extends Error 
{
    m_ErrorCode: number = 500;
    m_Name: string | null = null;
    constructor(_message : any, code: number) 
    {
        super(_message);
        this.m_ErrorCode = code;
        this.m_Name = "HTTP_ERROR";
    }
}