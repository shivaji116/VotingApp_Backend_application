const mongoose=require('mongoose');
const bcrypt=require('bcrypt')


//define the person schema
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    },
    email:{
        type:String
    },
    address:{
        type:String,
        required:true
    },
    aadharCardNumber:{
        type:Number,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:['voter','admin'],
        default:'voter'
    },
    isVoted:{
        type:Boolean,
        default:false 
    }

})

userSchema.pre('save',async function(){
    const user=this;

    //Hash the password only if it is   been modified (or it is new)
    if(!user.isModified('password')) return;

    try{
        //hash password generation
        const salt=await bcrypt.genSalt(10);

        //hash password 
        const hashedPassword=await bcrypt.hash(user.password,salt);

        //override plain password with hashed one
        user.password=hashedPassword;
    }catch(err){
        throw err;
    }

})

userSchema.methods.comparePassword=async function (candidatePassword){
        try{
            //use bcrypt to compare the provided password with the hashed password
            const isMatch=await bcrypt.compare(candidatePassword,this.password);
            return isMatch;

        }catch(err){
            throw err;
        }
}

const User=mongoose.model('User',userSchema);
module.exports=User;