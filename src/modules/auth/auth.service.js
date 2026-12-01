const { findUserByEmail } = require('../users/user.service');

async function getUserRole(email) {
  const user = await findUserByEmail(email);
  return user?.role || 'Donor';
}

module.exports = { getUserRole };
