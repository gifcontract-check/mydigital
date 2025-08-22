import Link from "next/link";
import { Rocket, Twitter, Youtube, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer id="about" className="border-t bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <Rocket className="h-8 w-8 text-primary" />
              <span className="font-headline text-xl font-bold">
                My Digital
              </span>
            </Link>
            <p className="mt-4 text-muted-foreground">
              Votre partenaire pour le succès numérique.
            </p>
            <div className="mt-4 flex space-x-4">
              <Link href="#" aria-label="Twitter">
                <Twitter className="h-6 w-6 text-muted-foreground transition-colors hover:text-primary" />
              </Link>
              <Link href="#" aria-label="YouTube">
                <Youtube className="h-6 w-6 text-muted-foreground transition-colors hover:text-primary" />
              </Link>
              <Link href="#" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6 text-muted-foreground transition-colors hover:text-primary" />
              </Link>
            </div>
          </div>
          <div className="md:col-span-3">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              <div>
                <h3 className="font-headline font-semibold">Entreprise</h3>
                <ul className="mt-4 space-y-2">
                  <li>
                    <Link
                      href="#"
                      className="text-muted-foreground hover:text-primary"
                    >
                      À propos
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#"
                      className="text-muted-foreground hover:text-primary"
                    >
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#"
                      className="text-muted-foreground hover:text-primary"
                    >
                      Carrières
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-headline font-semibold">Ressources</h3>
                <ul className="mt-4 space-y-2">
                  <li>
                    <Link
                      href="#courses"
                      className="text-muted-foreground hover:text-primary"
                    >
                      Cours
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#"
                      className="text-muted-foreground hover:text-primary"
                    >
                      Blog
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#"
                      className="text-muted-foreground hover:text-primary"
                    >
                      Outils gratuits
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <h3 className="font-headline font-semibold">
                  Rejoignez notre newsletter
                </h3>
                <p className="mt-4 text-muted-foreground">
                  Recevez des conseils et des offres exclusives directement dans votre boîte de réception.
                </p>
                <form className="mt-4 flex w-full max-w-sm items-center space-x-2">
                  <Input
                    type="email"
                    placeholder="Email"
                    aria-label="Email for newsletter"
                  />
                  <Button type="submit">S'abonner</Button>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} My Digital. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
