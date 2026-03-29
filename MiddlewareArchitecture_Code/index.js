import express from "express"

const app = express()
let port = 4000

app.use(express.json())

app.use((req,res,next)=>{
    console.log("Middleware 1")
    next()
})

app.use((req,res,next)=>{
    console.log("Middleware 2")  // here, stopping flow intentionally
    next()
})

app.use((req,res,next)=>{
    console.log("Middleware 3")  // here, stopping flow intentionally
    res.json({
        message:"Error occured"
    })
})

app.get("/api/users",(req,res)=>{
    console.log("Route handler")
    res.json({
        message:"User fetched successfully"
    })
})

app.listen(port,()=>{
    console.log(`server is listening on port ${port}`)
})