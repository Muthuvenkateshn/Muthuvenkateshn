import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { authOptions } from '@/lib/auth';
import { dbConnect } from '@/lib/mongodb';
import User from '@/lib/models/User';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== 'admin') {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  await dbConnect();
  const users = await User.find({}).select('-password').sort({ createdAt: -1 }).lean();
  return NextResponse.json(users);
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== 'admin') {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  const body = await request.json();
  await dbConnect();

  const hashedPassword = await bcrypt.hash(body.password, 10);
  const created = await User.create({ ...body, password: hashedPassword });
  const safeUser = created.toObject();
  delete safeUser.password;
  return NextResponse.json(safeUser, { status: 201 });
}
