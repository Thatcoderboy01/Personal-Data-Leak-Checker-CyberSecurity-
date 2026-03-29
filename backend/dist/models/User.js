import mongoose, { Schema } from 'mongoose';
const userSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        index: true,
    },
    passwordHash: { type: String, required: true },
    emailVerified: { type: Boolean, default: false },
    otpHash: { type: String },
    otpExpiresAt: { type: Date },
    refreshTokenVersion: { type: Number, default: 0 },
}, { timestamps: true });
export const User = mongoose.model('User', userSchema);
//# sourceMappingURL=User.js.map