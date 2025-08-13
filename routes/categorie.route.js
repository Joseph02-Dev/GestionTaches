const express = require('express');
const router = express.Router();
const { proteger } = require('../middlewares/auth.middleware');
const categorieController = require('../controllers/categorie.controller');

// GET catégories → publique
router.get('/', categorieController.getCategories);

// // GET une catégorie → publique
// router.get('/:id', categorieController.getCategorieById);

// Créer catégorie → protégé
router.post('/', proteger, categorieController.creerCategorie);

// Modifier catégorie → protégé
router.put('/:id', proteger, categorieController.modifierCategorie);

// Supprimer catégorie → protégé
router.delete('/:id', proteger, categorieController.supprimerCategorie);

module.exports = router;
