'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Building2, Coins, LogOut, Search, Map, Loader2, Info } from 'lucide-react';
import TextSearchForm from '@/components/dashboard/TextSearchForm';
import ResultsList from '@/components/dashboard/ResultsList';
import { CadastreResult } from '@/lib/types';
import { Alert, AlertDescription } from '@/components/ui/alert';

const MapComponent = dynamic(() => import('@/components/dashboard/MapComponent'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex items-center justify-center bg-muted">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  ),
});

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [credits, setCredits] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [results, setResults] = useState<CadastreResult[]>([]);
  const [drawnPolygon, setDrawnPolygon] = useState<number[][] | null>(null);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        router.push('/login');
        return;
      }

      setUser(session.user);

      const token = session.access_token;
      const response = await fetch('/api/profile', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setCredits(data.profile?.credits || 0);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  const handleTextSearch = async (searchData: any) => {
    if (credits < 1) {
      toast.error('Crédits insuffisants. Veuillez recharger votre compte.');
      return;
    }

    setSearchLoading(true);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        toast.error('Session expirée. Veuillez vous reconnecter.');
        router.push('/login');
        return;
      }

      const response = await fetch('/api/cadastre/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          adresse: searchData.adresse,
          code_postal: searchData.code_postal,
          departement: searchData.departement,
          limit: 10,
        }),
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la recherche');
      }

      const data = await response.json();

      if (data.success && data.resultats) {
        setResults(data.resultats);
        setCredits(prev => prev - 1);
        toast.success(`${data.total_proprietaires} propriétaire(s) trouvé(s) !`);
      } else {
        toast.info('Aucun résultat trouvé');
        setResults([]);
      }
    } catch (error) {
      console.error('Search error:', error);
      toast.error('Erreur lors de la recherche');
    } finally {
      setSearchLoading(false);
    }
  };

  const handlePolygonCreated = (coordinates: number[][]) => {
    setDrawnPolygon(coordinates);
    toast.success('Zone sélectionnée ! La recherche géographique nécessite des crédits supplémentaires.');
  };

  const handleExport = () => {
    if (results.length === 0) {
      toast.error('Aucun résultat à exporter');
      return;
    }

    const csvContent = results.map(r =>
      `${r.proprietaire.denomination},${r.proprietaire.adresse},${r.proprietaire.type},${r.proprietaire.siren || ''},${r.nombre_lots}`
    ).join('\n');

    const blob = new Blob([`Dénomination,Adresse,Type,SIREN,Nombre de lots\n${csvContent}`], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cadastre-results-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    toast.success('Export CSV réussi !');
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      <header className="border-b bg-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Building2 className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-xl font-bold">Cadastre Pro</h1>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="secondary" className="px-4 py-2 text-base">
            <Coins className="mr-2 h-4 w-4" />
            {credits} crédits
          </Badge>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Déconnexion
          </Button>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        <aside className="w-full lg:w-[400px] border-b lg:border-r lg:border-b-0 bg-white overflow-y-auto">
          <div className="p-6 space-y-6">
            <Tabs defaultValue="text" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="text">
                  <Search className="mr-2 h-4 w-4" />
                  Recherche Textuelle
                </TabsTrigger>
                <TabsTrigger value="map">
                  <Map className="mr-2 h-4 w-4" />
                  Recherche Carte
                </TabsTrigger>
              </TabsList>

              <TabsContent value="text" className="space-y-4 mt-6">
                <TextSearchForm onSearch={handleTextSearch} loading={searchLoading} />
              </TabsContent>

              <TabsContent value="map" className="space-y-4 mt-6">
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    Utilisez les outils de dessin sur la carte pour sélectionner une zone. Cliquez sur le polygone ou le rectangle dans le coin supérieur droit de la carte.
                  </AlertDescription>
                </Alert>
                {drawnPolygon && (
                  <Card className="p-4 bg-secondary/20">
                    <p className="text-sm font-medium">Zone sélectionnée</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {drawnPolygon.length} points définis
                    </p>
                  </Card>
                )}
              </TabsContent>
            </Tabs>

            <div className="pt-6 border-t">
              <ResultsList results={results} onExport={handleExport} />
            </div>
          </div>
        </aside>

        <main className="flex-1 relative">
          <MapComponent onPolygonCreated={handlePolygonCreated} />
        </main>
      </div>
    </div>
  );
}
