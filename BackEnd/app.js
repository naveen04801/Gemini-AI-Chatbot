import express from "express";
import "dotenv/config";

import cors from 'cors';

/// routes

import chatRoutes from './routes/chatRoutes.js'

const app= express();

/// middleware

app.use(express.json())
app.use(cors())

// const port =3000;

const port =process.env.PORT || 3000;

app.get('/',(req,res)=>{
   res.send("Hello Running")
})

app.use('/api/chat',chatRoutes)

app.listen(port, () => {
    console.log(`Running on port ${port}`);
});