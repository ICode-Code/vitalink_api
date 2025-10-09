import { ClientSchema } from "../../Config/ClientSchema";
import { Database } from "../../Config/db";


export class Client {
    static table: string = ClientSchema.Client.table;
    static cols: any = ClientSchema.Client;

    m_ID:               number | null  = null;
    m_SocialID:         string | null  = null;
    m_SocialProvider:   string | null  = null;
    m_Avatar:           string | null  = null;
    m_Name:             string | null  = null;
    m_Phone:            string | null  = null;
    m_Email:            string | null  = null;
    m_IsGolden:         boolean        = false;
    m_Creation:         Date | null    = null;
    m_Update:           Date | null    = null;

    constructor({
        [ClientSchema.Client.id]:               _id,
        [ClientSchema.Client.social_id]:        _social_id,
        [ClientSchema.Client.social_provider]:  _social_provider,
        [ClientSchema.Client.avatar]:           _avatar,
        [ClientSchema.Client.name]:             _name,
        [ClientSchema.Client.phone]:            _phone,
        [ClientSchema.Client.email]:            _email,
        [ClientSchema.Client.is_golden]:        _is_golden,
        [ClientSchema.Client.creation]:         _creation,
        [ClientSchema.Client.update]:           _update,
    } : Record<string, any>) 
    {
        this.m_ID               = Number(_id);
        this.m_SocialID         = _social_id;
        this.m_SocialProvider   = _social_provider;
        this.m_Avatar           = _avatar;
        this.m_Name             = _name;
        this.m_Phone            = _phone;
        this.m_Email            = _email;
        this.m_IsGolden         = Boolean(_is_golden);
        this.m_Creation         = _creation ? new Date(_creation) : null;
        this.m_Update           = _update ? new Date(_update) : null;
    }


    static getClientByID = async(id: number)=>
    {
        const res = await Database.get<Client>(
            `SELECT * FROM ${this.table} WHERE ${this.cols.id} = ?`, [id]
        );
        return res ? new Client(res) : null;
    }
    static getClientByEmail = async(email: string)=>
    {
        const res = await Database.get<Client>(
            `SELECT * FROM ${this.table} WHERE ${this.cols.email} = ?`, [email]
        );
        return res ? new Client(res) : null;
    }
    static getClientByPhone = async(phone: string)=>
    {
        const res = await Database.get<Client>(
            `SELECT * FROM ${this.table} WHERE ${this.cols.phone} = ?`, [phone]
        );
        return res ? new Client(res) : null;
    }
    static getClientByName = async(name: string)=>
    {
        const res = await Database.get<Client>(
            `SELECT * FROM ${this.table} WHERE ${this.cols.name} = ?`, [name]
        );
        return res ? new Client(res) : null;
    }
    static createClient = async(data: any[])=>
    {
        const res = await Database.query<Client>(
            `INSERT INTO ${this.table} (
            ${this.cols.social_id},
            ${this.cols.social_provider},
            ${this.cols.name},
            ${this.cols.phone},
            ${this.cols.email},
            ${this.cols.is_golden}
            ) VALUES(?,?,?,?,?,?)`, data);

        return res.length ? new Client(res[0]) : null;
    }

    static updateClient = async()=>
    {

    }
}