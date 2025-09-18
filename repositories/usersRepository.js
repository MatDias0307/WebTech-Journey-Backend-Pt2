const db = require("../db/db.js");

async function find(email) {
  const user = await db("users")
    .where({ email })
    .first();
  
  return user;
}

async function create(user) {
  const [createdUser] = await db("users")
    .insert(user)
    .returning("*");
  
  return createdUser;
}

async function remove(id) {
  const deleted = await db("users")
    .where({ id: Number(id) })
    .del();
  
  return deleted;
}

module.exports = {
  find,
  create,
  remove
};