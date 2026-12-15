type MetaPixelFunction = (command: "track", eventName: "PageView") => void;

declare global {
  interface Window {
    fbq?: MetaPixelFunction;
  }
}

export function trackMetaPageView() {
  window.fbq?.("track", "PageView");
}
