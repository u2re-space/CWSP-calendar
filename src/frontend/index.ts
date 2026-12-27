import "@fest-lib/icon";
import { bootMinimal } from "boot/BootLoader";
import { applyCwspSku } from "com/config/ecosystem-skus";
import { isEnabledView } from "com/routing/core/views";
import type { ViewId } from "shells/types";

applyCwspSku("calendar");
try {
    const root = document.documentElement;
    root.dataset.cwspSku = "calendar";
    root.dataset.cwspSurface = "cw-calendar";
    root.dataset.cwspDefaultView = "calendar";
} catch {
    /* non-DOM */
}

function initialView(): ViewId {
    try {
        const raw = new URLSearchParams(location.search).get("view")?.trim();
        if (raw && isEnabledView(raw)) return raw as ViewId;
    } catch {
        /* ignore */
    }
    return "calendar";
}

const app = document.querySelector<HTMLElement>("#app") ?? document.body;
const view = initialView();

void bootMinimal(app, view, { rememberChoice: false }).catch((error) => {
    console.error("[CWSP-calendar] boot failed", error);
    app.textContent = error instanceof Error ? error.message : String(error);
});
