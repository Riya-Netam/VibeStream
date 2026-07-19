import mongoose from "mongoose";

const RoomSchema=new mongoose.Schema({

roomCode:{
type:String,
required:true
},

members:[String],

videoState:{

playing:{
type:Boolean,
default:false
},

currentTime:{
type:Number,
default:0
}

},

createdAt:{

type:Date,
default:Date.now

}

});

export default mongoose.models.Room ||
mongoose.model(
"Room",
RoomSchema
);