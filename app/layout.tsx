import "../global.css";
import { Inter, IBM_Plex_Sans_Thai } from "next/font/google";
import LocalFont from "next/font/local";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL('https://my-web-portfolio-beta.vercel.app'),
  title: {
    default: "Krittapas Portfolio",
    template: "%s | Krittapas Portfolio",
  },
  description: "Krittapas Portfolio",
  openGraph: {
    title: "Krittapas Portfolio",
    description:
      "Krittapas Portfolio",
    url: "https://my-web-portfolio-beta.vercel.app",
    siteName: "Krittapas Portfolio",
    locale: "en-US",
    type: "website",
  },
  icons: {
    shortcut: "/favicon.png",
  },
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const ibmPlexThai = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-thai",
});

const calSans = LocalFont({
  src: "../public/fonts/CalSans-SemiBold.ttf",
  variable: "--font-calsans",
});

export default function RootLayout({children,}: {children: React.ReactNode;}) {
  return (
    <html lang="th" className={[inter.variable, ibmPlexThai.variable, calSans.variable].join(" ")}>
      <body
        className={`bg-black ${process.env.NODE_ENV === "development" ? "debug-screens" : undefined
          }`}
      >
        {children}
      </body>
    </html>
  );
}
