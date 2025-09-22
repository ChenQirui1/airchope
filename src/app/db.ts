import { JSONFilePreset } from "lowdb/node";

interface Booking {
  id: number;
  name: string;
  date: string;
}

// Read or create db.json
const defaultData = { bookings: [] as Booking[] };
const db = await JSONFilePreset("db.json", defaultData);

//export db engine
export default db;
