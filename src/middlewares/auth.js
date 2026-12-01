const admin = require('../config/firebase');

const verifyToken = async (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization) {
    return res.status(401).send({ message: 'unauthrizaed access' });
  }

  const token = authorization.split(' ')[1];

  if (!token) {
    return res.status(401).send({ message: 'unauthrizaed access' });
  }

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    req.token_email = decoded.email;
    return next();
  } catch {
    return res.status(401).send({ message: 'unauthrizaed access' });
  }
};

module.exports = { verifyToken };
