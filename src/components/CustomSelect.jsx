import { useEffect, useId, useRef, useState } from 'react';

export default function CustomSelect({
  id,
  label,
  options,
  value,
  onChange,
  required = false,
  error = '',
  isPlaceholder = false,
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(value);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const listboxId = useId();
  const labelId = `${id}-label`;
  const errorId = `${id}-error`;

  useEffect(() => {
    setActiveIndex(value);
  }, [value, open]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [open]);

  const selectOption = (idx) => {
    onChange(idx);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event) => {
    if (!open) {
      if (
        event.key === 'Enter' ||
        event.key === ' ' ||
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp'
      ) {
        event.preventDefault();
        setOpen(true);
      }
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex((prev) => (prev + 1) % options.length);
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
        break;
      case 'Home':
        event.preventDefault();
        setActiveIndex(0);
        break;
      case 'End':
        event.preventDefault();
        setActiveIndex(options.length - 1);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        selectOption(activeIndex);
        break;
      case 'Escape':
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        break;
      case 'Tab':
        setOpen(false);
        break;
      default:
        break;
    }
  };

  return (
    <div className="cs-field" ref={rootRef}>
      <span className="cs-label" id={labelId} onClick={() => triggerRef.current?.focus()}>
        {label}
        {required && (
          <span className="req" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </span>
      <div className={`cs-wrap${open ? ' open' : ''}${error ? ' has-error' : ''}`}>
        <button
          ref={triggerRef}
          id={id}
          type="button"
          className="cs-trigger"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-required={required || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          aria-labelledby={`${labelId} ${id}`}
          aria-controls={open ? listboxId : undefined}
          onClick={() => setOpen((prev) => !prev)}
          onKeyDown={handleKeyDown}
        >
          <span className={`cs-value${isPlaceholder ? ' placeholder' : ''}`}>
            {options[value] ?? options[0]}
          </span>
          <svg
            className="cs-chev"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>

        {open && (
          <ul
            id={listboxId}
            className="cs-menu"
            role="listbox"
            aria-labelledby={labelId}
            aria-activedescendant={`${listboxId}-opt-${activeIndex}`}
          >
            {options.map((option, idx) => {
              const isSelected = idx === value;
              const isActive = idx === activeIndex;
              return (
                <li
                  key={option}
                  id={`${listboxId}-opt-${idx}`}
                  role="option"
                  aria-selected={isSelected}
                  className={`cs-opt${isSelected ? ' selected' : ''}${isActive ? ' active' : ''}`}
                  onPointerEnter={() => setActiveIndex(idx)}
                  onMouseDown={(e) => {
                    // Prevent trigger blur before click registers
                    e.preventDefault();
                  }}
                  onClick={() => selectOption(idx)}
                >
                  <span>{option}</span>
                  {isSelected && (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {error && (
        <span className="field-err" id={errorId} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
