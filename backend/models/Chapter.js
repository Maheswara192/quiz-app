const mongoose = require('mongoose');

const chapterSchema = new mongoose.Schema({
  grade: { type: String, required: true },
  subject: { type: String, required: true },
  title: { type: String, required: true },
  pdf_page: { type: Number, default: 1 },
  chapter_index: { type: Number, required: true },
  content: { type: String, default: '' },
}, { timestamps: true });

// Convert _id to id for frontend compatibility
chapterSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
  }
});

module.exports = mongoose.model('Chapter', chapterSchema);
