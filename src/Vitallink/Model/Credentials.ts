import { ClientSchema } from "../../Config/ClientSchema";
import { Database } from "../../Config/db";



export class Credentials 
{
    static table: string = ClientSchema.Credentials.table;
    static cols: any = ClientSchema.Credentials;

    m_ID: number | null = null;
    m_ClientID: number | null = null;
    m_Key: string | null = null;


    constructor({
        [ClientSchema.Credentials.id]: _id,
        [ClientSchema.Credentials.client_id]: _client_id,
        [ClientSchema.Credentials.key]: _key
    }: Record<string, any>) 
    {
        this.m_ID = _id;
        this.m_ClientID = _client_id;
        this.m_Key = _key;
    };


    static getByClientID = async(_client_id : number)=>
    {
        const res = await Database.get<Credentials>(
            `SELECT * FROM ${this.table} WHERE ${this.cols.client_id} = ?`, [_client_id]);

        return res ? new Credentials(res) : null;
    }
    static getByID = async(_id: number) => 
    {
        const res = await Database.get<Credentials>(
            `SELECT * FROM ${this.table} WHERE ${this.cols.id} = ?`, [_id]);

        return res ? new Credentials(res) : null;
    }

    static createCredentials = async(data: any[])=>
    {
        const res = await Database.query<Credentials>(
            `INSERT INTO ${this.table} (${this.cols.client_id}, ${this.cols.key}) VALUES(?,?)`,
            data
        );

        return res.length ? new Credentials(res[0]) : null;
    }
}