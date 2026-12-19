import { sequelize } from "./sequelize";
import './models'

export async function initDatabase() {
    await sequelize.sync({alter: true})
    console.log('All models were synchronized successfully.');
}