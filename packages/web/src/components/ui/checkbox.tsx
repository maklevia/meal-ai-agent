import * as React from "react"
import { cn } from "cn"
import { Checkbox as CheckboxPrimitive } from "radix-ui"
import { CheckIcon } from "lucide-react"

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        // design .ck input: 24px box, 8px radius, 2px --input border; checked = --have green
        "flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-lg border-2 border-input bg-card transition-colors outline-none disabled:cursor-not-allowed disabled:opacity-50 data-checked:border-have data-checked:bg-have data-checked:text-white dark:data-checked:text-[#18100D]",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-4"
      >
        <CheckIcon strokeWidth={4} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
