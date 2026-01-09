const express = require("express");
const route = express.Router();



const exe = require("../connection");

route.get("/",function(req,res){
    res.render("admin/index.ejs");
});

route.get("/about_company",async function(req,res){
    var data = await exe(`SELECT * FROM about_company`);
    var obj ={"about_company":data};
    res.render("admin/about_company.ejs",obj);
});


route.post("/about_company",async function(req,res){
    var d = req.body;

var sql = `
UPDATE about_company SET
    company_name = '${d.company_name}',
    company_mobile = '${d.company_mobile}',
    company_email = '${d.company_email}',
    company_address = '${d.company_address}',
    company_what = '${d.company_what}',
    youtube = '${d.youtube}',
    inst = '${d.inst}',
    telegram = '${d.telegram}'
WHERE id =1;
`;
 

     var data = await exe(sql);
     res.redirect("/admin/about_company");

    
});

route.get("/slider",function(req,res){
    res.render("admin/slider.ejs")
})

route.post("/slider_data",function(req,res){
    res.send(req.body);
})


module.exports = route;

// CREATE TABLE about_company (
//     id INT PRIMARY KEY AUTO_INCREMENT ,
//     company_name VARCHAR(255),
//     company_mobile VARCHAR(12),
//     company_email VARCHAR(255),
//     company_address TEXT,
//     company_what VARCHAR(50),
//     youtube TEXT,
//     inst TEXT,
//     telegram TEXT
// );






