export { default } from 'next-auth/middleware';

export const config = {
  matcher: ['/dashboard/:path*', '/api/clients/:path*', '/api/users/:path*']
};
