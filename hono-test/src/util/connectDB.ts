import mongoose from "mongoose";

const URI = process.env.MONGODB_URI;

export const connectDb = async () => {
  try {
    if (!URI) {
      console.log("uri baihgui bna");
      return;
    }

    await mongoose.connect(URI);
    console.log("DB amjilttai holbogdloo");
  } catch (error) {
    console.log("BD holbogdhod aldaa garlaa", error);
  }
};
