// import { MongoClient } from "mongodb";

// Import For Mongoose

import mongoose from "mongoose";

try {

  await mongoose.connect(process.env.ATLAS_URI);

  console.log('Connected to MongoDB')

} catch (e) {
  console.error(e);
}

export default mongoose.connection;
