import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';
import { authOptions } from '@/lib/auth';
import { dbConnect } from '@/lib/mongodb';
import Client from '@/lib/models/Client';

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const body = await request.json();
  await dbConnect();
  const existing = await Client.findById(params.id);
  if (!existing) return NextResponse.json({ message: 'Not Found' }, { status: 404 });

  if (session.user.role !== 'admin' && existing.createdBy !== session.user.username) {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  const updated = await Client.findByIdAndUpdate(params.id, { ...body, updatedAt: new Date() }, { new: true });
  return NextResponse.json(updated);
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  await dbConnect();
  const existing = await Client.findById(params.id);
  if (!existing) return NextResponse.json({ message: 'Not Found' }, { status: 404 });

  if (session.user.role !== 'admin' && existing.createdBy !== session.user.username) {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  await Client.findByIdAndDelete(params.id);
  return NextResponse.json({ message: 'Deleted' });
}
