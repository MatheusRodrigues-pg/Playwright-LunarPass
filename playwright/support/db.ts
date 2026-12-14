import { Pool } from "pg";
import { Kysely, PostgresDialect, CamelCasePlugin } from "kysely";

import { Mission, Reservation, Ticket } from "./types";

interface Database {
  missions: Mission,
  reservations: Reservation,
  tickets: Ticket
}

const dialect = new PostgresDialect({
  pool: new Pool({
    connectionString:
      "postgresql://postgres:ke850u4oHvOlbvCu@db.ngecrgbobpytfelutyfu.supabase.co:5432/postgres",
    ssl: { rejectUnauthorized: false },
  }),
});

export const db = new Kysely<Database>({
  dialect,
  plugins: [new CamelCasePlugin()]
});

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

export async function deleteReservation(missionId: string) {
  await db
  .deleteFrom('reservations')
  .where('missionId','=',missionId)
  .execute()
}

// ---- tickets ----

export async function deleteTicket(missionId: string) {
  await db
  .deleteFrom('tickets')
  .where('missionId','=',missionId)
  .execute()
}
