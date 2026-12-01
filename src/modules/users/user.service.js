const { ObjectId } = require('mongodb');
const { getCollection } = require('../../database/mongo');
const { COLLECTIONS } = require('../../database/collections');

const getUsersCollection = () => getCollection(COLLECTIONS.USERS);

async function findUserByEmail(email) {
  const users = await getUsersCollection();
  return users.findOne({ email });
}

async function getUsers({ status, limit, skip }) {
  const users = await getUsersCollection();
  const query = {};

  if (status) {
    query.status = status;
  }

  const cursor = users.find(query).limit(Number(limit)).skip(Number(skip));
  const result = await cursor.toArray();
  const dataCount = await users.countDocuments(query);

  return { result, dataCount };
}

async function getProfile(email) {
  const users = await getUsersCollection();
  const query = {};

  if (email) {
    query.email = email;
  }

  return users.findOne(query);
}

async function createUser(userInfo) {
  const users = await getUsersCollection();

  userInfo.role = 'Donor';
  userInfo.status = 'Active';
  userInfo.createAt = new Date();

  const existingUser = await users.findOne({ email: userInfo.email });

  if (existingUser) {
    return { duplicate: true };
  }

  return { duplicate: false, result: await users.insertOne(userInfo) };
}

async function updateProfile(id, userInfo) {
  const users = await getUsersCollection();
  const bloodGroup = userInfo.blood_group.toUpperCase();

  return users.updateOne(
    { _id: new ObjectId(id) },
    { $set: { ...userInfo, blood_group: bloodGroup } }
  );
}

async function updateRole(id, role) {
  const users = await getUsersCollection();

  return users.updateOne(
    { _id: new ObjectId(id) },
    { $set: { role } }
  );
}

async function updateStatus(id, status) {
  const users = await getUsersCollection();

  return users.updateOne(
    { _id: new ObjectId(id) },
    { $set: { status } }
  );
}

async function searchDonors(data) {
  const users = await getUsersCollection();
  const query = { role: 'Donor', status: 'Active' };

  if (data) {
    query.$or = [
      { blood_group: { $regex: data.blood_group, $options: 'i' } },
      { district: { $regex: data.district, $options: 'i' } },
      { upazaila: { $regex: data.upazaila, $options: 'i' } },
    ];
  }

  return users.find(query).toArray();
}

module.exports = {
  findUserByEmail,
  getUsers,
  getProfile,
  createUser,
  updateProfile,
  updateRole,
  updateStatus,
  searchDonors,
};
