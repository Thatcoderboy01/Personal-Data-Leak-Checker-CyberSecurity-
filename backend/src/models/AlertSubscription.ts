import mongoose, { Schema, type Document, type Model, type Types } from 'mongoose';

export interface IAlertSubscription extends Document {
  userId: Types.ObjectId;
  email: string;
  lastKnownBreachCount: number;
  lastCheckedAt: Date;
  active: boolean;
}

const alertSubscriptionSchema = new Schema<IAlertSubscription>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    lastKnownBreachCount: { type: Number, default: 0 },
    lastCheckedAt: { type: Date, default: () => new Date() },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const AlertSubscription: Model<IAlertSubscription> = mongoose.model<IAlertSubscription>(
  'AlertSubscription',
  alertSubscriptionSchema
);
