import "../style.css";

export const metadata = {
  title: "Muhammad Mustufa Afnan | Full Stack Developer",
  description: "Portfolio of Muhammad Mustufa Afnan, a Full Stack Developer building modern, responsive and user-friendly websites.",
  openGraph: {
    siteName: "Muhammad Mustufa Afnan",
  },
  verification: {
    google: "PASTE_YOUR_VERIFICATION_CODE_HERE",
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Muhammad Mustufa Afnan",
    url: "https://muhammadmustufaafnan.vercel.app",
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
