"use client";

import { setupIonicReact } from "@ionic/react";
import { useEffect } from "react";
import NoSSRWrapper from "../no-ssr-wrapper";

setupIonicReact();

export default function IonicSetup({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    setupIonicReact();
  }, []);

  return (
    <NoSSRWrapper>
      <main>{children}</main>
    </NoSSRWrapper>
  );
}
