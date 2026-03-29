import mongoose, { Schema } from 'mongoose';
const alertSubscriptionSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    lastKnownBreachCount: { type: Number, default: 0 },
    lastCheckedAt: { type: Date, default: () => new Date() },
    active: { type: Boolean, default: true },
}, { timestamps: true });
export const AlertSubscription = mongoose.model('AlertSubscription', alertSubscriptionSchema);
//# sourceMappingURL=AlertSubscription.js.map