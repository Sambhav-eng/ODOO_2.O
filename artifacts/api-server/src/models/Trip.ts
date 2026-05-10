import mongoose, { type Document, type Model, Schema } from "mongoose";

export type TripStatus = "Upcoming" | "Past" | "Draft";

export interface ITrip extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  status: TripStatus;
  budget: number;
  spent: number;
  coverGradient: string;
  coverColor: string;
  createdAt: Date;
  updatedAt: Date;
}

const tripSchema = new Schema<ITrip>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    destination: { type: String, required: true, trim: true, maxlength: 200 },
    startDate: { type: String, required: true },
    endDate: { type: String, required: true },
    status: {
      type: String,
      enum: ["Upcoming", "Past", "Draft"],
      default: "Upcoming",
    },
    budget: { type: Number, default: 0, min: 0 },
    spent: { type: Number, default: 0, min: 0 },
    coverGradient: {
      type: String,
      default: "linear-gradient(135deg, #8B5CF6, #6D28D9)",
    },
    coverColor: { type: String, default: "#8B5CF6" },
  },
  { timestamps: true },
);

export const Trip: Model<ITrip> =
  mongoose.models["Trip"] ?? mongoose.model<ITrip>("Trip", tripSchema);
