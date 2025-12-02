import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    const body = await req.json();
    const { adresse, code_postal, departement, limit = 10 } = body;

    if (!adresse || adresse.length < 3) {
      return NextResponse.json({ error: 'Adresse requise (min 3 caractères)' }, { status: 400 });
    }

    const params = new URLSearchParams();
    params.append('adresse', adresse);
    if (code_postal) params.append('code_postal', code_postal);
    if (departement) params.append('departement', departement);
    params.append('limit', limit.toString());

    const response = await fetch(
      `${process.env.CADASTRE_API_URL}/search/address?${params}`,
      {
        headers: {
          'X-API-Key': process.env.CADASTRE_API_KEY!,
        },
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Erreur lors de la recherche cadastrale' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Cadastre API error:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}
