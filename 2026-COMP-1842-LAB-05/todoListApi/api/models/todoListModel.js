const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const TaskSchema = new Schema({
    name: {
        type: String,
        required: "Task name is required"
    },
    status: {
        type: String,
        default: "pending"
    },
    created_date: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Tasks", TaskSchema);
