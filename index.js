const express =require("express") 
const app=express()
const port=3001
app.use(express.json())
app.listen(port,()=>{
    console.log(`server is running at : ${port}`);
})

app.get("/books",async (req,res)=>{
    try {
        res.json({message: "Books are returned"})
    } catch (error) {
        res.json({error: error.message})
    }
})
app.get("/books/:id",async (req,res)=>{
    try {
        const {id}=req.params
        res.json({message: `${id} Book is returned`})
    } catch (error) {
        res.json({error: error.message})
    }
})

app.post("/books",async (req,res)=>{
    try {
        const {name,desc}=req.body
        res.json({message: `${name} was created ${desc}`})
    } catch (error) {
        res.json({error: error.message})
    }
})

app.delete("/books/:id",async (req,res)=>{
    try {
        const {id}=req.params
        res.status(200).json({message: `${id} Book is deleted`})
    } catch (error) {
        res.json({error: error.message})
    }
})