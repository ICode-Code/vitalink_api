import { Client } from "../Model/Client";



export class ClientService 
{
    static async createNewClient(data: any) 
    {
        console.log(data);

        return {};
    }

    static async getClientByID(id: number) 
    {
        const _client = await Client.getClientByID(id);
        return _client;
    }
}