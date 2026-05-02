import mongoose from 'mongoose';

const ExamSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  classId: { type: mongoose.Schema.Types.ObjectId, ref: 'Classroom', required: true },
  type: { type: String, enum: ['mcq', 'subjective', 'dsa'], required: true },
  questions: [{
    questionText: { type: String, required: true },
    options: [String], // for MCQ
    correctAnswer: String, // for MCQ or logic
    testCases: [{ // for DSA
      input: String,
      expectedOutput: String,
    }],
    points: { type: Number, default: 1 },
  }],
  duration: { type: Number, required: true }, // in minutes
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  isProctored: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Exam || mongoose.model('Exam', ExamSchema);
