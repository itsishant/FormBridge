import mongoose from "mongoose"

export const connection = async () => {
    try{
        await mongoose.connect("");
        console.log("Connect to db")
    } catch (error) {
        console.log(`error while connecting ${error}`)
    }
}
