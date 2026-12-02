"use client";

import { PasskeySignIn } from "../passkey-sign-in";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const c = content[lang];
  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <PasskeySignIn
        icon={c.icon}
        brand={c.brand}
        title={c.title}
        description={c.description}
        labels={c.labels}
        status="verifying"
        defaultEmail={c.email}
      />
    </div>
  );
}
