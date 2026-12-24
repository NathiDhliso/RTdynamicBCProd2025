import React, { useEffect, useId, useRef } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

/** Uses the browser's own dialog, which handles focus, the Escape key and the page behind it. */
const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog?.open) dialog?.showModal();
    if (!isOpen && dialog?.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        // A click on the dialog itself, not its contents, is a click on the backdrop
        if (event.target === event.currentTarget) onClose();
      }}
      className="max-h-[85vh] w-[min(42rem,calc(100%-40px))] bg-navy-pale p-0 text-navy backdrop:bg-navy/40"
    >
      <div className="p-7 sm:p-12">
        <div className="mb-5 flex items-start justify-between gap-6">
          <h2 id={titleId} className="!text-[2.2rem]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] text-base font-medium underline decoration-1 underline-offset-[7px]"
          >
            Close
          </button>
        </div>
        <div className="space-y-4 text-navy-soft [&_h3]:pt-4 [&_h3]:!text-[1.4rem] [&_h3]:text-navy">{children}</div>
      </div>
    </dialog>
  );
};

export default Modal;
