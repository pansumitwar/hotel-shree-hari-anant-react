import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  orderBy,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "./firebase";

export type Booking = {
  id: string;
  name: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomType?: string;
  createdAt: string;
};

export type BookingInput = Omit<Booking, "id" | "createdAt">;

function assertDb() {
  if (!isFirebaseConfigured() || !db) {
    throw new Error(
      "Firebase is not configured. Add keys to .env.local (see FIREBASE-SETUP.md)."
    );
  }
  return db;
}

export async function getBookings(): Promise<Booking[]> {
  const database = assertDb();
  const snap = await getDocs(
    query(collection(database, "bookings"), orderBy("createdAt", "desc"))
  );
  return snap.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      name: data.name as string,
      phone: data.phone as string,
      email: data.email as string,
      checkIn: data.checkIn as string,
      checkOut: data.checkOut as string,
      guests: data.guests as number,
      roomType: data.roomType as string | undefined,
      createdAt: data.createdAt as string,
    };
  });
}

export async function saveBooking(
  input: BookingInput
): Promise<Booking> {
  const database = assertDb();
  const createdAt = new Date().toISOString();
  const ref = await addDoc(collection(database, "bookings"), {
    ...input,
    createdAt,
  });
  return { id: ref.id, ...input, createdAt };
}

export async function deleteBooking(id: string): Promise<void> {
  const database = assertDb();
  await deleteDoc(doc(database, "bookings", id));
}
