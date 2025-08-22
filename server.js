const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config;
const taskRoutes = require('./routes/taskRoutes');

const app = express();
app.use(express.json());
app.use(cors())
app.use('/api/tasks', taskRoutes); // fixed typo

// connect to mongodb atlas

const startserver = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('Mongo DB Connected');

        app.listen(process.env.PORT, () => {
            console.log(`server is running on port ${process.env.PORT}`);
        });
    } catch (err) {
        console.error('error in connecting mongo db:', err);
        process.exit(1);
    }
};

startserver();