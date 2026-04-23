import { Knex } from "knex";

// Clear existing data to avoid duplicates (order matters because of Foreign Keys!)
export async function seed(knex: Knex): Promise<void> {
  await knex("seats").del();
  await knex("events").del();

  const [event] = await knex("events").insert({
    title: "Nairobi Tech Summit 2026",
    location: "KICC",
    description: "Tech gathering",
    date: new Date("2026-06-01").toISOString(),
    total_seats: 50                 
  }).returning("id");

  const seats = [];
  for (let i = 1; i <= 50; i++) {
    seats.push({
      event_id: event.id,
      seat_number: `S-${i.toString().padStart(3, '0')}`,
      status: "available",
      price: 1500.00,
      version: 1                 
    });
  }

  await knex("seats").insert(seats);

  console.log(`✅ Seeded: 1 Event and ${seats.length} Seats.`);
}
