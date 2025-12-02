import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const response = await fetch(`${process.env.CADASTRE_API_URL}/departments`);

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Erreur lors de la récupération des départements' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Departments API error:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}
