import "@fontsource/caveat/700.css";
import "@fontsource/comfortaa/400.css";
import "@fontsource/comfortaa/700.css";
import "./globals.css";

export const metadata = { title: "Шинэ жил хүртэл ✨", description: "Чамд зориулав" };
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#0b1030" };

export default function RootLayout({ children }) {
  return (
    <html lang="mn">
      <body>{children}</body>
    </html>
  );
}
