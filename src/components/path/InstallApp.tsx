"use client";

import { useSyncExternalStore } from "react";
import "./AppSetup";
import { track } from "./progress";

function subscribe(cb: () => void) {
  window.addEventListener("aitt-install", cb);
  return () => window.removeEventListener("aitt-install", cb);
}

export default function InstallApp() {
  const ready = useSyncExternalStore(subscribe, () => Boolean(window.aittInstall), () => false);

  async function install() {
    track("app_install_click", {});
    await window.aittInstall?.prompt();
    window.aittInstall = undefined;
    window.dispatchEvent(new Event("aitt-install"));
  }

  return (
    <section className="pt-app">
      <h2>Keep it on your phone</h2>
      <p>Put AI Steps on your home screen. It opens like an app, at the step you reached.</p>
      {ready ? (
        <button type="button" className="sp-btn" onClick={install}>Add to my phone</button>
      ) : (
        <ul>
          <li><b>iPhone:</b> tap Share, then “Add to Home Screen”.</li>
          <li><b>Android:</b> tap the browser menu, then “Add to Home screen”.</li>
        </ul>
      )}
    </section>
  );
}
