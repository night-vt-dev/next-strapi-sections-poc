import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';

export async function POST(req: NextRequest) {
	const secret = req.nextUrl.searchParams.get('secret');
	if (secret !== process.env.REVALIDATE_SECRET) {
		return NextResponse.json({ ok: false }, { status: 401 });
	}
	try {
		const body = await req.json().catch(() => ({}));
		if (body?.slug) {
			revalidatePath(`/${body.slug}`);
			revalidatePath(`/pages/${body.slug}`);
		} else {
			revalidatePath('/');
		}
		return NextResponse.json({ revalidated: true });
	} catch (e) {
		return NextResponse.json({ ok: false }, { status: 500 });
	}
}
