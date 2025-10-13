import type { Metadata, Viewport } from "next";

// Import Ionic CSS
// import "@ionic/react/css/core.css";
// import "@ionic/react/css/normalize.css";
// import "@ionic/react/css/structure.css";
// import "@ionic/react/css/typography.css";
// import "@ionic/react/css/padding.css";
// // import "@ionic/react/css/float-elements.css";
// import "@ionic/react/css/text-alignment.css";
// import "@ionic/react/css/text-transformation.css";
// import "@ionic/react/css/flex-utils.css";
// import "@ionic/react/css/display.css";
// import NoSSRWrapper from "@/components/no-ssr-wrapper";
// import dynamic from "next/dynamic";
// import NoSsrWrapper from "@/components/no-ssr-wrapper";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "My App",
  description: "Camera and Calendar app built with Next.js and Capacitor",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        {/* <NoSSRWrapper>{children}</NoSSRWrapper> */}
      </body>
    </html>
  );
}
