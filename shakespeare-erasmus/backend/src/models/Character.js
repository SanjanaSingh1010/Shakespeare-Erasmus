const mongoose = require('mongoose');

const characterSchema = new mongoose.Schema({
  name: String,
  title: String,
  description: String,
  quote: String,
  image: String,
  strengths: [String],
  personality: {
    courage: Number,
    thinking: Number,
    emotion: Number,
    peace: Number
  },
  playAppearances: [String],
  relatedCharacters: [String],
  archetypes: [String],
  metadata: {
    playCount: Number,
    popularityScore: Number
  }
}, { timestamps: true });

module.exports = mongoose.model('Character', characterSchema);
