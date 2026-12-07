import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface MobileFooterAccordionProps {
  id: string;
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  variant?: 'light' | 'dark';
  showDesktopHeading?: boolean;
  desktopHeadingClassName?: string;
  className?: string;
  children: React.ReactNode;
}

export const MobileFooterAccordion: React.FC<MobileFooterAccordionProps> = ({
  id,
  title,
  isOpen,
  onToggle,
  variant = 'light',
  showDesktopHeading = true,
  desktopHeadingClassName,
  className = '',
  children,
}) => {
  const panelId = `footer-accordion-panel-${id}`;
  const isDark = variant === 'dark';

  const defaultDesktopHeading = isDark
    ? 'text-xs font-semibold uppercase tracking-wider text-[#6ce6f2] mb-3'
    : 'text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1f335c] mb-3';

  return (
    <div
      className={`border-b sm:border-b-0 ${
        isDark ? 'border-white/15' : 'border-slate-200'
      } ${className}`}
    >
      {/* Mobile Plus / Minus Accordion Trigger */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className={`sm:hidden w-full min-h-[48px] py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00afc0] ${
          isDark
            ? 'text-white hover:text-[#6ce6f2]'
            : 'text-[#1f335c] hover:text-[#00afc0]'
        }`}
      >
        <span className="text-xs font-semibold uppercase tracking-[0.14em]">{title}</span>
        <span
          className={`w-7 h-7 flex items-center justify-center shrink-0 rounded-xs border transition-colors ${
            isDark
              ? 'border-white/25 text-[#6ce6f2]'
              : 'border-slate-300 text-[#1f335c]'
          }`}
          aria-hidden="true"
        >
          {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
        </span>
      </button>

      {/* Mobile Collapsible Content */}
      <div id={panelId} className={`${isOpen ? 'block pb-4' : 'hidden'} sm:hidden`}>
        {children}
      </div>

      {/* Tablet & Desktop Always-Visible Column */}
      <div className="hidden sm:block">
        {showDesktopHeading && (
          <h3 className={desktopHeadingClassName ?? defaultDesktopHeading}>{title}</h3>
        )}
        {children}
      </div>
    </div>
  );
};
