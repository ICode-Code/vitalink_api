import { HttpError } from "../../Utils/Common";
import { Reply } from "../../Utils/Response";
import { StatusCode } from "../../Utils/StatusCods";
import { ClientService } from "../Service/ClientService";
import { Request, Response } from "express";

export const ClientController = {
    async createClient(req: Request, res: Response) : Promise<Response>
    {
        try 
        {
            const _client_name = req.body?.clientName;
            const _client_phone = req.body?.clientPhone;
            const _client_email = req.body?.clientEmail;
            const _client_password = req.body?.clientPassword;

            if(!_client_name) throw new HttpError("No Username Provided", StatusCode.ClientError.BadRequest);
            if(!_client_email) throw new HttpError("No Email Provided", StatusCode.ClientError.BadRequest);
            if(!_client_phone) throw new HttpError("No Phone Provided", StatusCode.ClientError.BadRequest);
            if(!_client_password) throw new HttpError("No Password Provided", StatusCode.ClientError.BadRequest);


            const _new_client = await ClientService.createNewClient({
                ClientName: _client_name,
                ClientPhone: _client_phone,
                ClientEmail: _client_email,
                ClientPass: _client_password
            });

            console.log(req.body);


            return Reply.Success(res, StatusCode.Success.Created, "New Client Created", {});

        }catch(err) 
        {
            throw err;
        }
    }
}