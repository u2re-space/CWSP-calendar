import { resolve } from "node:path";
import basicSsl from "@vitejs/plugin-basic-ssl";
import { defineConfig, searchForWorkspaceRoot } from "vite";
import { getViewResolveAliases, workspaceRoot, viewsRoot } from "../../modules/views/view-resolve-aliases.js";

const pkgRoot = resolve(import.meta.dirname);
const shellsRoot = resolve(workspaceRoot, "modules/shells");
const useHttps = process.env.VIEW_DEV_HTTP !== "1";
const port = Number(process.env.VIEW_DEV_PORT) || 8434;
const CALENDAR_VIEWS = ["calendar", "settings", "history"];
const ALL_VIEW_IDS = [
    "viewer",
    "editor",
    "workcenter",
    "explorer",
    "settings",
    "history",
    "home",
    "print",
    "network",
    "calendar"
];

const viewDefineEntries = (enabledViews) => {
    const enabled = new Set(enabledViews);
    return ALL_VIEW_IDS.reduce((acc, viewId) => {
        acc[`__RS_VIEW_${viewId.toUpperCase()}__`] = enabled.has(viewId);
        return acc;
    }, {});
};

export default async (env = {}) => {
    const mode = env?.mode;
    if (mode === "capacitor" || mode === "capacitor-calendar") {
        const { createCapacitorSkuConfig } = await import("../CWSP-document/vite.config.js");
        return createCapacitorSkuConfig("calendar");
    }

    const { VitePWA } = await import("vite-plugin-pwa");
    const outDir = resolve(pkgRoot, "build/cw-calendar");

    return defineConfig({
        root: pkgRoot,
        base: "./",
        plugins: [
            ...(useHttps ? [basicSsl()] : []),
            VitePWA({
                srcDir: resolve(pkgRoot, "src/pwa"),
                filename: "sw.ts",
                outDir,
                registerType: "autoUpdate",
                strategies: "injectManifest",
                injectRegister: null,
                selfDestroying: false,
                injectManifest: {
                    rollupFormat: "iife",
                    injectionPoint: "self.__WB_MANIFEST",
                    maximumFileSizeToCacheInBytes: 1024 * 1024 * 16,
                    globPatterns: ["**/*.{js,css,html,png,svg,json}"],
                    globIgnores: ["**/node_modules/**/*", "**/*.map", "**/stats.html", "**/report.html"]
                },
                manifest: false,
                devOptions: { enabled: false }
            })
        ],
        define: {
            ...viewDefineEntries(CALENDAR_VIEWS),
            __RS_DEFAULT_VIEW__: JSON.stringify("calendar"),
            "import.meta.env.VITE_ENABLED_VIEWS": JSON.stringify(CALENDAR_VIEWS.join(","))
        },
        resolve: {
            alias: getViewResolveAliases(pkgRoot)
        },
        server: {
            host: "0.0.0.0",
            open: false,
            strictPort: false,
            port,
            https: useHttps ? undefined : false,
            fs: {
                allow: [searchForWorkspaceRoot(pkgRoot), workspaceRoot, viewsRoot, shellsRoot]
            }
        },
        build: {
            target: "esnext",
            outDir,
            emptyOutDir: true,
            cssMinify: false,
            modulePreload: true,
            rollupOptions: {
                input: resolve(pkgRoot, "index.html")
            }
        },
        css: {
            preprocessorOptions: {
                scss: {
                    quietDeps: true
                }
            }
        }
    });
};
