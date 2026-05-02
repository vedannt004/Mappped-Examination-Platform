import mongoose from 'mongoose';

const SubmissionSchema = new mongoose.Schema({
  examId: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam', required: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  answers: [{
    questionIndex: Number,
    answerText: String,
    isCorrect: Boolean, // populated after grading
  }],
  proctoringLogs: {
    tabSwitches: { type: Number, default: 0 },
    faceMissingCount: { type: Number, default: 0 },
    multipleFacesCount: { type: Number, default: 0 },
    cameraOffCount: { type: Number, default: 0 },
    micOffCount: { type: Number, default: 0 },
  },
  score: { type: Number, default: 0 },
  maxScore: { type: Number },
  status: { type: String, enum: ['pending', 'graded'], default: 'pending' },
  submittedAt: { type: Date, default: Date.now },
});

export default mongoose.models.Submission || mongoose.model('Submission', SubmissionSchema);
