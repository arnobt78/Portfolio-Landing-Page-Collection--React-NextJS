"use client";

import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { useRouter } from "next/navigation";

/** Keep focus inside the unavailable-service dialog and restore it when it closes. */
export function UnconfiguredCommunityDialog() {
  const router = useRouter();
  const close = () => router.replace("/community-wall", { scroll: false });

  return (
    <Dialog open onClose={close} className="relative z-[80]">
      <div className="fixed inset-0 bg-slate-900/70" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="rounded-lg bg-bg-primary p-8 text-text-primary">
          <DialogTitle>Community sign-in is not configured.</DialogTitle>
          <button type="button" autoFocus onClick={close} className="mt-4 underline">Close</button>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
