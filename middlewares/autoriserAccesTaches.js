const Tache = require('../models/tache.model');
const utilisateurModel = require('../models/utilisateur.model');

/**
 * Middleware pour vérifier si l'utilisateur peut accéder/modifier/supprimer une tâche
 */
const autoriserAccesTaches = async (req, res, next) => {
  try {
    const user = req.user; // défini par le middleware protéger (JWT)
    const tacheId = req.params.id;

    // Vérifie si la route concerne une tâche spécifique
    if (!tacheId) {
      return next(); // aucune tâche spécifique, accès autorisé pour POST
    }

    const tache = await Tache.findById(tacheId).populate('createur');

    if (!tache) {
      return res.status(404).json({ message: 'Tâche non trouvée' });
    }

    // Administrateur général : accès complet
    if (user.role === 'admin') {
      return next();
    }

    // Chef de catégorie : peut gérer les tâches de sa catégorie
    if (user.role === 'chefCategorie' && tache.categorie.toString() === user.categorie.toString()) {
      return next();
    }

    // Utilisateur simple : peut gérer uniquement ses propres tâches
    if (tache.createur._id.toString() === user._id.toString()) {
      return next();
    }

    return res.status(403).json({ message: 'Accès refusé' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

module.exports = autoriserAccesTaches;
