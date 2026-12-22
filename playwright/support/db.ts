import { Pool } from "pg";
import { Kysely, PostgresDialect, CamelCasePlugin } from "kysely";

import { LunarBase, Mission, Reservation, Ticket } from "./types";

interface Database {
  lunar_bases: LunarBase,
  missions: Mission,
  reservations: Reservation,
  tickets: Ticket
}

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error('Defina DATABASE_URL (veja .env.example).');

const dialect = new PostgresDialect({
  pool: new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
  }),
});

export const db = new Kysely<Database>({
  dialect,
  plugins: [new CamelCasePlugin()]
});

// ---- lunar_bases ----

export async function cleanLunarBase(id: string) {
  const missions = await db
    .selectFrom('missions')
    .select('id')
    .where('baseId', '=', id)
    .execute()

  for (const mission of missions) {
    await deleteTicket(mission.id)
    await deleteReservation(mission.id)
    await deleteMission(mission.id)
  }

  await deleteLunarBase(id)
}

export async function cleanAndInsertLunarBase(lunarBase: LunarBase) {
  await cleanLunarBase(lunarBase.id)
  await insertLunarBase(lunarBase)
}

export async function insertLunarBase(lunarBase: LunarBase) {
  await db.insertInto("lunar_bases")
  .values(lunarBase)
  .execute()
}

export async function deleteLunarBase(id: string) {
  await db
  .deleteFrom('lunar_bases')
  .where('id', '=', id)
  .execute()
}

// ---- missions ----

export async function cleanMission(mission: Mission) {
  await deleteTicket(mission.id)
  await deleteReservation(mission.id)
  await deleteMission(mission.id)
}
export async function cleanAndInsertMission(mission: Mission){
  await cleanMission(mission)
  await insertMission(mission)
}
export async function insertMission(mission: Mission) {
  await db.insertInto("missions")
  .values(mission)
  .execute()
}

export async function deleteMission(id: string) {
  await db
  .deleteFrom('missions')
  .where('id','=',id)
  .execute()
}

// ---- reservations ----

export async function insertReservation(reservation: Reservation) {
  await db.insertInto("reservations")
  .values(reservation)
  .execute()
}

export async function deleteReservation(missionId: string) {
  await db
  .deleteFrom('reservations')
  .where('missionId','=',missionId)
  .execute()
}

// ---- tickets ----

export async function insertTickets(tickets: Ticket[]) {
  await db.insertInto("tickets")
  .values(tickets)
  .execute()
}

export async function deleteTicket(missionId: string) {
  await db
  .deleteFrom('tickets')
  .where('missionId','=',missionId)
  .execute()
}
