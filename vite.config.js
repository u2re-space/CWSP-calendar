import { existsSync } from "node:fs";
import { resolve } from "node:path";
import basicSsl from "@vitejs/plugin-basic-ssl";
import { defineConfig, searchForWorkspaceRoot } from "vite";
import { getViewResolveAliases, workspaceRoot, viewsRoot } from "../../modules/views/view-resolve-aliases.js";

const pkgRoot = resolve(import.meta.dirname);
const shellsRoot = resolve(workspaceRoot, "modules/shells");
const useHttps = process.env.VIEW_DEV_HTTP !== "1";
const port = Number(process.env.VIEW_DEV_PORT) || 8434;

export default async (env = {}) => {
    const mode = env?.mode;
    if (mode === "capacitor" || mode === "capacitor-calendar") {
        const { createCapacitorSkuConfig } = await import("../CWSP-document/vite.config.js");
        return createCapacitorSkuConfig("calendar");
    }
    return defineConfig({
        root: pkgRoot,
        plugins: useHttps ? [basicSsl()] : [],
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
            outDir: "dist",
            emptyOutDir: true,
            cssMinify: false,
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
