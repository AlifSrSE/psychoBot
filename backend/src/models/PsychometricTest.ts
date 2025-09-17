import mongoose, { Document, Schema } from 'mongoose';

export interface IPsychometricTest extends Document {
  borrowerId: string;
  applicationId?: string;
  version: 'v1.0' | 'v2.0';
  questions: Array<{
    id: string;
    dimension: string;
    question: string;
    options: Array<{
      label: string;
      points: number;
    }>;
    type?: 'multiple_choice' | 'likert';
    reverse_coded?: boolean;
  }>;
  responses: Array<{
    questionId: string;
    selectedOption: number;
    points: number;
  }>;
  scores: {
    totalScore: number;
    dimensionScores: Record<string, number>;
    normalizedScore: number; // 0-100 scale
  };
  assessment: {
    riskLevel: 'low' | 'medium' | 'high';
    adjustment: number; // Points to add/subtract from credit score
    traits: Array<{
      dimension: string;
      score: number;
      interpretation: string;
    }>;
  };
  completedAt: Date;
  status: 'in_progress' | 'completed' | 'expired';
}

const PsychometricTestSchema = new Schema<IPsychometricTest>({
  borrowerId: {
    type: String,
    required: true,
    index: true
  },
  applicationId: {
    type: String,
    index: true
  },
  version: {
    type: String,
    enum: ['v1.0', 'v2.0'],
    required: true
  },
  questions: [{
    id: { type: String, required: true },
    dimension: { type: String, required: true },
    question: { type: String, required: true },
    options: [{
      label: { type: String, required: true },
      points: { type: Number, required: true }
    }],
    type: {
      type: String,
      enum: ['multiple_choice', 'likert'],
      default: 'multiple_choice'
    },
    reverse_coded: { type: Boolean, default: false }
  }],
  responses: [{
    questionId: { type: String, required: true },
    selectedOption: { type: Number, required: true },
    points: { type: Number, required: true }
  }],
  scores: {
    totalScore: { type: Number, required: true },
    dimensionScores: { type: Schema.Types.Mixed },
    normalizedScore: { type: Number, required: true, min: 0, max: 100 }
  },
  assessment: {
    riskLevel: {
      type: String,
      enum: ['low', 'medium', 'high'],
      required: true
    },
    adjustment: { type: Number, required: true },
    traits: [{
      dimension: { type: String, required: true },
      score: { type: Number, required: true },
      interpretation: { type: String, required: true }
    }]
  },
  completedAt: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['in_progress', 'completed', 'expired'],
    default: 'in_progress'
  }
}, {
  timestamps: true
});

// Indexes
PsychometricTestSchema.index({ borrowerId: 1, createdAt: -1 });
PsychometricTestSchema.index({ applicationId: 1 });
PsychometricTestSchema.index({ status: 1 });

export default mongoose.model<IPsychometricTest>('PsychometricTest', PsychometricTestSchema);