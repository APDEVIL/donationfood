// src/components/_components/footer.tsx
export function Footer() {
  return (
    <footer className="border-t mt-10">
      <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Food Waste Donation System · College Project
      </div>
    </footer>
  );
}