import { model, Schema } from "mongoose";

import { IToken } from "../interfaces/token.interface";

const tokenSchema = new Schema(
  {
    accessToken: { type: String, required: true },
    refreshToken: { type: String, required: true },
    _userId: { type: Schema.Types.ObjectId, required: true, ref: "User" },
    revoked: { type: Boolean, default: false },
  },
  { timestamps: true, versionKey: false },
);

tokenSchema.index({ _userId: 1, createdAt: -1 });

export const Token = model<IToken>("tokens", tokenSchema);
