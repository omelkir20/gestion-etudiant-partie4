const jwt = require('jsonwebtoken');

/**
 * Middleware d'authentification JWT.
 * Vérifie le token Bearer dans l'en-tête Authorization.
 */
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Accès refusé. Token manquant.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Token invalide ou expiré.' });
  }
};

/**
 * Middleware de vérification du rôle admin.
 * À utiliser après authMiddleware.
 */
const adminMiddleware = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Accès refusé. Rôle admin requis.' });
  }
};

module.exports = { authMiddleware, adminMiddleware };
