import 'dotenv/config';
import prisma from './lib/prisma';
import bcrypt from 'bcryptjs';

async function main() {
  const phone_number = '9640252025';
  const password = 'krishnawp27';
  const hashedPassword = await bcrypt.hash(password, 10);

  const existingAdmin = await prisma.worker.findUnique({
    where: { phone_number },
  });

  if (existingAdmin) {
    console.log(`User with phone ${phone_number} already exists. Updating password and setting role to ADMIN...`);
    await prisma.worker.update({
      where: { phone_number },
      data: {
        passwordHash: hashedPassword,
        worker_type: 'ADMIN',
        name: 'Krishna',
      },
    });
    console.log('Updated existing account to ADMIN.');
  } else {
    console.log(`Creating new admin user with phone ${phone_number}...`);
    await prisma.worker.create({
      data: {
        name: 'Krishna',
        phone_number,
        passwordHash: hashedPassword,
        worker_type: 'ADMIN',
      },
    });
    console.log('Successfully created new admin account for Krishna.');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
