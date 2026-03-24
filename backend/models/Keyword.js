const mongoose = require('mongoose');

const keywordSchema = new mongoose.Schema({
  chapter_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Chapter', required: true },
  word: { type: String, required: true },
  explanation: { type: String },
}, { timestamps: true });

// Convert _id to id for frontend compatibility
keywordSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
  }
});

module.exports = mongoose.model('Keyword', keywordSchema);
