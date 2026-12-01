"use client";

import { ChevronDown } from "lucide-react";
import { createContext, useContext, useId, useState, type FC, type ReactNode } from "react";
import { cn } from "~/lib/utils";
import { useTheme } from "~/theme/ThemeContext";

interface AccordionContextType {
  activeItems: string[];
  toggleItem: (id: string) => void;
  isItemActive: (id: string) => boolean;
  baseId: string;
}

const AccordionContext = createContext<AccordionContextType | undefined>(
  undefined
);

const useAccordion = () => {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error("Accordion components must be used within an Accordion");
  }
  return context;
};

interface AccordionProps {
  children: ReactNode;
  defaultOpen?: string;
  allowMultiple?: boolean;
  className?: string;
}

export const Accordion: FC<AccordionProps> = ({
  children,
  defaultOpen,
  allowMultiple = false,
  className = "",
}) => {
  const baseId = useId();
  const [activeItems, setActiveItems] = useState<string[]>(
    defaultOpen ? [defaultOpen] : []
  );

  const toggleItem = (id: string) => {
    setActiveItems((prev) => {
      if (allowMultiple) {
        return prev.includes(id)
          ? prev.filter((item) => item !== id)
          : [...prev, id];
      }
      return prev.includes(id) ? [] : [id];
    });
  };

  const isItemActive = (id: string) => activeItems.includes(id);

  return (
    <AccordionContext.Provider
      value={{ activeItems, toggleItem, isItemActive, baseId }}
    >
      <div className={cn("space-y-3", className)}>{children}</div>
    </AccordionContext.Provider>
  );
};

interface AccordionItemProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export const AccordionItem: FC<AccordionItemProps> = ({
  children,
  className = "",
}) => {
  const { colors } = useTheme();

  return (
    <div
      className={cn(
        "rounded-2xl border overflow-hidden shadow-xs transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",
        className
      )}
      style={{
        backgroundColor: colors.surface.card,
        borderColor: colors.border.default,
      }}
    >
      {children}
    </div>
  );
};

interface AccordionHeaderProps {
  itemId: string;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
}

export const AccordionHeader: FC<AccordionHeaderProps> = ({
  itemId,
  children,
  className = "",
  icon,
  iconPosition = "right",
}) => {
  const { toggleItem, isItemActive, baseId } = useAccordion();
  const { colors } = useTheme();
  const isActive = isItemActive(itemId);
  const triggerId = `${baseId}-trigger-${itemId}`;
  const contentId = `${baseId}-content-${itemId}`;

  const defaultIcon = (
    <ChevronDown
      className={cn(
        "w-4 h-4 shrink-0 transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",
        isActive && "rotate-180"
      )}
      strokeWidth={1.5}
      style={{ color: colors.text.muted }}
      aria-hidden="true"
    />
  );

  return (
    <button
      type="button"
      id={triggerId}
      aria-expanded={isActive}
      aria-controls={contentId}
      onClick={() => toggleItem(itemId)}
      className={cn(
        "w-full px-4 sm:px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer",
        "hover:bg-surface-subtle transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-red/40",
        className
      )}
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {iconPosition === "left" && (icon || defaultIcon)}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
      {iconPosition === "right" && (icon || defaultIcon)}
    </button>
  );
};

interface AccordionContentProps {
  itemId: string;
  children: ReactNode;
  className?: string;
}

export const AccordionContent: FC<AccordionContentProps> = ({
  itemId,
  children,
  className = "",
}) => {
  const { isItemActive, baseId } = useAccordion();
  const isActive = isItemActive(itemId);
  const triggerId = `${baseId}-trigger-${itemId}`;
  const contentId = `${baseId}-content-${itemId}`;

  return (
    <div
      id={contentId}
      role="region"
      aria-labelledby={triggerId}
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        isActive
          ? "grid-rows-[1fr] opacity-100 visible"
          : "grid-rows-[0fr] opacity-0 invisible",
        className
      )}
    >
      <div className="overflow-hidden">
        <div className="px-4 sm:px-5 pb-4 pt-1">{children}</div>
      </div>
    </div>
  );
};
