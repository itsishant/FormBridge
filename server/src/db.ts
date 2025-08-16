import mongoose from "mongoose";
import { connection } from "./utils/dbconnection";
import { UserSchema } from "./utils/userSchema";

connection();

export const user = mongoose.model("user", UserSchema);
