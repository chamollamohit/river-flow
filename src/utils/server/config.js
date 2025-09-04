import { TablesDB } from "appwrite";
import { Avatars, Client, Databases, Storage, Users, TablesDB } from "node-appwrite"

let client = new Client();

client
    .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_HOST_URL) // Your API Endpoint
    .setProject(process.env.NEXT_PUBLIC_PROJECT_ID) // Your project ID
    .setKey(process.env.APPWRITE_PRIVATE_KEY)
    ;

const databases = new Databases(client)
const avatars = new Avatars(client)
const storage = new Storage(client)
const users = new Users(Client)
const tablesDB = new TablesDB(client)

export {
    client, users, databases, avatars, storage, tablesDB
}