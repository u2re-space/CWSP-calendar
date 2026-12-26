import { bootMinimal } from "boot/BootLoader";
import { applyCwspSku } from "com/config/ecosystem-skus";

const ENABLED_VIEWS = "calendar,settings,history";

applyCwspSku("calendar");
const root = document.documentElement;
root.dataset.cwspSku = "calendar";
root.dataset.cwspSurface = "cw-calendar";
root.dataset.cwspEnabledViews = ENABLED_VIEWS;
root.dataset.cwspDefaultView = "calendar";
root.dataset.cwspNativeShell = "capacitor";

function showBootFailure(error: unknown): void {
    const message = error instanceof Error ? error.stack || error.message : String(error);
    console.error("[CWSP-calendar] boot failed", error);
    document.body.replaceChildren();
    document.body.style.cssText =
        "margin:0;padding:16px;font:14px/1.4 ui-monospace,monospace;background:#111;color:#f66;white-space:pre-wrap;";
    document.body.textContent = `[CWSP-calendar] boot failed\n\n${message}`;
}

void bootMinimal(document.body, "calendar", { rememberChoice: false }).catch(showBootFailure);
