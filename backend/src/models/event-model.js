import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Başlık zorunludur."],
    },
    description: {
      type: String,
      required: [true, "Açıklama zorunludur."],
    },
    date: {
      type: Date,
      required: [true, "Tarih zorunludur."],
    },
    location: {
      type: String,
      required: [true, "Konum zorunludur."],
    },
    category: {
      type: String,
      required: [true, "Kategori zorunludur."],
    },
    capacity: {
      type: Number,
      required: [true, "Kapasite zorunludur."],
      min: [1, "Kapasite en az 1 olmalıdır."],
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Etkinlik sahibi (owner) zorunludur."],
    },
  },
  {
    timestamps: true,
  }
);

const Event = mongoose.model("Event", eventSchema);

export default Event;