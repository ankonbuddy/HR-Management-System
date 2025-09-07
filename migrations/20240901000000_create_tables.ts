// migrations/20240901000000_create_tables.js
/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
    // HR Users table
    await knex.schema.createTable('hr_users', (table) => {
      table.increments('id').primary();
      table.string('email').unique().notNullable();
      table.string('password_hash').notNullable();
      table.string('name').notNullable();
      table.timestamps(true, true);
    });
  
    // Employees table
    await knex.schema.createTable('employees', (table) => {
      table.increments('id').primary();
      table.string('name').notNullable();
      table.integer('age').notNullable();
      table.string('designation').notNullable();
      table.date('hiring_date').notNullable();
      table.date('date_of_birth').notNullable();
      table.decimal('salary', 10, 2).notNullable();
      table.string('photo_path').nullable();
      table.timestamps(true, true);
      table.timestamp('deleted_at').nullable(); // For soft delete
    });
  
    // Attendance table
    await knex.schema.createTable('attendance', (table) => {
      table.increments('id').primary();
      table.integer('employee_id').unsigned().notNullable();
      table.date('date').notNullable();
      table.time('check_in_time').notNullable();
      table.timestamps(true, true);
  
      table.foreign('employee_id').references('id').inTable('employees');
      table.unique(['employee_id', 'date']);
    });
  };
  
  /**
   * @param { import("knex").Knex } knex
   * @returns { Promise<void> }
   */
  exports.down = async function(knex) {
    await knex.schema.dropTable('attendance');
    await knex.schema.dropTable('employees');
    await knex.schema.dropTable('hr_users');
  };