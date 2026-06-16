const express = require("express");
const userRoutes = require("./router/user.route");
const productRoutes = require("./router/product.route");
const app = express();  
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
module.exports = app;