import "../style.css";


export const metadata = {
  title: "Muhammad Mustufa Afnan | Full Stack Developer",
  description: "Portfolio of Muhammad Mustufa Afnan, a Full Stack Developer building modern, responsive, and user-friendly web applications.",
  verification: {
    google: "PASTE_YOUR_VERIFICATION_CODE_HERE",
  },
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
