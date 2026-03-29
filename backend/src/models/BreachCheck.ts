import mongoose, { Schema, type Document, type Model, type Types } from 'mongoose';

export interface IBreachSummary {
  name: string;
  title: string;
  breachDate: string;
  addedDate: string;
  description: string;
  dataClasses: string[];
  isVerified: boolean;
  isFabricated: boolean;
  isSensitive: boolean;
  isRetired: boolean;
  isSpamList: boolean;
  logoPath?: string;
}

export interface IBreachCheck extends Document {
  userId: Types.ObjectId;
  email: string;
  breaches: IBreachSummary[];
  breachCount: number;
  checkedAt: Date;
  source: 'hibp' | 'mock';
}

const breachSummarySchema = new Schema<IBreachSummary>(
  {
    name: { type: String, required: true },
    title: { type: String, required: true },
    breachDate: { type: String, required: true },
    addedDate: { type: String, required: true },
    description: { type: String, required: true },
    dataClasses: [{ type: String }],
    isVerified: { type: Boolean, default: true },
    isFabricated: { type: Boolean, default: false },
    isSensitive: { type: Boolean, default: false },
    isRetired: { type: Boolean, default: false },
    isSpamList: { type: Boolean, default: false },
    logoPath: { type: String },
  },
  { _id: false }
);

const breachCheckSchema = new Schema<IBreachCheck>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    breaches: [breachSummarySchema],
    breachCount: { type: Number, required: true, default: 0 },
    checkedAt: { type: Date, default: () => new Date() },
    source: { type: String, enum: ['hibp', 'mock'], required: true },
  },
  { timestamps: true }
);

breachCheckSchema.index({ userId: 1, checkedAt: -1 });

export const BreachCheck: Model<IBreachCheck> = mongoose.model<IBreachCheck>(
  'BreachCheck',
  breachCheckSchema
);
