const express = require("express");
const exe = require("../connection");
const route = express.Router();

route.get("/",async function(req,res){
    var data = await exe(`SELECT * FROM about_company`);
    var obj = {"about_company":data};
    res.render("user/index.ejs",obj);
})


module.exports=route;





