import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';
import { authOptions } from '@/lib/auth';
import { dbConnect } from '@/lib/mongodb';
import Client from '@/lib/models/Client';

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q')?.trim();

  await dbConnect();
  const baseFilter = session.user.role === 'admin' ? {} : { createdBy: session.user.username };
  const filter = q
    ? {
        ...baseFilter,
        $or: [
          { name: { $regex: q, $options: 'i' } },
          { email: { $regex: q, $options: 'i' } },
          { company: { $regex: q, $options: 'i' } }
        ]
      }
    : baseFilter;

  const clients = await Client.find(filter).sort({ createdAt: -1 }).lean();
  return NextResponse.json(clients);
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const body = await request.json();
  await dbConnect();
  const created = await Client.create({ ...body, createdBy: session.user.username, updatedAt: new Date() });
  return NextResponse.json(created, { status: 201 });
}
