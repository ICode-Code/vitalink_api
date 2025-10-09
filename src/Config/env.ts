import dotenv from 'dotenv'
dotenv.config();


interface Env 
{
    DB_HOST: string;
    DB_USER: string;
    DB_PASS: string;
    DB_NAME: string;
    PORT: number
}

const env: Env = {
    DB_HOST: process.env.DB_HOST!,
    DB_USER: process.env.DB_USER!,
    DB_PASS: process.env.DB_PASS!,
    DB_NAME: process.env.DB_NAME!,
    PORT: Number(process.env.PORT)
}

export default env;