import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
    await knex.schema
        // 1. Events Table
        .createTable("events", (table) => {
            table.increments("id").primary();
            table.string("title").notNullable();
            table.string("location").notNullable();      
            table.text("description");                   
            table.dateTime("date").notNullable();
            table.integer("total_seats").notNullable();
            table.timestamps(true, true); 
        })
        // 2. Seats Table
        .createTable("seats", (table) => {
            table.increments("id").primary();
            table.integer("event_id")
                .references("id")
                .inTable("events")
                .onDelete("CASCADE");
            table.string("seat_number").notNullable();
            table.enum("status", ["available", "reserved", "booked"]).defaultTo("available");
            table.decimal("price", 10, 2).notNullable(); // Stores ticket cost (KES 1500)
            table.integer("version").defaultTo(1); 
        })
        // 3. Reservations Table
        .createTable("reservations", (table) => {
            table.increments("id").primary();
            table.integer("seat_id")
                .references("id")
                .inTable("seats")
                .onDelete("CASCADE");
            table.string("user_id").notNullable(); 
            table.timestamp("expires_at").notNullable();
            table.timestamps(true, true);
        });
}

export async function down(knex: Knex): Promise<void> {
    // Reverse order drop
    await knex.schema
        .dropTableIfExists("reservations")
        .dropTableIfExists("seats")
        .dropTableIfExists("events");
}