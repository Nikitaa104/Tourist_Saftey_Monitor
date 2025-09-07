
const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
  location: { type: String, required: true },
  description: { type: String, required: true },
  comments: [
    {
      text: { type: String, required: true },
      createdAt: { type: Date, default: Date.now }
    }
  ],
  reactions: {
    likes: { type: Number, default: 0 }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Issue', issueSchema);



