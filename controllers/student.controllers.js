const { Student } = require("../models");

const index = async (req, res) => {
  try {
    const { name, class_room, major } = req.query;

    const where = {};
    if (name) where.name = name;
    if (class_room) where.class_room = class_room;
    if (major) where.major = major;

    const data = await Student.findAll({
      where: Object.keys(where).length ? where : undefined,
    });

    if (!data || data.length === 0) {
      return res.status(404).json({ message: "Data not found!" });
    }

    return res.json({ message: "Student fetch success!", data });
  } catch (e) {
    return res.status(500).json({ message: "DB ERROR", error: e.message });
  }
};

const detail = async (req, res) => {
  try {
    const data = await Student.findByPk(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Student not found!" });
    }

    return res.json({ message: "Student detail fetch success!", data });
  } catch (e) {
    return res.status(500).json({ message: "DB ERROR", error: e.message });
  }
};

const store = async (req, res) => {
  try {
    const { name, class_room, major } = req.body;

    if (!name || !class_room || !major) {
      return res.status(400).json({
        message: "name, class_room, and major are required!",
      });
    }

    const data = await Student.create({ name, class_room, major });

    return res.status(201).json({
      message: "Student created successfully!",
      data,
    });
  } catch (e) {
    return res.status(500).json({ message: "DB ERROR", error: e.message });
  }
};

const update = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findByPk(id);

    if (!student) {
      return res.status(404).json({ message: "Student not found!" });
    }

    const { name, class_room, major } = req.body;

    await student.update({
      name: name || student.name,
      class_room: class_room || student.class_room,
      major: major || student.major,
    });

    return res.json({
      message: "Student updated successfully!",
      data: student,
    });
  } catch (e) {
    return res.status(500).json({ message: "DB ERROR", error: e.message });
  }
};

const destroy = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findByPk(id);

    if (!student) {
      return res.status(404).json({ message: "Student not found!" });
    }

    await student.destroy();

    return res.json({ message: "Student deleted successfully!" });
  } catch (e) {
    return res.status(500).json({ message: "DB ERROR", error: e.message });
  }
};

module.exports = { index, detail, store, update, destroy };
