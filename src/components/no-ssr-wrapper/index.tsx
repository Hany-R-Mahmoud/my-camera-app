"use client";

import React, { useEffect, useState } from "react";
import { setupIonicReact } from "@ionic/react";

// Setup Ionic
setupIonicReact({
  mode: "ios",
});

export default function NoSSRWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <div style={{ padding: "20px" }}>Loading...</div>;
  }

  return <>{children}</>;
}
