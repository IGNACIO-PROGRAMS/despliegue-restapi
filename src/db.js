import {createPool} from 'mysql2/promise'
import {
    DB_HOST,
    DB_USER,
    DB_PASSWORD,
    DB_PORT,
    DB_DATABASE
} from './config.js'

export const pool = createPool({
    /*host: 'mysql', //host: 'localhost',
    user: 'root',
    password: 'root',
    port: 3306,
    database: 'companydb'*/
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
    port: DB_PORT,
    database: DB_DATABASE   
})