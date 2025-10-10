import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.example.mycameraapp",
  appName: "MyCameraApp",
  webDir: "out",
  // server: {
  //   url: "http://192.168.1.15:3000",
  //   cleartext: true,
  //   androidScheme: "https",
  //   allowNavigation: ["*"],
  // },
  plugins: {
    SplashScreen: {
      launchShowDuration: 3000,
      backgroundColor: "#ffffffff",
    },
  },
};

export default config;
