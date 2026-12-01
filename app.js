const express = require('express');
const session = require('express-session');
const methodOverride = require('method-override');
const { connectDB } = require('./db');
const router = require('./router/userRouter');
const b_router = require('./router/blogRouter');

const app = express()
connectDB()

app.set("view engine","ejs")

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(session({
    secret:"wpiegnksnf",
    resave:false,
    saveUninitialized:false
}))

app.use(methodOverride("_method"))


app.use("/",router)
app.use("/",b_router)

app.listen(3000 , () => {
    console.log("running...");
})