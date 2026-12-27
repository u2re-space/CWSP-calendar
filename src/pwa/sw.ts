/// <reference lib="webworker" />
/**
 * CWSP-calendar service worker.
 * Keeps the calendar shell offline-capable and serves SPA navigations from the precached index.
 */
import { cleanupOutdatedCaches, createHandlerBoundToURL, precacheAndRoute } from "workbox-precaching";
import { NavigationRoute, registerRoute } from "workbox-routing";
import { attachSwLifecycle } from "com/routing/pwa/sw-lifecycle";

const sw = self as unknown as ServiceWorkerGlobalScope;

attachSwLifecycle(sw);
precacheAndRoute(self.__WB_MANIFEST);
cleanupOutdatedCaches();
registerRoute(new NavigationRoute(createHandlerBoundToURL("index.html")));
