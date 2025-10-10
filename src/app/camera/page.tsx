"use client";

import { useRouter } from "next/navigation";
import CameraComponent from "../../components/camera";
import { useEffect, useState } from "react";

export default function Camera() {
  const router = useRouter();
  const [statusBarHeight, setStatusBarHeight] = useState(0);

  useEffect(() => {
    // Get status bar height for mobile
    const getStatusBarHeight = () => {
      // For mobile, add padding to avoid status bar overlap
      if (typeof window !== "undefined") {
        const userAgent = window.navigator.userAgent;
        if (
          /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
            userAgent
          )
        ) {
          setStatusBarHeight(44); // Standard mobile status bar height
        }
      }
    };

    getStatusBarHeight();
  }, []);

  const goBack = () => {
    router.back();
  };

  const goHome = () => {
    router.push("/");
  };

  return (
    <div
      style={{
        padding: "20px",
        minHeight: "100vh",
        // ✅ Add padding top to push content below status bar
        paddingTop: `${20 + statusBarHeight}px`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "20px",
          paddingBottom: "15px",
          borderBottom: "1px solid #eee",
          // ✅ Ensure header is positioned properly
          position: "relative",
          zIndex: 1000,
        }}
      >
        {/* ✅ Fix button functionality - use onClick instead of nested Link */}
        <button
          onClick={goBack}
          style={{
            padding: "10px 16px",
            marginRight: "15px",
            backgroundColor: "#f0f0f0",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
            minHeight: "44px",
            display: "flex",
            alignItems: "center",
            // ✅ Ensure button is touchable on mobile
            touchAction: "manipulation",
          }}
        >
          ← Back
        </button>

        <h1 style={{ margin: 0, flex: 1 }}>Camera</h1>

        {/* ✅ Fix home button functionality */}
        <button
          onClick={goHome}
          style={{
            padding: "8px 16px",
            backgroundColor: "#007AFF",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            minHeight: "44px",
            touchAction: "manipulation",
          }}
        >
          🏠 Home
        </button>
      </div>

      <CameraComponent />
    </div>
  );
}
