import "../style.css";

export const metadata = {
  title: "Muhammad Mustufa Afnan | Web Developer",
  description: "Personal portfolio of Muhammad Mustufa Afnan, a full-stack developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
