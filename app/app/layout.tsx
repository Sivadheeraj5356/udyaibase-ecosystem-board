import "./globals.css";

export const metadata = {
  title: "Ecosystem Board - AI Startups & Roles",
  description:
    "A small demo board of AI startups and open roles, built with Next.js and Node API routes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
