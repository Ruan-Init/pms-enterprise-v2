import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme";
import { I18nProvider } from "@/lib/i18n";
import { StoreProvider } from "@/lib/store";
import { ToastProvider } from "@/lib/toast";

export const metadata: Metadata = {
  metadataBase: new URL("https://pms-enterprise-v2.vercel.app"),
  title: "PMS Enterprise",
  description: "Professional Business Management System",
  openGraph: {
    type: "website",
    url: "https://pms-enterprise-v2.vercel.app/dashboard",
    title: "PMS Enterprise",
    description: "Professional Business Management System",
    siteName: "PMS Enterprise",
    images: [
      {
        url: "https://pms-enterprise-v2.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "PMS Enterprise dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PMS Enterprise",
    description: "Professional Business Management System",
    images: ["https://pms-enterprise-v2.vercel.app/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <I18nProvider>
            <StoreProvider>
              <ToastProvider>
                {children}
              </ToastProvider>
            </StoreProvider>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
