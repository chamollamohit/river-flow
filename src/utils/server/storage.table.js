import { IndexType, Permission } from "node-appwrite"
import { questionAttachmentBucket } from "@/utils/name"
import { storage } from "./config"


export default async function getOrCreateStorage() {
    try {
        // Connecting Storage
        await storage.getBucket(questionAttachmentBucket)
        console.log("Storage Connected");
    } catch (error) {
        try {
            // Creating & Connecting Storage
            await storage.createBucket(questionAttachmentBucket, questionAttachmentBucket, [Permission.read("any"), Permission.read("users"), Permission.create("users"), Permission.delete("users"), Permission.update("users")], false, undefined, undefined, ["jpg", "png", "gif", "jpeg", "webp", "heic"])

            console.log("Storage Created & Connected");
        } catch (error) {
            console.error("Error Creating Storage", error)
        }
    }
}