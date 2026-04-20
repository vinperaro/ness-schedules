import { Blinker, Crimson_Text } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

const blinker = Blinker({
  variable: "--font-blinker",
  subsets: ["latin"],
  weight:["400", "600", "700"]
});

const crimsonText = Crimson_Text({
  variable: "--font-crimson-text",
  subsets: ["latin"],
  weight:["400", "600", "700"]
});

export const metadata = {
  title: "Ness Schedules",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${blinker.variable} ${crimsonText.variable}`}>
        <Sidebar />
        <div className="background">
          {children}  
        </div>

      </body>
    </html>
  );
}
