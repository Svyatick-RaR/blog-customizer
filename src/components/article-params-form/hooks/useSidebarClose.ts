import { useEffect } from 'react';

import type { RefObject } from 'react';

type UseSidebarCloseProps = {
  isOpen: boolean;
  asideRef: RefObject<HTMLElement | null>;
  arrowButtonRef: RefObject<HTMLDivElement | null>;
  onClose: () => void;
};

export const useSidebarClose = ({
  isOpen,
  asideRef,
  arrowButtonRef,
  onClose,
}: UseSidebarCloseProps): void => {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleClickOutside = (event: MouseEvent): void => {
      const target = event.target;

      if (
        target instanceof Node &&
        asideRef.current &&
        !asideRef.current.contains(target) &&
        !arrowButtonRef.current?.contains(target)
      ) {
        onClose();
      }
    };

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return (): void => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, asideRef, arrowButtonRef, onClose]);
};
