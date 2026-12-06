//src/componets/modales/ConfirmOrderModal
import type { JSX } from "react";
import { Modal } from "../..//ui/Modal";
import { Button } from "../..//ui/Button";

interface ConfirmOrderModalProps {
  isOpen: boolean;
  totalPrice: number;
  totalItems: number;
  isSubmitting: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmOrderModal({
  isOpen,
  totalPrice,
  totalItems,
  isSubmitting,
  onCancel,
  onConfirm,
}: ConfirmOrderModalProps): JSX.Element | null {
  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onCancel} title="Confirmar compra">
      <div className="space-y-4">
        <p className="text-base font-semibold text-[var(--text)]">
          ¿Está seguro que desea realizar la compra?
        </p>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-3.5 text-sm">
          <div className="flex justify-between">
            <span className="text-[var(--text-muted)]">Unidades:</span>
            <span className="font-bold">{totalItems}</span>
          </div>
          <div className="mt-1 flex justify-between">
            <span className="text-[var(--text-muted)]">Entrega:</span>
            <span className="font-bold">Retiro en el local</span>
          </div>
          <div className="mt-2 flex justify-between border-t border-[var(--border)] pt-2 text-base">
            <span className="font-bold">Total a pagar:</span>
            <span className="font-extrabold text-[var(--primary)]">
              ${totalPrice.toLocaleString("es-AR")}
            </span>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="outline" onClick={onCancel} disabled={isSubmitting}>
            Cancelar
          </Button>
          <Button onClick={onConfirm} loading={isSubmitting}>
            Confirmar / OK
          </Button>
        </div>
      </div>
    </Modal>
  );
}