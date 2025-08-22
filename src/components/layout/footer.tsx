export function Footer() {
  return (
    <footer id="about" className="border-t bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} My Digital. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
