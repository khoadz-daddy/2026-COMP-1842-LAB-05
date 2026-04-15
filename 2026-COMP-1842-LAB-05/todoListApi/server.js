const express = require("express");
const app = express();
const mongoose = require("mongoose");
// Bỏ dòng: const bodyParser = require("body-parser");

const routes = require("./api/routes/todoListRoutes");
const Task = require("./api/models/todoListModel"); // Load model tại đây để chắc chắn nó được đăng ký

mongoose.Promise = global.Promise;

// Kết nối MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/todolist")
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.error("Could not connect to MongoDB", err));

// Thay bodyParser bằng express
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

routes(app);

app.listen(3000, () => {
    console.log("API server running on port 3000");
});