export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto max-w-4xl px-6">
        <p className="text-center text-sm text-text-muted">
          &copy; {new Date().getFullYear()} Omar Gutiérrez. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
