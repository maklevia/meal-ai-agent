import type { CSSProperties } from "react"
import { Check } from "lucide-react"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="dark"
      position="bottom-center"
      closeButton={false}
      className="toaster group"
      icons={{
        success: <Check className="size-[18px] shrink-0" />,
      }}
      style={
        {
          position: "fixed",
          /* center over the content column, not the viewport (sidebar 284px) — design: .shell~.toast */
          left: "calc(50% + 142px)",
          "--normal-bg": "var(--toast)",
          "--normal-text": "var(--toast-fg)",
          "--normal-border": "transparent",
          "--border-radius": "14px",
          "--offset-bottom": "28px",
          "--mobile-offset-bottom": "92px",
        } as CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "!min-h-12 !w-max !max-w-[calc(100%-2rem)] !gap-2.5 !border-0 !py-1.5 !pl-4 !pr-2 !text-[15px] !leading-[1.5] !font-medium !shadow-[var(--shadow)]",
          content: "!text-left",
          icon: "!size-[18px] !shrink-0",
          actionButton:
            "!min-h-10 !border-0 !bg-transparent !px-2.5 !font-bold !text-inherit !underline !underline-offset-[3px]",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
