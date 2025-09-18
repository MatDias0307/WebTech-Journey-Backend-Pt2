const db = require("../db/db.js");

async function get() {
  const cases = await db("cases");
  return cases;
}

async function find(id) {
  const caseItem = await db("cases")
    .where({ id: Number(id) })
    .first();
  
  return caseItem;
}

async function create(caseData) {
  const [createdCase] = await db("cases")
    .insert(caseData)
    .returning("*");
  
  return createdCase;
}

async function update(updatedData, id) {
  const [updatedCase] = await db("cases")
    .where({ id: Number(id) })
    .update(updatedData)
    .returning("*");
  
  return updatedCase;
}

async function remove(id) {
  const deleted = await db("cases")
    .where({ id: Number(id) })
    .del();
  
  return deleted;
}

module.exports = {
  get,
  find,
  create,
  update,
  remove
};