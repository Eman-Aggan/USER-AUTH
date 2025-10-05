// const express = require("express")
import express from "express";
import bcryptjs from "bcryptjs";

const app = express()
const port = 3000;

//in memory 
const users = [];

app.use(express.json())



app.post('/register' ,async(req ,res)=>{
    try{

        const {email, password} = req.body
        const findUser = users.find((data)=> email == data.email)
        if(findUser){
            res.status(400).send("Wrong email or password !")

        }
            //Hashing
            const hashedPassword  = await bcryptjs.hash(password ,10)

            users.push({email ,password: hashedPassword});
            console.log(users)
            res.status(201).send("Registered Successfully !")
        
    }
    catch(err){
        res.status(500).send({message: err.message})

    }
});


app.post("/login" , async (req ,res)=>{
    try{
         const {email, password} = req.body
        const findUser = users.find((data)=> email == data.email)
        if(!findUser){
            res.status(400).send("Wrong email or password !")
    }

    const passwordMatch = await bcryptjs.compare(password , findUser.password)
    if (passwordMatch){
        res.status(200).send("Logged in Successfully !")
    }

    else{
        res.status(400).send("Wrong email or password !")
        }
       
}
    catch (err){
        res.status(500).send({message: err.message});
    }
})
app.listen(port, ()=>{
    console.log(`Server Started on port ${port}`)
});

