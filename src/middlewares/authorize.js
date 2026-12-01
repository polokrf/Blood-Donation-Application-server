const { findUserByEmail } = require('../modules/users/user.service');

// Allows only users whose stored role is exactly "Admin".
const requireAdmin = async (req, res, next) => {
  try {
    const user = await findUserByEmail(req.token_email);

    if (!user || user.role !== 'Admin') {
      return res.status(403).send({ message: 'forbiden access' });
    }

    return next();
  } catch (error) {
    return next(error);
  }
};

// Allows users whose stored role is "Admin" or "Volunteer".
const requireAdminOrVolunteer = async (req, res, next) => {
  try {
    const user = await findUserByEmail(req.token_email);

    if (!user || (user.role !== 'Admin' && user.role !== 'Volunteer')) {
      return res.status(403).send({ message: 'forbiden access' });
    }

    return next();
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  requireAdmin,
  requireAdminOrVolunteer,
};
