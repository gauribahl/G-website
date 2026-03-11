export function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-background/50 py-8 text-center">
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-sm text-muted-foreground font-medium">
          &copy; {new Date().getFullYear()} Alex Johnson. Built with React & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
