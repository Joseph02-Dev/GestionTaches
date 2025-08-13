const jwt = require('jsonwebtoken');
const Utilisateur = require('../models/utilisateur.model');

exports.proteger = async (req, res, next) => {
  let token;

  // Vérifier si un token est présent dans l'en-tête
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Récupérer le token
      token = req.headers.authorization.split(' ')[1];

      // Vérifier le token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Chercher l'utilisateur lié au token
      req.utilisateur = await Utilisateur.findById(decoded.id).select('-motDePasse');

      if (!req.utilisateur) {
        return res.status(401).json({ message: 'Utilisateur introuvable' });
      }

      next();
    } catch (error) {
      return res.status(401).json({ message: 'Token invalide ou expiré' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Accès refusé, pas de token' });
  }
};
//...............................................
exports.autoriserRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.utilisateur.role)) {
      return res.status(403).json({ message: 'Accès interdit pour ce rôle' });
    }
    next();
  };
};
