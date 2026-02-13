import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import { dbConnect } from '@/lib/mongodb';
import Client from '@/lib/models/Client';
import User from '@/lib/models/User';
import Navbar from '@/components/Navbar';
import ClientTable from '@/components/ClientTable';
import UserTable from '@/components/UserTable';

export default async function DashboardPage({ searchParams }: { searchParams: { tab?: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect('/login');

  await dbConnect();

  const clientFilter = session.user.role === 'admin' ? {} : { createdBy: session.user.username };
  const [clients, totalClients, myClients, users] = await Promise.all([
    Client.find(clientFilter).sort({ createdAt: -1 }).lean(),
    Client.countDocuments({}),
    Client.countDocuments({ createdBy: session.user.username }),
    session.user.role === 'admin' ? User.find({}).select('-password').lean() : Promise.resolve([])
  ]);

  const totalUsers = session.user.role === 'admin' ? await User.countDocuments({}) : 0;

  return (
    <main className="mx-auto max-w-6xl p-4 md:p-8">
      <Navbar role={session.user.role} username={session.user.username} />
      <section className="mb-6 grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-lg"><p className="text-sm text-indigo-100">Total Clients</p><p className="text-2xl font-bold">{totalClients}</p></article>
        <article className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-lg"><p className="text-sm text-indigo-100">My Clients</p><p className="text-2xl font-bold">{myClients}</p></article>
        {session.user.role === 'admin' && <article className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-lg"><p className="text-sm text-indigo-100">Total Users</p><p className="text-2xl font-bold">{totalUsers}</p></article>}
      </section>

      {(searchParams.tab ?? 'clients') === 'users' && session.user.role === 'admin' ? (
        <UserTable initialUsers={JSON.parse(JSON.stringify(users))} />
      ) : (
        <ClientTable initialClients={JSON.parse(JSON.stringify(clients))} canManageAll={session.user.role === 'admin'} />
      )}
    </main>
  );
}
