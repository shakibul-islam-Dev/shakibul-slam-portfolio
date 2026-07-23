import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import ThemeProvider from "./Components/ThemeProvider/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata = {
  title: "Shakibul Islam | Frontend Developer",
  description: "Portfolio of Shakibul Islam - MERN Stack & Next.js Expert",
};

const ThemeScript = () => (
  <script
    dangerouslySetInnerHTML={{
      __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.remove('dark');document.documentElement.classList.add('light')}else{document.documentElement.classList.remove('light');document.documentElement.classList.add('dark')}}catch(e){document.documentElement.classList.add('dark')}})()`,
    }}
  />
);

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full scroll-smooth dark" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body
        className={`${poppins.variable} ${geistSans.variable} ${geistMono.variable} 
        font-sans bg-background text-foreground antialiased min-h-full flex flex-col`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
