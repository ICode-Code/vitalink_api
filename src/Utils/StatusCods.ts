

export const StatusCode = 
{
    Success: {
        OK: 200,
        Created: 201,
        Accepted: 202,
        NoContent: 204,
        ResetContent: 205,
        PartialContent: 206,
    },
    ClientError: {
        BadRequest: 400,
        Unauthorized: 401,
        PaymentRequired: 402,
        Forbidden: 403,
        NotFound: 404,
        NotAcceptable: 406,
        RequestTimeout: 408,
        UnprocessableEntity: 422,
        Locked: 423,
        ClientClosedRequest: 499
    },
    ServerError: {
        InternalServerError: 500,
        NotImplemented: 501,
        BadGateway: 502,
        ServiceUnavailable: 503,
        GatewayTimeout: 504, 
    },
    Info: {
        Continue: 100,
        Processing: 102
    }
}