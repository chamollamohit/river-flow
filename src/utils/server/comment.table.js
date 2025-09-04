import { IndexType, Permission } from "node-appwrite"
import { db, commentTable } from "@/utils/name"
import { tablesDB } from "./config"


export default async function createCommentTable() {
    // Creating Comment Table
    await tablesDB.createTable(db, commentTable, commentTable, [Permission.read("any"), Permission.read("users"), Permission.create("users"), Permission.delete("users"), Permission.update("users")])

    console.log('Comment table Created');

    // Creating Comment Column
    await Promise.all([tablesDB.createStringColumn(db, commentTable, "content", 10000, true), tablesDB.createEnumColumn(db, commentTable, "types", ["answer", "question"], true), tablesDB.createStringColumn(db, commentTable, "typeId", 50, true), tablesDB.createStringColumn(db, commentTable, "authorId", 50, true, undefined, true)])

    console.log("Comment Columns created");

}