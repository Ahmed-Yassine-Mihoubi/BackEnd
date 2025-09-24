import express from 'express'
import mongoose from 'mongoose'
import dotnev from 'dotenv'
import cors from 'cors'
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js'

dotnev.config()

mongoose.connect(process.env.MONGO_URL)
    .then(()=> console.log("connected to database"))
    .catch(err => console.log('failed to connect to the server'))

const app = express()

app.use(express.json())
app.use(cors())

app.use((req, res, next)=>{
    console.log(req.method, req.path)
    next()
})

app.use('/users', userRouter)
app.use('/products', productRouter)

app.use((req,res)=>{
    res.send('invalid path or method')
})

app.listen(process.env.PORT, ()=> console.log(`server is running on https://localhost:${process.env.PORT}/`))
