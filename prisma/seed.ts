import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Admin user
  const adminPassword = await hash("admin123", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@bloque.cl" },
    update: {},
    create: {
      name: "Administrador",
      email: "admin@bloque.cl",
      password: adminPassword,
      role: "SUPER_ADMIN",
      phone: "+56963037492",
    },
  });
  console.log("✅ Admin user:", admin.email);

  // Office
  const office = await prisma.office.upsert({
    where: { slug: "oficina-manquehue" },
    update: {},
    create: {
      name: "Oficina Metro Manquehue",
      slug: "oficina-manquehue",
      description: "Oficina profesional completamente equipada en Las Condes, a pasos de Metro Manquehue.",
      address: "Las Condes, Santiago, Chile",
      floor: "Piso 8",
      latitude: -33.3975,
      longitude: -70.5675,
    },
  });
  console.log("✅ Office:", office.name);

  // Blocks
  const blockAM = await prisma.block.upsert({
    where: { id: "block-am" },
    update: {},
    create: { id: "block-am", type: "AM", label: "Mañana", startTime: "08:00", endTime: "14:00", officeId: office.id },
  });
  const blockPM = await prisma.block.upsert({
    where: { id: "block-pm" },
    update: {},
    create: { id: "block-pm", type: "PM", label: "Tarde", startTime: "14:00", endTime: "20:00", officeId: office.id },
  });
  console.log("✅ Blocks: AM + PM");

  // Pricing (Mon-Fri: $35.000, Sat: $25.000)
  for (const block of [blockAM, blockPM]) {
    for (let day = 1; day <= 5; day++) {
      await prisma.pricing.upsert({
        where: { blockId_dayOfWeek_validFrom: { blockId: block.id, dayOfWeek: day, validFrom: new Date("2024-01-01") } },
        update: {},
        create: { blockId: block.id, dayOfWeek: day, price: 35000, validFrom: new Date("2024-01-01") },
      });
    }
    await prisma.pricing.upsert({
      where: { blockId_dayOfWeek_validFrom: { blockId: block.id, dayOfWeek: 6, validFrom: new Date("2024-01-01") } },
      update: {},
      create: { blockId: block.id, dayOfWeek: 6, price: 25000, validFrom: new Date("2024-01-01") },
    });
  }
  console.log("✅ Pricing matrix configured");

  // Amenities
  const amenities = [
    { name: "WiFi Alta Velocidad", icon: "Wifi" },
    { name: "Kitchenette", icon: "Coffee" },
    { name: "Sala de Espera", icon: "Sofa" },
    { name: "Escritorio Ergonómico", icon: "Monitor" },
    { name: "Dirección Comercial", icon: "MapPin" },
    { name: "Aire Acondicionado", icon: "Wind" },
  ];
  for (const a of amenities) {
    const amenity = await prisma.amenity.upsert({
      where: { name: a.name }, update: {}, create: a,
    });
    await prisma.officeAmenity.upsert({
      where: { officeId_amenityId: { officeId: office.id, amenityId: amenity.id } },
      update: {},
      create: { officeId: office.id, amenityId: amenity.id },
    });
  }
  console.log("✅ Amenities linked");

  console.log("\n🎉 Seed complete!");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
