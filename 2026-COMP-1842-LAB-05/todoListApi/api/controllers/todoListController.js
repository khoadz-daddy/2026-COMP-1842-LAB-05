const mongoose = require("mongoose");
const Task = mongoose.model("Tasks");

exports.list_all_tasks = async (req, res) => {
    try {
        const tasks = await Task.find({});
        res.json(tasks);
    } catch (err) {
        res.status(500).send(err);
    }
};

exports.create_a_task = async (req, res) => {
    const newTask = new Task(req.body);
    try {
        const task = await newTask.save();
        res.json(task);
    } catch (err) {
        res.status(500).send(err);
    }
};

exports.read_a_task = async (req, res) => {
    try {
        const task = await Task.findById(req.params.taskId);
        res.json(task);
    } catch (err) {
        res.status(500).send(err);
    }
};

exports.update_a_task = async (req, res) => {
    try {
        // { new: true } trả về task sau khi update
        const task = await Task.findOneAndUpdate(
            { _id: req.params.taskId },
            req.body,
            { new: true }
        );
        res.json(task);
    } catch (err) {
        res.status(500).send(err);
    }
};

exports.delete_a_task = async (req, res) => {
    try {
        const result = await Task.deleteOne({ _id: req.params.taskId });
        if (result.deletedCount === 0) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.json({ message: "Task deleted" });
    } catch (err) {
        res.status(500).send(err);
    }
};