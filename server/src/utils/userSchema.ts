import mongoose from "mongoose"

interface user {
    username: string,
    password: string
}

type User = Pick<user, "username" | "password" >

export const UserSchema = new mongoose.Schema<User>({
    username: {type: String, required: true, unique: true},
    password: { type: String, required: true }
})
