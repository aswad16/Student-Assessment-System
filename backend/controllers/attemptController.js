// backend/controllers/attemptController.js
const Test = require("../models/Test");
const Attempt = require("../models/Attempt");
const mongoose = require("mongoose");

// scoreQuestion helper (use the version you already had)
function scoreQuestion(q, resp) {
  const marks = q.marks || 0;
  const negative = q.negative || 0;

  if (q.type === "mcq") {
    if (Array.isArray(q.correctAnswer)) {
      const correctSet = new Set(q.correctAnswer.map(String));
      const respSet = new Set([].concat(resp || []).map(String));
      const equal = respSet.size === correctSet.size && [...respSet].every(x => correctSet.has(x));
      return { marksObtained: equal ? marks : -Math.abs(negative), isCorrect: equal };
    } else {
      const ok = String(resp) === String(q.correctAnswer);
      return { marksObtained: ok ? marks : -Math.abs(negative), isCorrect: ok };
    }
  }

  if (q.type === "truefalse") {
    const expected = (typeof q.correctAnswer === "boolean") ? q.correctAnswer : String(q.correctAnswer).toLowerCase() === "true";
    const got = (typeof resp === "boolean") ? resp : String(resp).toLowerCase() === "true";
    const ok = expected === got;
    return { marksObtained: ok ? marks : -Math.abs(negative), isCorrect: ok };
  }

  if (q.type === "fill") {
    if (!q.correctAnswer) return { marksObtained: 0, isCorrect: false };
    const expected = String(q.correctAnswer).trim().toLowerCase();
    const got = (resp || "").toString().trim().toLowerCase();
    const ok = expected === got;
    return { marksObtained: ok ? marks : -Math.abs(negative), isCorrect: ok };
  }

  // subjective
  return { marksObtained: 0, isCorrect: false };
}

// Submit attempt
exports.submitAttempt = async (req, res) => {
  try {
    const { testId } = req.params;
    const { answers } = req.body;
    const userId = req.user && req.user._id;

    if (!userId) return res.status(401).json({ success: false, message: "Unauthorized" });
    if (!answers || !Array.isArray(answers)) return res.status(400).json({ success: false, message: "Answers required" });

    const test = await Test.findById(testId);
    if (!test) return res.status(404).json({ success: false, message: "Test not found" });

    const existing = await Attempt.findOne({ student: userId, test: testId });
    if (existing) return res.status(400).json({ success: false, message: "Test already attempted" });

    const qmap = {};
    test.questions.forEach(q => { qmap[String(q._id)] = q; });

    let total = test.totalMarks || test.questions.reduce((s,q) => s + (q.marks||0), 0);
    let score = 0;
    let manualNeeded = false;
    const savedAnswers = [];

    for (const a of answers) {
      const qid = String(a.questionId);
      const q = qmap[qid];
      if (!q) continue;

      const { marksObtained, isCorrect } = scoreQuestion(q, a.response);

      if (q.type === "subjective") manualNeeded = true;

      score += marksObtained;
      savedAnswers.push({
        questionId: q._id,
        type: q.type,
        response: a.response,
        marksObtained: q.type === "subjective" ? 0 : marksObtained,
        isCorrect: q.type === "subjective" ? false : isCorrect,
      });
    }

    if (score < 0) score = Math.max(score, 0);

    const attempt = await Attempt.create({
      student: userId,
      test: testId,
      answers: savedAnswers,
      score,
      totalMarks: total,
      autoScored: !manualNeeded,
      manualReviewRequired: manualNeeded,
    });

    const payload = { success: true, attempt, score, totalMarks: total, manualReviewRequired: manualNeeded };
    return res.json(payload);
  } catch (err) {
    console.error("SUBMIT ATTEMPT ERR:", err);
    return res.status(500).json({ success:false, message: "Server error" });
  }
};

// Evaluate attempt (teacher)
exports.evaluateAttempt = async (req, res) => {
  try {
    const { attemptId, scores } = req.body;
    if (!attemptId || !scores || !Array.isArray(scores)) {
      return res.status(400).json({ success:false, message: "Invalid payload" });
    }

    const attempt = await Attempt.findById(attemptId).populate("test");
    if (!attempt) return res.status(404).json({ success:false, message: "Attempt not found" });

    const scoreMap = {};
    scores.forEach(s => { scoreMap[String(s.questionId)] = Number(s.marksObtained || 0); });

    let totalScore = 0;
    let totalMarks = attempt.totalMarks || (attempt.test ? attempt.test.questions.reduce((s,q) => s+(q.marks||0),0) : 0);

    for (let ans of attempt.answers) {
      const qid = String(ans.questionId);
      if (scoreMap.hasOwnProperty(qid)) {
        ans.marksObtained = Number(scoreMap[qid]);
        ans.isCorrect = typeof ans.marksObtained === "number" && ans.marksObtained > 0;
      }
      totalScore += Number(ans.marksObtained || 0);
    }

    attempt.score = totalScore;
    attempt.manualReviewRequired = false;
    await attempt.save();

    return res.json({ success:true, attempt, score: totalScore, totalMarks });
  } catch (err) {
    console.error("EVALUATE ATTEMPT ERR:", err);
    return res.status(500).json({ success:false });
  }
};

exports.getHistory = async (req, res) => {
  try {
    const userId = req.user && req.user._id;
    if (!userId) return res.status(401).json({ success:false, message: "Unauthorized" });

    const attempts = await Attempt.find({ student: userId }).populate("test", "title duration totalMarks createdBy").sort({ createdAt: -1 });
    return res.json({ success:true, attempts });
  } catch (err) {
    console.error("GET HISTORY ERR:", err);
    return res.status(500).json({ success:false });
  }
};

exports.getAttemptById = async (req, res) => {
  try {
    const id = req.params.id;
    const attempt = await Attempt.findById(id).populate("test").populate("student", "name email");
    if (!attempt) return res.status(404).json({ success:false, message: "Attempt not found" });
    return res.json({ success:true, attempt });
  } catch (err) {
    console.error("GET ATTEMPT ERR:", err);
    return res.status(500).json({ success:false });
  }
};
