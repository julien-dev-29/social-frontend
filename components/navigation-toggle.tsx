"use client"

import { Button } from "@/components/ui/button"
import { MenuIcon } from "@/components/navigation-icons"
import { useSidebar } from "@/components/ui/sidebar"

export function NavigationToggle() {
  const { toggleSidebar } = useSidebar()

  return (
    <Button
      type="button"
      variant="outline"
      size="icon-sm"
      onClick={toggleSidebar}
      aria-label="Afficher ou masquer la navigation"
      title="Afficher ou masquer la navigation"
    >
      <MenuIcon />
    </Button>
  )
}
