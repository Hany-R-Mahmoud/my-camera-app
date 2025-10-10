"use client";

import { setupIonicReact } from "@ionic/react";
import { ReactNode, useEffect } from "react";

// Import Ionic CSS
import "@ionic/react/css/core.css";
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";
import "@ionic/react/css/padding.css";
import "@ionic/react/css/float-elements.css";
import "@ionic/react/css/text-alignment.css";
import "@ionic/react/css/text-transformation.css";
import "@ionic/react/css/flex-utils.css";
import "@ionic/react/css/display.css";

interface IonicProviderProps {
  children: ReactNode;
}

export default function IonicProvider({ children }: IonicProviderProps) {
  useEffect(() => {
    // Initialize Ionic only on client side
    setupIonicReact();
  }, []);

  return <>{children}</>;
}
