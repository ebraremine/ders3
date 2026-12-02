import dotenv from "dotenv";
dotenv.config();

import bcrypt from "bcryptjs";
import User from "./models/user-model.js";
import Event from "./models/event-model.js";
import { connectDatabase } from "./config/database.js";

const sampleEvents = [
  {
    title: "Yapay Zeka ve Yazılım Semineri",
    description: "Geleceğin yazılımları ve yapay zeka entegrasyonu üzerine seminer.",
    date: new Date("2026-12-15T14:00:00.000Z"),
    location: "Mühendislik Fakültesi Amfi 1",
    category: "Seminer",
    capacity: 100,
  },
  {
    title: "Kampüs Müzik Festivali",
    description: "Öğrenci gruplarının sahne alacağı yıl sonu açık hava konseri.",
    date: new Date("2026-12-20T18:00:00.000Z"),
    location: "Şenlik Alanı",
    category: "Konser",
    capacity: 500,
  },
  {
    title: "React & TypeScript Atölyesi",
    description: "Uygulamalı web geliştirme ve bileşen mimarisi çalıştayı.",
    date: new Date("2026-12-25T10:00:00.000Z"),
    location: "Bilgisayar Lab 2",
    category: "Atölye",
    capacity: 30,
  },
];

async function seed() {
  try {
    await connectDatabase();
    console.log("Veritabanına bağlandı.");

    // 1. Etkinlikleri ve Kullanıcıları Temizle
    await Event.deleteMany({});
    await User.deleteMany({});
    console.log("Eski veriler temizlendi.");

    // 2. Seed Kullanıcısı Oluştur (Parola hash'lenmeli)
    const passwordHash = await bcrypt.hash("seedpassword123", 10);
    const seedUser = await User.create({
      name: "Seed Kullanıcısı",
      email: "seed@ornek.com",
      passwordHash,
    });
    console.log("Seed kullanıcısı oluşturuldu:", seedUser.email);

    // 3. Etkinliklere owner Ekle ve Veritabanına Kaydet
    const eventsWithOwner = sampleEvents.map((event) => ({
      ...event,
      owner: seedUser._id,
    }));

    await Event.insertMany(eventsWithOwner);
    console.log(`${eventsWithOwner.length} örnek etkinlik eklendi.`);

    console.log("Seed işlemi başarıyla tamamlandı!");
    process.exit(0);
  } catch (error) {
    console.error("Seed hatası:", error);
    process.exit(1);
  }
}

seed();