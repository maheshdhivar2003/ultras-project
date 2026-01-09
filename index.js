const express = require("express");
const bodyparser = require("body-parser");
const user_route = require("./Router/user");
const admin_route = require("./Router/admin");
const fileUpload = require("express-fileupload");
require("dotenv").config();

const app = express();
app.use(fileUpload());


app.use(express.static("public/"));

app.use(bodyparser.urlencoded({extended:true}));


app.use("/",user_route);
app.use("/admin",admin_route);


app.listen(process.env.port || 1000);
    