import { ClientSchema } from "../../Config/ClientSchema";
import { Database } from "../../Config/db";



export class ClientSessions 
{
    static table: string = ClientSchema.ClientSessions.table;
    static cols: any = ClientSchema.ClientSessions;


    m_ID: number | null = null;
    m_SessionClientID: number | null = null;
    m_SessionLastLogin: Date | null = null;
    m_SessionCount: number | null = null;

    constructor({
        [ClientSchema.ClientSessions.sessions_id]: _id,
        [ClientSchema.ClientSessions.sessions_client_id]: _client_id,
        [ClientSchema.ClientSessions.sesssions_last_login]: _last_login,
        [ClientSchema.ClientSessions.sessions_count]: _login_count
    }: Record<string, any>) 
    {
        this.m_ID = _id;
        this.m_SessionClientID = _client_id;
        this.m_SessionLastLogin = _last_login;
        this.m_SessionCount = _login_count;
    }


    static getByClientID = async(_client_id: number)=>
    {
        const res = await Database.get<ClientSessions>(
            `SELECT * FROM ${this.table} WHERE ${this.cols.sessions_client_id} = ?`, [_client_id]);
        
        return res ? new ClientSessions(res) : null;
    }

    static getById = async(_id : number) => 
    {
        const res = await Database.get<ClientSessions>(
            `SELECT * FROM ${this.table} WHERE ${this.cols.sessions_id} = ?`, [_id]
        );
        
        return res ? new ClientSessions(res) : null;
    }

    static CreateClientSession = async(data: any[])=>
    {
        const res = await Database.query<ClientSessions>(
            `INSERT INTO ${this.table} (
            ${this.cols.sessions_client_id},
            ${this.cols.sesssions_last_login},
            ${this.cols.sessions_count}
            ) VALUES(?,?,?)`, data);
        
        return res.length ? new ClientSessions(res[0]) : null;
    }
}