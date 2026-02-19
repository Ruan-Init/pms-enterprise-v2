"use client";
import Modal from "./Modal";

interface Props {
  isOpen: boolean; onClose: () => void; onConfirm: () => void;
  title: string; message: string; confirmLabel?: string; cancelLabel?: string;
}

export default function ConfirmDialog({ isOpen, onClose, onConfirm, title, message, confirmLabel = "Confirmar", cancelLabel = "Cancelar" }: Props) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>{message}</p>
      <div className="flex justify-end gap-3">
        <button className="btn-secondary" onClick={onClose}>{cancelLabel}</button>
        <button className="btn-danger" onClick={() => { onConfirm(); onClose(); }}>
          <i className="pi pi-trash" />{confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
