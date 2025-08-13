const mongoose = require('mongoose');

const categorieSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  chef: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'utilisateur',
    required: true,
  }
}, { timestamps: true });

module.exports = mongoose.model('Categorie', categorieSchema);
