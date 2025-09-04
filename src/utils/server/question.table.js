import { IndexType, Permission } from "node-appwrite"
import { db, questionTable } from "@/utils/name"
import { tablesDB } from "./config"


export default async function createQuestionCollection() {
    // Creating Question Table
    await tablesDB.createTable(db, questionTable, questionTable, [Permission.read("any"), Permission.read("users"), Permission.create("users"), Permission.delete("users"), Permission.update("users")])

    console.log('Question table Created');

    // Creating Question Column
    await Promise.all([tablesDB.createStringColumn(db, questionTable, "title", 200, true), tablesDB.createStringColumn(db, questionTable, "content", 10000, true), tablesDB.createStringColumn(db, questionTable, "authorId", 50, true), tablesDB.createStringColumn(db, questionTable, "tags", 200, true, undefined, true), tablesDB.createStringColumn(db, questionTable, "attachementId", 50, false)])

    console.log("Question Columns created");

    // Creating Question Index
    await Promise.all([tablesDB.createIndex(db, questionTable, "title", IndexType.Fulltext, ['title'], ['asc']), tablesDB.createIndex(db, questionTable, "content", IndexType.Fulltext, ['content'], ['asc'])])
}