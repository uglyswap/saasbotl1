import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, Search, Map, FileText, Check, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary">Cadastre Pro</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm hover:text-primary transition-colors">
              Fonctionnalités
            </Link>
            <Link href="#pricing" className="text-sm hover:text-primary transition-colors">
              Tarifs
            </Link>
            <Link href="/login">
              <Button variant="ghost">Connexion</Button>
            </Link>
            <Link href="/register">
              <Button>Commencer</Button>
            </Link>
          </nav>
        </div>
      </header>

      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-green-50">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4" variant="secondary">
            <Zap className="h-3 w-3 mr-1" />
            Recherche rapide et précise
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            Trouvez les propriétaires immobiliers en France
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Accédez aux données cadastrales françaises en quelques clics. Recherchez par adresse ou sélectionnez une zone sur la carte.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/register">
              <Button size="lg" className="h-12 px-8">
                Commencer gratuitement
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="h-12 px-8">
                Se connecter
              </Button>
            </Link>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            10 crédits gratuits à l&apos;inscription • Sans engagement
          </p>
        </div>
      </section>

      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Deux modes de recherche puissants
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Trouvez des propriétaires par adresse ou dessinez une zone géographique sur la carte
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Search className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Recherche Textuelle</CardTitle>
                <CardDescription>
                  Entrez une adresse et un code postal pour trouver instantanément le propriétaire
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-secondary mt-0.5" />
                    <span className="text-sm">Recherche rapide par adresse</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-secondary mt-0.5" />
                    <span className="text-sm">Filtrage par département</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-secondary mt-0.5" />
                    <span className="text-sm">Résultats détaillés instantanés</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Map className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Recherche Géographique</CardTitle>
                <CardDescription>
                  Dessinez un polygone sur la carte pour analyser tous les propriétaires d&apos;une zone
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-secondary mt-0.5" />
                    <span className="text-sm">Sélection visuelle sur carte interactive</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-secondary mt-0.5" />
                    <span className="text-sm">Analyse complète de zone</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-secondary mt-0.5" />
                    <span className="text-sm">Export des résultats</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Tarifs simples et transparents
            </h2>
            <p className="text-lg text-muted-foreground">
              Choisissez le plan adapté à vos besoins
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>Free</CardTitle>
                <CardDescription>Pour découvrir</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">0€</span>
                  <span className="text-muted-foreground">/mois</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-secondary mt-0.5" />
                    <span className="text-sm">10 recherches/mois</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-secondary mt-0.5" />
                    <span className="text-sm">Recherche textuelle</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-secondary mt-0.5" />
                    <span className="text-sm">Accès aux données de base</span>
                  </li>
                </ul>
                <Link href="/register">
                  <Button variant="outline" className="w-full">
                    Commencer
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-primary shadow-lg scale-105">
              <CardHeader>
                <Badge className="w-fit mb-2">Populaire</Badge>
                <CardTitle>Pro</CardTitle>
                <CardDescription>Pour les professionnels</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">29€</span>
                  <span className="text-muted-foreground">/mois</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-secondary mt-0.5" />
                    <span className="text-sm">100 recherches/mois</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-secondary mt-0.5" />
                    <span className="text-sm">Recherche carte</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-secondary mt-0.5" />
                    <span className="text-sm">Export CSV/PDF</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-secondary mt-0.5" />
                    <span className="text-sm">Support prioritaire</span>
                  </li>
                </ul>
                <Link href="/register">
                  <Button className="w-full">
                    Choisir Pro
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Enterprise</CardTitle>
                <CardDescription>Pour les grandes équipes</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">199€</span>
                  <span className="text-muted-foreground">/mois</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-secondary mt-0.5" />
                    <span className="text-sm">1000 recherches/mois</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-secondary mt-0.5" />
                    <span className="text-sm">Toutes les fonctionnalités</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-secondary mt-0.5" />
                    <span className="text-sm">Accès API</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-secondary mt-0.5" />
                    <span className="text-sm">Support dédié</span>
                  </li>
                </ul>
                <Link href="/register">
                  <Button variant="outline" className="w-full">
                    Nous contacter
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <footer className="border-t py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">Cadastre Pro</span>
              </div>
              <p className="text-sm text-muted-foreground">
                La solution professionnelle pour la recherche cadastrale en France.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Produit</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#features" className="hover:text-foreground">Fonctionnalités</Link></li>
                <li><Link href="#pricing" className="hover:text-foreground">Tarifs</Link></li>
                <li><Link href="/dashboard" className="hover:text-foreground">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Légal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground">Mentions légales</Link></li>
                <li><Link href="#" className="hover:text-foreground">Confidentialité</Link></li>
                <li><Link href="#" className="hover:text-foreground">CGU</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground">Documentation</Link></li>
                <li><Link href="#" className="hover:text-foreground">Contact</Link></li>
                <li><Link href="#" className="hover:text-foreground">FAQ</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            © 2025 Cadastre Pro. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  );
}
