const Task= require('../models/Task');

// CRUD methods
//listings all the tasks
const getTasks= async(requestAnimationFrame,res) => {
    const tasks = await Task.find();
    res.json(tasks);
};

//create tasks
const createTask= async(req,res) => {
    const {title} =req.body;
    const task= new Task({title});
    await task.save();
    res.status(201).json(task);
};

//deleting the task
const deleteTask= async(req,res) => {
    await Task.findByIdAndDeletre(req.params.id);
    res.json({message:'task deleted successfulyy!!'})
};

module.exports = {
    getTasks,
    createTask,
    deleteTask
};
