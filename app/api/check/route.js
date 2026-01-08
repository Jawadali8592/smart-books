import { NextResponse } from 'next/server';

export async function GET(request) {
    try {
        return NextResponse.json({ message: 'Smartbooks working fine 8/8/25 08:00', success: true }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 400 });
    }
}
