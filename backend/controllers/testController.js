// backend/controllers/testController.js
const Test = require("../models/Test");

exports.createTest = async (req, res) => {
  try {
    const payload = req.body;
    if (!payload.title) return res.status(400).json({ success:false, message: "Title required" });

    // attach creator
    payload.createdBy = req.user._id;

    // calculate total marks
    payload.totalMarks = payload.questions ? payload.questions.reduce((s,q) => s + (q.marks||0), 0) : 0;

    const test = await Test.create(payload);
    return res.json({ success:true, test });
  } catch (err) {
    console.error("CREATE TEST ERR:", err);
    return res.status(500).json({ success:false, message: "Server error" });
  }
};

exports.listTests = async (req, res) => {
  try {
    const tests = await Test.find().sort({ createdAt: -1 }).lean();
    return res.json({ success:true, tests });
  } catch (err) {
    console.error("LIST TESTS ERR:", err);
    return res.status(500).json({ success:false });
  }
};

exports.getTest = async (req, res) => {
  try {
    const test = await Test.findById(req.params.id).lean();
    if (!test) return res.status(404).json({ success:false, message: "Not found" });
    return res.json({ success:true, test });
  } catch (err) {
    console.error("GET TEST ERR:", err);
    return res.status(500).json({ success:false });
  }
};
