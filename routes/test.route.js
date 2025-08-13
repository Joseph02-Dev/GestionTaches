const express = require('express');
const { proteger, autoriserRoles } = require('../middlewares/auth.middleware');

const router = express.Router();

// Route accessible à tous les utilisateurs connectés
router.get('/profil', proteger, (req, res) => {
  res.json({ message: `Bienvenue ${req.utilisateur.nom}` });
});

// Route accessible uniquement aux admins
router.get('/admin', proteger, autoriserRoles('ADMIN'), (req, res) => {
  res.json({ message: 'Zone admin sécurisée ✅' });
});

module.exports = router;
