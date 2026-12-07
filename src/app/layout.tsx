import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const meem = localFont({
  src: [
    { path: "./fonts/meem/Meem-thin.ttf", weight: "100", style: "normal" },
    { path: "./fonts/meem/Meem-ExtraLight.ttf", weight: "200", style: "normal" },
    { path: "./fonts/meem/Meem-Light.ttf", weight: "300", style: "normal" },
    { path: "./fonts/meem/Meem-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/meem/Meem-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/meem/Meem-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/meem/Meem-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/meem/Meem-ExtraBold.ttf", weight: "800", style: "normal" },
    { path: "./fonts/meem/Meem-Black.ttf", weight: "900", style: "normal" },
  ],
  variable: "--font-meem",
  display: "swap",
});

export const metadata: Metadata = {
  title: "استور | فروشگاه مد و پوشاک لوکس",
  description:
    "پوشاک منتخب و مدرن برای استایل‌های ماندگار. تجربه‌ای متفاوت از کیفیت، طراحی و پرو هوشمند.",
};

const themeInitScript = `
(function() {
  try {
    var theme = localStorage.getItem('theme');
    var isDark = theme === 'dark';
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={`${meem.variable} ${meem.className} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
