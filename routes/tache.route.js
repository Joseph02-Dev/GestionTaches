const express = require('express');
const router = express.Router();
const { proteger } = require('../middlewares/auth.middleware');
const autoriserAccesTaches = require('../middlewares/autoriserAccesTaches');
const tacheController = require('../controllers/tache.controller');

// GET toutes les tâches → publique
router.get('/', tacheController.getTaches);

// // GET une tâche par ID → publique
// router.get('/:id', tacheController.getTacheById);

// Créer une tâche → protégé
router.post('/', proteger, autoriserAccesTaches, tacheController.creerTache);

// Modifier une tâche → protégé
router.put('/:id', proteger, autoriserAccesTaches, tacheController.modifierTache);

// Supprimer une tâche → protégé
router.delete('/:id', proteger, autoriserAccesTaches, tacheController.supprimerTache);

module.exports = router;
