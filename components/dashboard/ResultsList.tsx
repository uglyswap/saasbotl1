'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Eye, Download, Building2, MapPin } from 'lucide-react';
import { CadastreResult } from '@/lib/types';

interface ResultsListProps {
  results: CadastreResult[];
  onExport?: () => void;
}

export default function ResultsList({ results, onExport }: ResultsListProps) {
  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[400px] text-center p-6">
        <Building2 className="h-16 w-16 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">Aucun résultat</h3>
        <p className="text-sm text-muted-foreground max-w-sm">
          Effectuez une recherche par adresse ou sélectionnez une zone sur la carte pour voir les propriétaires
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {results.length} propriétaire{results.length > 1 ? 's' : ''} trouvé{results.length > 1 ? 's' : ''}
        </p>
        {onExport && (
          <Button variant="outline" size="sm" onClick={onExport}>
            <Download className="mr-2 h-4 w-4" />
            Exporter
          </Button>
        )}
      </div>

      <ScrollArea className="h-[calc(100vh-400px)]">
        <div className="space-y-4 pr-4">
          {results.map((result, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg">
                      {result.proprietaire.denomination}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      <MapPin className="inline h-3 w-3 mr-1" />
                      {result.proprietaire.adresse}
                    </CardDescription>
                  </div>
                  <Badge variant="secondary">{result.nombre_lots} lots</Badge>
                </div>
              </CardHeader>

              <CardContent>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="space-y-1">
                    <p className="text-muted-foreground">Type</p>
                    <p className="font-medium">
                      {result.proprietaire.type === 'personne_morale' ? 'Personne morale' : 'Personne physique'}
                    </p>
                  </div>
                  {result.proprietaire.siren && (
                    <div className="space-y-1">
                      <p className="text-muted-foreground">SIREN</p>
                      <p className="font-medium">{result.proprietaire.siren}</p>
                    </div>
                  )}
                  <div className="space-y-1">
                    <p className="text-muted-foreground">Propriétés</p>
                    <p className="font-medium">{result.nombre_adresses}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-muted-foreground">Total lots</p>
                    <p className="font-medium">{result.nombre_lots}</p>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Eye className="mr-2 h-4 w-4" />
                  Voir détails
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
