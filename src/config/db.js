import mongoose from "mongoose";

export async function connectDB(connectionUri) {
  try {
    const res = await mongoose.connect(connectionUri, {
      dbName: "db_moment",
    });
    console.log("successfully connected to mongodb");
  } catch (err) {
    console.log("error connecting mongodb", err);
  }
}

