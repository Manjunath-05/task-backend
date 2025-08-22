const mongoose= require('mongoose');

const taskschema = new mongoose.Schema({
     title: {
        type:string,
        required:true,

     },
     completed: {
        type:Boolean,
        default: false,

     }
});

module.exports=mongoose.model('Task', taskschema);