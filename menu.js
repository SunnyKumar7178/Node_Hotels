const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    price:{
        type:String,
        require:true
    },
    taste:{
        type:String,
        enum:["spicy", "sweet", "sour"],
        require:true
    },
    is_Drink:{
        type:Boolean,
        default:false
    },
    ingredients:{
        type:["String"],
        default:[]
    },
    num_sales:{
        type:Number,
        default:0
    }
});

const MenuItem = mongoose.model('MenuItem',menuItemSchema);
module.exports=MenuItem;