import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useState } from "react";

type ExpandingSearchDockProps = {
  onSearch?: (query: string) => void;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
};

export function ExpandingSearchDock({
  onSearch,
  placeholder = "Search...",
  value = "",
  onChange,
}: ExpandingSearchDockProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleExpand = () => {
    setIsExpanded(true);
  };

  const handleCollapse = () => {
    setIsExpanded(false);
    if (onChange) {
      onChange("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch && value) {
      onSearch(value);
    }
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {!isExpanded ? (
          <motion.button
            key="icon"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={handleExpand}
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded border border-border bg-transparent transition-colors hover:bg-muted"
            style={{
              color: "var(--text-secondary)",
            }}
          >
            <Search className="h-4 w-4" />
          </motion.button>
        ) : (
          <motion.form
            key="input"
            initial={{ width: 40, opacity: 0 }}
            animate={{ width: 280, opacity: 1 }}
            exit={{ width: 40, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
            onSubmit={handleSubmit}
            className="relative"
          >
            <motion.div
              initial={{ backdropFilter: "blur(0px)" }}
              animate={{ backdropFilter: "blur(0px)" }}
              className="relative flex items-center gap-2 overflow-hidden rounded border border-border bg-transparent"
              style={{
                borderColor: "var(--border)",
                padding: "8px 12px",
              }}
            >
              <div className="flex-shrink-0">
                <Search
                  className="h-4 w-4"
                  style={{
                    color: "var(--text-secondary)",
                  }}
                />
              </div>
              <input
                type="text"
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
                placeholder={placeholder}
                autoFocus
                className="h-6 flex-1 bg-transparent text-sm outline-none"
                style={{
                  color: "var(--text-primary)",
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-base)",
                  padding: 0,
                }}
              />
              <motion.button
                type="button"
                onClick={handleCollapse}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded transition-colors hover:bg-muted"
              >
                <X
                  className="h-4 w-4"
                  style={{
                    color: "var(--text-secondary)",
                  }}
                />
              </motion.button>
            </motion.div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
