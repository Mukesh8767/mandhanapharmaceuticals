import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

export async function GET(request: NextRequest) {
  const path = request.nextUrl.searchParams.get('path');
  const token = request.nextUrl.searchParams.get('token');

  // Verify secret token to prevent unauthorized revalidation calls
  const secret = process.env.REVALIDATION_TOKEN || 'mandhana_reval_secret_1989';
  if (token !== secret) {
    return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
  }

  if (path) {
    try {
      // Revalidate the path on demand
      revalidatePath(path);
      return NextResponse.json({ revalidated: true, now: Date.now(), path });
    } catch (err: any) {
      return NextResponse.json({ message: err.message }, { status: 500 });
    }
  }

  return NextResponse.json({
    revalidated: false,
    message: 'Missing path parameter',
  });
}
