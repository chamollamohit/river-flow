import { IndexType, Permission } from "node-appwrite"
import { db, voteTable } from "@/utils/name"
import { tablesDB } from "./config"


export default async function createvoteTable() {
    // Creating Vote Table
    await tablesDB.createTable(db, voteTable, voteTable, [Permission.read("any"), Permission.read("users"), Permission.create("users"), Permission.delete("users"), Permission.update("users")])

    console.log('Vote Table Created');

    // Creating Vote Column
    await Promise.all([tablesDB.createEnumColumn(db, voteTable, "types", ["question", "answer"], true), tablesDB.createStringColumn(db, voteTable, "typeId", 50, true), tablesDB.createEnumColumn(db, voteTable, "voteStatus", ["upvoted", "downvoted"], true), tablesDB.createStringColumn(db, voteTable, "voteById", 50, true)])

    console.log("Vote Columns created");

}