import config from "../Config/Config";
import { Client, ID, TablesDB, Storage, Query, Permission, Role } from "appwrite";

const postPermissions = (userId, status) => [
    Permission.read(Role.user(userId)),
    Permission.update(Role.user(userId)),
    Permission.delete(Role.user(userId)),
    ...(status === "active" ? [Permission.read(Role.any())] : []),
]

export class Service {
    client = new Client();
    tablesDB;
    bucket;

    constructor() {
        this.client
            .setEndpoint(config.appwriteUrl)
            .setProject(config.appwriteProjectId);

        this.tablesDB = new TablesDB(this.client);
        this.bucket = new Storage(this.client);
    }

    async createPost({title,content,featuredImage,status,userId}) {
        try {
            return await this.tablesDB.createRow({
                databaseId: config.appwriteDataBaseId,
                tableId: config.appwriteCollectionId,
                rowId: ID.unique(),
                data: {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId,
                },
                permissions: postPermissions(userId, status),
            });
        } catch (error) {
            console.error("Appwrite service :: createPost :: error", error);
            throw error;
        }
    }
    async updatePost(rowId, {title,content,featuredImage,status,userId}){
        try {
            return await this.tablesDB.updateRow({
                databaseId: config.appwriteDataBaseId,
                tableId: config.appwriteCollectionId,
                rowId,
                data: {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId,
                },
                permissions: postPermissions(userId, status),
            })
        } catch (error) {
            console.error("Appwrite service :: updatePost :: error", error);
            throw error
        }
    }
    async deletePost(rowId){
        try {
            await this.tablesDB.deleteRow(
                {
                    databaseId : config.appwriteDataBaseId,
                    tableId : config.appwriteCollectionId,
                    rowId : rowId
                }
            )
            return true
        } catch (error) {
            console.error("Appwrite service :: deletePost :: error", error);
            throw error
        }
        
    }

    async getPost(rowId){
        try {
            return await this.tablesDB.getRow(
                config.appwriteDataBaseId,
                config.appwriteCollectionId,
                rowId
            )
        } catch (error) {
            console.error("Appwrite service :: getPost :: error",error);
            throw error
        }
    }

    async getPosts( queries = [Query.equal("status","active")]){
        try {
            return await this.tablesDB.listRows(
                config.appwriteDataBaseId,
                config.appwriteCollectionId,
                queries,
            )
        } catch (error) {
            console.error("Appwrite service :: getPosts :: error",error);
            throw error
        }
    }

    // file uplod service 

    async uploadFile(file, userId, status){
        try {
            if (!userId) {
                throw new Error("A signed-in user is required to upload a post image.")
            }
            return await this.bucket.createFile({
                bucketId: config.appwriteBucketId,
                fileId: ID.unique(),
                file,
                permissions: postPermissions(userId, status),
            })
        } catch (error) {
            console.error("Appwrite service :: uploadFile :: error",error);
            throw error
        }
    }

    async updateFilePermissions(fileId, userId, status){
        try {
            return await this.bucket.updateFile({
                bucketId: config.appwriteBucketId,
                fileId,
                permissions: postPermissions(userId, status),
            })
        } catch (error) {
            console.error("Appwrite service :: updateFilePermissions :: error", error);
            throw error
        }
    }

    async deleteFile(fileId){
        try {
            await this.bucket.deleteFile(
                config.appwriteBucketId,
                fileId
            )
            return true
        } catch (error) {
            console.error("Appwrite service :: deleteFile :: error",error);
            throw error
        }
    }

    getFileView(fileId){
        return this.bucket.getFileView({
            bucketId: config.appwriteBucketId,
            fileId,
        })
    }
}
const service = new Service();


export default service;