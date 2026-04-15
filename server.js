const express = require('express')
const app = express()
const cors = require('cors')
app.use(cors({
    origin:'http://localhost:5173',
    methods:['GET','POST','PUT','DELETE'],
    allowedHeaders:['Content-Type','Authorization']
}))
require('dotenv').config()

const bodyParser = require('body-parser')
app.use(bodyParser.json())
app.use(bodyParser.urlencoded())


const mongoose = require('mongoose')
const mongoConnect = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI).then(()=>{
            console.log('Mongodb is connected!')
        })
    } catch (error) {
        console.log('mongodb is failed',error)
    }
}
mongoConnect();




const commonURL = `/api/v${process.env.VERSION}`

const studentRouter = require('./routes/studentRouter');
app.use(`${commonURL}/student`, studentRouter)


app.listen(process.env.PORT,()=>{
    console.log(`server is running on: http://localhost:${process.env.PORT}`)
})