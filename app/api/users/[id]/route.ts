import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { authOptions } from '@/lib/auth';
import { dbConnect } from '@/lib/mongodb';
import User from '@/lib/models/User';

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== 'admin') {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  const body = await request.json();
  await dbConnect();

  if (body.password) body.password = await bcrypt.hash(body.password, 10);
  else delete body.password;

  const updated = await User.findByIdAndUpdate(params.id, body, { new: true }).select('-password').lean();
  return NextResponse.json(updated);
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== 'admin') {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  await dbConnect();
  const user = await User.findById(params.id);
  if (!user) return NextResponse.json({ message: 'Not Found' }, { status: 404 });
  if (user.username === 'admin') {
    return NextResponse.json({ message: 'Default admin cannot be deleted' }, { status: 400 });
  }

  await User.findByIdAndDelete(params.id);
  return NextResponse.json({ message: 'Deleted' });
}
