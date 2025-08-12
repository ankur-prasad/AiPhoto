"use client"

import React, { useEffect, useState, useCallback } from "react"
import { AnimatePresence, HTMLMotionProps, motion } from "framer-motion"
import Link from "next/link"
import { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

interface NavItem {
  name: string
  url: string
  icon: LucideIcon
}

export interface ExpandableButtonProps {
  /**
   * Controls whether the button is in its expanded state.
   * When true, shows both icon and text. When false, shows only the icon.
   */
  expanded?: boolean
  /**
   * Callback function called when the expanded state changes.
   * @param open - The new expanded state
   */
  onExpandedChange?: (open: boolean) => void
  /**
   * The icon to display in the button.
   * Shows in both collapsed and expanded states.
   */
  icon?: React.ReactNode
  /**
   * Navigation items for the expanded navbar
   */
  navItems?: NavItem[]
}

// Hamburger menu icon component
const HamburgerIcon = () => (
  <div className="flex flex-col gap-1">
    <div className="w-4 h-0.5 bg-current rounded-full"></div>
    <div className="w-4 h-0.5 bg-current rounded-full"></div>
    <div className="w-4 h-0.5 bg-current rounded-full"></div>
  </div>
)

// NavBar component for the expanded state
function NavBar({ items, activeTab, setActiveTab }: { items: NavItem[], activeTab: string, setActiveTab: (tab: string) => void }) {
  return (
    <div className="flex items-center gap-3 w-full px-2">
      {items.map((item) => {
        const Icon = item.icon
        const isActive = activeTab === item.name

        return (
          <Link
            key={item.name}
            href={item.url}
            onClick={() => setActiveTab(item.name)}
            className={cn(
              "relative cursor-pointer text-sm font-semibold px-4 py-1 rounded-full transition-colors flex items-center gap-2",
              "text-foreground/80 hover:text-primary",
              isActive && "bg-muted/20 text-primary",
            )}
          >
            <Icon size={16} strokeWidth={2.5} />
            <span className="hidden sm:inline">{item.name}</span>
            {isActive && (
              <motion.div
                layoutId="nav-indicator"
                className="absolute inset-0 w-full bg-primary/10 rounded-full -z-10"
                initial={false}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                }}
              />
            )}
          </Link>
        )
      })}
    </div>
  )
}

export function ExpandableButton({
  expanded: expandedProp,
  onExpandedChange: setExpandedProp,
  icon,
  className,
  onClick,
  children,
  navItems = [],
  ...props
}: HTMLMotionProps<"button"> & ExpandableButtonProps) {
  const [_expanded, _setExpanded] = React.useState(false)
  const [activeTab, setActiveTab] = useState(navItems[0]?.name || "")

  const expanded = expandedProp ?? _expanded

  const setExpanded = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const expandedState =
        typeof value === "function" ? value(expanded) : value

      if (setExpandedProp) {
        setExpandedProp(expandedState)
      } else {
        _setExpanded(expandedState)
      }
    },
    [setExpandedProp, expanded],
  )

  const onClickHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
    setExpanded(!expanded)
    onClick?.(e)
  }

  return (
    <motion.button
      layout
      onClick={onClickHandler}
      className={cn(
        "relative flex items-center text-lg font-medium justify-center rounded-xl text-primary-foreground overflow-hidden h-10 bg-primary flex-shrink-0",
        className,
      )}
      initial={false}
      animate={{
        width: expanded ? "20rem" : "3rem",
      }}
      style={{
        minWidth: "3rem",
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 25,
        duration: 0.6,
      }}
      {...props}
    >
      <AnimatePresence mode="wait">
        {expanded ? (
          <motion.div
            key="active"
            className={cn("flex items-center justify-center w-full h-full")}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <NavBar items={navItems} activeTab={activeTab} setActiveTab={setActiveTab} />
          </motion.div>
        ) : (
          <motion.div
            key="inactive"
            className={cn("flex items-center justify-center")}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <HamburgerIcon />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  )
}
