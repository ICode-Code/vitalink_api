import mysql, { Pool, PoolConnection, RowDataPacket, OkPacketParams } from "mysql2/promise";


export class Database 
{
    private static m_Pool: Pool;

    static init(config: {
        host: string,
        user: string,
        password: string,
        database: string,
        port?: number,
        connectionLimit?: number
    }) 
    {
        if(!Database.m_Pool) 
        {
            Database.m_Pool = mysql.createPool({
                host: config.host,
                user: config.user,
                password: config.password,
                database: config.database,
                port: config.port || 3306,
                waitForConnections: true,
                connectionLimit: config.connectionLimit || 10,
                queueLimit: 0
            });

            console.log("Connection pool created!");
        }
    }

    static async query<T = any>(sql: string, params?: any[]): Promise<T[]> 
    {
        if(!Database.m_Pool) throw new Error("Database is not ready!");

        const [rows] = await Database.m_Pool.execute<RowDataPacket[]>(sql, params);

        return rows as T[];
    }

    static async get<T = any>(sql: string, params?: any[]) : Promise<T | null> 
    {
        const rows = await Database.query<T>(sql, params);
        return rows[0] || null;
    }

    static async close() 
    {
        if(Database.m_Pool) 
        {
            await Database.m_Pool.end();
            console.log("Database connection Terminated!");
        }
    }


}