"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { VendorVerificationStep } from "./VendorVerificationStep";

export function VendorVerificationModal({
  open,
  onOpenChange,
  onVerified,
}: {
  open: boolean;
  onOpenChange: (value: boolean) => void;
  onVerified: () => void;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        {/* Dim background overlay */}
        <Dialog.Overlay className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm" />

        {/* Centered popup container */}
        <Dialog.Content
          onEscapeKeyDown={(e) => e.preventDefault()}
          onPointerDownOutside={(e) => e.preventDefault()}
          className="
            fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
            w-[90%] max-w-md rounded-2xl shadow-2xl
            bg-white text-[#1f2a37]
            dark:bg-[#1f2a37] dark:text-white
            border border-[#7492b4]/30
            p-6 sm:p-8
          "
        >
          <Dialog.Title
            className="
              text-2xl font-semibold mb-4 text-center
              text-[#7492b4] dark:text-[#a6c0e2]
            "
          >
            Identity Verification
          </Dialog.Title>

          {/* Embedded verification step */}
          <div className="space-y-4">
            <VendorVerificationStep
              onVerified={() => {
                onVerified();
                onOpenChange(false);
              }}
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
