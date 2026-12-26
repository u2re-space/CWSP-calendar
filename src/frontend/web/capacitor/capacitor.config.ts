import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
    appId: "space.u2re.calendar",
    appName: "CWSP Calendar",
    webDir: "../../../../build/capacitor/web",
    android: {
        path: "../../../../platforms/android"
    },
    plugins: {
        SystemBars: {
            style: "DARK",
            insetsHandling: "disable"
        }
    },
    server: {
        androidScheme: process.env.CWSP_ANDROID_SCHEME || "https",
        cleartext: process.env.CWSP_ALLOW_CLEARTEXT === "1"
    }
};

export default config;
