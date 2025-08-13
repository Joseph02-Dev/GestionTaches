const mongoose = require('mongoose');

const tacheSchema = new mongoose.Schema({
  titre: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  categorie: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Categorie',
    required: true,
  },
  createur: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'utilisateur',
    required: true,
  }
}, { timestamps: true });

module.exports = mongoose.model('Tache', tacheSchema);
