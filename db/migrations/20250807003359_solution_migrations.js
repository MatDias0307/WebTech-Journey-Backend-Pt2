async function up(knex) {
  await knex.schema.createTable("agents", (table) => {
    table.increments("id").primary();
    table.string("nome").notNullable();
    table.date("dataDeIncorporacao").notNullable();
    table.string("cargo").notNullable();
  });

  await knex.schema.createTable("cases", (table) => {
    table.increments("id").primary();
    table.string("titulo").notNullable();
    table.string("descricao").notNullable();
    table.string("status").notNullable();
    table.integer("agente_id").references("id").inTable("agents").nullable().onDelete("set null");
  });

  await knex.schema.createTable("users", (table) => {
    table.increments("id").primary();
    table.string("nome").notNullable();
    table.string("email").unique().notNullable();
    table.string("senha").notNullable();
  });
}

async function down(knex) {
  await knex.schema.dropTableIfExists("users");
  await knex.schema.dropTableIfExists("cases");
  await knex.schema.dropTableIfExists("agents");
}

module.exports = {
  up,
  down,
};
