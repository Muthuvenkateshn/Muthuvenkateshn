'use server';

import { revalidatePath } from 'next/cache';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { dbConnect } from '@/lib/mongodb';
import Client from '@/lib/models/Client';

export async function createClientAction(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user) throw new Error('Unauthorized');

  await dbConnect();
  await Client.create({
    name: String(formData.get('name') || ''),
    email: String(formData.get('email') || ''),
    phone: String(formData.get('phone') || ''),
    company: String(formData.get('company') || ''),
    address: String(formData.get('address') || ''),
    createdBy: session.user.username,
    updatedAt: new Date()
  });

  revalidatePath('/dashboard');
}
