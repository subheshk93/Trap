import "./globals.css";

export const metadata = {
  title: "Sssh! — Happily Trapped | Streetwear Winter Wardrobe",
  description:
    "Sssh! — limited-edition streetwear, cashmere scarves, corduroy shirts and trap tops. New drops every week.",
  keywords: ["streetwear", "winter wardrobe", "fashion", "sssh", "trap"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-white text-ink">
        {children}
      </body>
    </html>
  );
}
