import { SignJWT } from 'jose';
import { NextResponse } from 'next/server';

const secret = new TextEncoder().encode('secret1');

export async function POST(req: Request) {
  const { username, password } = await req.json();

  if (username === 'admin' && password === 'password') {
    const jwt = await new SignJWT({ id: 1, username, role: 'user' })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('1h')
      .sign(secret);

    return NextResponse.json({ token: jwt });
  }

  return NextResponse.json({ error: 'Невірний логін або пароль' }, { status: 401 });
}