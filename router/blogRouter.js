const express = require('express');
const { addForm, addBlog, editForm, editBlog, deleteBlog } = require('../controller/blogController');

const b_router = express.Router()

b_router.get("/addBlog",addForm)
b_router.post("/add",addBlog)

b_router.get("/edit/:id",editForm)
b_router.patch("/edit/:id",editBlog)

b_router.delete("/delete/:id",deleteBlog)

module.exports = b_router