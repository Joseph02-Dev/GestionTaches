const Categorie = require('../models/categorie.model');

// 📌 Créer une catégorie (ADMIN uniquement)
exports.creerCategorie = async (req, res) => {
  try {
    const { nom, chef } = req.body;

    // Vérif des champs
    if (!nom || !chef) {
      return res.status(400).json({ message: 'Nom et chef requis' });
    }

    const categorie = await Categorie.create({ nom, chef });
    res.status(201).json(categorie);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// 📌 Récupérer toutes les catégories (ADMIN) ou seulement celle(s) du chef
exports.getCategories = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    const total = await Categorie.countDocuments();
    const categories = await Categorie.find()
      .populate('chef')
      .skip(skip)
      .limit(limit);

    res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      categories
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// 📌 Mettre à jour une catégorie (ADMIN uniquement)
exports.modifierCategorie = async (req, res) => {
  try {
    const categorie = await Categorie.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!categorie) {
      return res.status(404).json({ message: 'Catégorie non trouvée' });
    }
    res.json(categorie);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// 📌 Supprimer une catégorie (ADMIN uniquement)
exports.supprimerCategorie = async (req, res) => {
  try {
    const categorie = await Categorie.findByIdAndDelete(req.params.id);
    if (!categorie) {
      return res.status(404).json({ message: 'Catégorie non trouvée' });
    }
    res.json({ message: 'Catégorie supprimée avec succès' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};
