"use client";

import { SsoSplitSignIn } from "../sso-split-sign-in";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const c = content[lang];
  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <SsoSplitSignIn
        providers={c.providers}
        labels={c.labels}
        defaultEmail={c.matchedEmail}
        status="loading"
      />
    </div>
  );
}
