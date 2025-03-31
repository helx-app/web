import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Serif } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";
import ClientProvider from "./ClientProvider";
import ChatwootLiveChat from "./ChatwootLiveChat";

const ibmPlexSerif = IBM_Plex_Serif({
  weight: [
    "100",
    "200",
    "300",
    "400",
    "500",
    "600",
    "700",
  ],
  subsets: ["latin"],
});

const imbPlexSans = IBM_Plex_Sans({
  weight: [
    "100",
    "200",
    "300",
    "400",
    "500",
    "600",
    "700",
  ],
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Helx | Deploy your self-hosted applications",
  description: "Helx is a platform that allows you to deploy your self-hosted applications without the hassle of self-hosting. Just click, deploy, and go.",
  keywords: "self-hosted application deployment, easy application deployment, hassle-free self-hosting, click-and-deploy platform, application deployment made easy, self-hosting simplified, deploy applications effortlessly, platform for self-hosted apps, click to deploy apps, simple self-hosting.",
  robots: {
    index: true,
    follow: true,
  },
  authors: [
    {
      name: "Helx",
    }
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${ibmPlexSerif.style} ${imbPlexSans.className} antialiased bg-black`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
        >
          <ClientProvider>
            <main className="font-ibmPlexSerif">
              <header className="w-full bg-primary relative">
                <div className="container py-4">
                  <p className="text-center text-xs md:text-sm">
                    Early access! Some features are still in progress. Feedback welcome!
                  </p>
                </div>
              </header>
              <ChatwootLiveChat />
              {children}
            </main>
          </ClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
