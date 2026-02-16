import prisma from "../configs/prisma"
import { Inngest, step } from "inngest";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "Prj-Mgt" });

//Inngest Function To Save User Data To a Database 
const syncUserCreation = inngest.createFunction(
    {id:"sync-user-from-clerk"},
    {event:"Clerk/user.created"},
    async({event})=>{
        const {data} = event
        await prisma.user.create(
            {
                data:{
                    id: data.id,
                    email: data?.email_addresses[0]?.email_addresses,
                    name:data?.first_name +" "+ data?.last_name,
                    image : data?.image_url,
                }
            }
        )
    }
)

//Inngest function to delete a user from the database
const syncUserDeletion = inngest.createFunction(
    {id:"delete-user-from-clerk"},
    {event:"Clerk/user.deleted"},
    async({event})=>{
        const {data} = event
        await prisma.user.delete(
            {
                where:{
                    id:data.id,
                }
            }
        )
    }
)

//Inngest function Update the User data in the database
const syncUserUpdation = inngest.createFunction(
    {id:"update-user-from-clerk"},
    {event:"Clerk/user.updated"},
    async({event})=>{
        const {data} = event
        await prisma.user.create(
            {
                where:{
                    id:data.id
                }
                data:{
                    id: data.id,
                    email: data?.email_addresses[0]?.email_addresses,
                    name:data?.first_name +" "+ data?.last_name,
                    image : data?.image_url,
                }
            }
        )
    }
)

// Create an empty array where we'll export future Inngest functions
export const functions = [];