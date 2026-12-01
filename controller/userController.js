const bcrypt = require('bcrypt');
const blogModel = require('../model/blogModel');
const userModel = require("../model/userModel");

const register = async (req,resp)=>{
    try {
        const {uname,email,password} = req.body
        const hashPassword = await bcrypt.hash(password,10)
        await userModel.create({uname,email,password:hashPassword})
        resp.redirect("/login")
    } catch (error) {
        console.log(error);
    }
}

const registerForm = (req,resp) =>{
    resp.render("register")
}

const login = async (req,resp) =>{
    try {
        const {uname, password} =req.body
        const user = await userModel.findOne({uname})
        if (user && await bcrypt.compare(password, user.password)) {
            req.session.uname = req.body.uname
            resp.redirect("/dashboard")
        } else {
            resp.redirect("/login")
        }
    } catch (error) {
        console.log(error);
    }
}

const loginForm = (req,resp)=>{
    resp.render("login")
}

const dashboard = async (req,resp) =>{
    try {
        if (!req.session.uname) {
            resp.redirect("/login")
        } else {
            const data = await blogModel.find()
            resp.render("dashboard",{uname:req.session.uname, data})
        }
    } catch (error) {
        console.log(error);
    }
}

const logout = (req,resp)=>{
    req.session.destroy(()=>{
        resp.redirect("/login")
    })
}

module.exports = {register,registerForm,login,loginForm,dashboard,logout}