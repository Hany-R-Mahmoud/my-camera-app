"use client";

import { setupIonicReact } from "@ionic/react";
import { useEffect, useState } from "react";

setupIonicReact({
  mode: "md",
});

export default function IonicSetup({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setupIonicReact();
  }, []);

  // ✅ Don't render Ionic components until client-side
  if (!isClient) {
    return <div>{children}</div>;
  }

  return <div>{children}</div>;
}
