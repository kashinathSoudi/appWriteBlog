import config from '../Config/Config'
import {Client , Account , ID} from "appwrite"

export class Authservice {
    client = new Client();
    account;

    constructor(){
        this.client
        .setEndpoint(config.appwriteUrl)
        .setProject(config.appwriteProjectId);
        this.account = new Account(this.client);
    }

    async createAccount({email , password , name}){
        const userAccount = await this.account.create({
            userId : ID.unique(),
            email : email,
            password : password,
            name : name
        })
        if (userAccount) {
            await this.login({email,password})
        }
        return userAccount
    }
    async login({email , password}){
        return await this.account.createEmailPasswordSession({
            email : email,
            password : password
        })
    }

    async getCurrentUser(){
        try {
            return await this.account.get();
        } 
        catch (error) {
            if (error.code === 401) {
                return null
            }
            throw error
        }
    }

    async logout(){
        return await this.account.deleteSessions()
    }
}

const authservice = new Authservice();
export default authservice;