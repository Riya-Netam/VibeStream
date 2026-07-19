import mongoose from "mongoose";

const WatchPartySchema=new mongoose.Schema({

roomCode:{
type:String,
required:true,
unique:true
},

host:{
type:String,
required:true
},

participants:[{
type:String
}],

playing:{
type:Boolean,
default:false
},

currentTime:{
type:Number,
default:0
}

},
{
timestamps:true
}
);

export default mongoose.models.WatchParty ||
mongoose.model(
"WatchParty",
WatchPartySchema
);