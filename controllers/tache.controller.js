const Tache = require('../models/tache.model');
const Categorie = require('../models/categorie.model');

// 📌 Créer une tâche
exports.creerTache = async (req, res) => {
  try {
    const { titre, description, categorie } = req.body;

    if (!titre || !categorie) {
      return res.status(400).json({ message: 'Titre et catégorie requis' });
    }

    // Vérifier que la catégorie existe
    const categorieExistante = await Categorie.findById(categorie);
    if (!categorieExistante) {
      return res.status(404).json({ message: '😔Catégorie introuvable' });
    }

    // Si MEMBRE → il ne peut créer que dans la catégorie de son chef
    if (req.utilisateur.role === 'MEMBRE') {
      if (String(req.utilisateur.categorie) !== String(categorie)) {
        return res.status(403).json({ message: '🧏🏽 Vous ne pouvez créer que dans votre catégorie' });
      }
    }

    const tache = await Tache.create({
      titre,
      description,
      categorie,
      createur: req.utilisateur._id
    });

    res.status(201).json(tache);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// 📌 Récupérer les tâches
exports.getTaches = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1; // page actuelle, par défaut 1
    const limit = parseInt(req.query.limit) || 5; // nombre d'éléments par page
    const skip = (page - 1) * limit;

    const filtre = req.filtreTaches || {};

    const total = await Tache.countDocuments(filtre); // nombre total de tâches
    const taches = await Tache.find(filtre)
      .populate('createur categorie')
      .skip(skip)
      .limit(limit);

    res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      taches
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};


// 📌 Modifier une tâche
exports.modifierTache = async (req, res) => {
  try {
    const tache = await Tache.findById(req.params.id);

    if (!tache) {
      return res.status(404).json({ message: 'Tâche introuvable' });
    }

    // Vérification des droits
    if (
      req.utilisateur.role !== 'ADMIN' &&
      !(req.utilisateur.role === 'CHEF_CATEGORIE' && String(tache.categorie) === String(req.utilisateur.categorie)) &&
      !(req.utilisateur.role === 'MEMBRE' && String(tache.createur) === String(req.utilisateur._id))
    ) {
      return res.status(403).json({ message: 'Action interdite' });
    }

    const tacheModifiee = await Tache.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(tacheModifiee);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// 📌 Supprimer une tâche
exports.supprimerTache = async (req, res) => {
  try {
    const tache = await Tache.findById(req.params.id);

    if (!tache) {
      return res.status(404).json({ message: 'Tâche introuvable' });
    }

    // Vérification des droits
    if (
      req.utilisateur.role !== 'ADMIN' &&
      !(req.utilisateur.role === 'CHEF_CATEGORIE' && String(tache.categorie) === String(req.utilisateur.categorie)) &&
      !(req.utilisateur.role === 'MEMBRE' && String(tache.createur) === String(req.utilisateur._id))
    ) {
      return res.status(403).json({ message: 'Action interdite' });
    }

    await tache.deleteOne();
    res.json({ message: 'Tâche supprimée avec succès' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};
