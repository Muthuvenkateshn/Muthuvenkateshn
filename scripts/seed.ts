import bcrypt from 'bcryptjs';
import { dbConnect } from '../lib/mongodb';
import User from '../lib/models/User';
import Client from '../lib/models/Client';

async function seed() {
  await dbConnect();

  const adminPassword = await bcrypt.hash('admin123', 10);
  const userPassword = await bcrypt.hash('user123', 10);

  await User.updateOne(
    { username: 'admin' },
    { username: 'admin', password: adminPassword, fullName: 'Super Admin', role: 'admin' },
    { upsert: true }
  );

  await User.updateOne(
    { username: 'user1' },
    { username: 'user1', password: userPassword, fullName: 'John Doe', role: 'user' },
    { upsert: true }
  );

  await Client.updateOne(
    { name: 'Acme Corp' },
    { name: 'Acme Corp', email: 'contact@acme.com', phone: '555-0100', createdBy: 'admin' },
    { upsert: true }
  );

  await Client.updateOne(
    { name: 'Tech Solutions' },
    { name: 'Tech Solutions', email: 'info@tech.com', phone: '555-0101', createdBy: 'user1' },
    { upsert: true }
  );

  console.log('Seed complete');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
