import mongoose from "mongoose";
import debug from 'debug';
import '../env.js';

const mongooseDebug = debug('development:mongoose');

const dbURI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";

mongoose
  .connect(`${dbURI}/Resilient_Uploader`)
  .then(function(){
    mongooseDebug('connected to DB');
  })
  .catch(function(err){
    mongooseDebug(err);
  });

export default mongoose.connection;