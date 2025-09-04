import { IndexType, Permission } from "node-appwrite"
import { db, answerTable } from "@/utils/name"
import { tablesDB } from "./config"


export default async function createAnswerTable() {
    // Creating Answer Table
    await tablesDB.createTable(db, answerTable, answerTable, [Permission.read("any"), Permission.read("users"), Permission.create("users"), Permission.delete("users"), Permission.update("users")])

    console.log('Answer table Created');

    // Creating Answer Column
    await Promise.all([tablesDB.createStringColumn(db, answerTable, "content", 10000, true), tablesDB.createStringColumn(db, answerTable, "questionId", 50, true), tablesDB.createStringColumn(db, answerTable, "authorId", 50, true)])

    console.log("Answer Columns created");

}