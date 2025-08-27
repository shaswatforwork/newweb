import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.product.upsert({
    where: { sku: 'ARDUINO-UNO-R3' },
    update: {},
    create: {
      sku: 'ARDUINO-UNO-R3',
      title: 'Arduino UNO R3 (ATmega328P)',
      description: 'Classic Arduino UNO R3—perfect for beginners & projects.',
      category: 'Development Boards',
      pricePaise: 79900,
      stock: 50,
      images: ['https://via.placeholder.com/800x600?text=Arduino+UNO+R3']
    }
  });

  await prisma.product.upsert({
    where: { sku: 'ESP32-WROOM' },
    update: {},
    create: {
      sku: 'ESP32-WROOM',
      title: 'ESP32 WROOM WiFi+BT Module',
      description: 'Dual-core ESP32 module for IoT with WiFi & Bluetooth.',
      category: 'WiFi Modules',
      pricePaise: 34900,
      stock: 100,
      images: ['https://via.placeholder.com/800x600?text=ESP32+WROOM']
    }
  });

  await prisma.product.upsert({
    where: { sku: 'DHT11-SENSOR' },
    update: {},
    create: {
      sku: 'DHT11-SENSOR',
      title: 'DHT11 Temperature & Humidity Sensor',
      description: 'Basic temp/humidity sensor for Arduino/ESP projects.',
      category: 'Sensors',
      pricePaise: 12900,
      stock: 200,
      images: ['https://via.placeholder.com/800x600?text=DHT11+Sensor']
    }
  });

  console.log('Seed complete.');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
