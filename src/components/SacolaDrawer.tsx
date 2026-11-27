import {Minus, Plus, ShoppingBag, Trash2, X, ArrowUpRight} from 'lucide-react';
import {buildWhatsAppUrl, formatBRL, MenuItem} from '../data/catalog';

export interface BagLine {
  item: MenuItem;
  quantity: number;
}

interface SacolaDrawerProps {
  open: boolean;
  onClose: () => void;
  lines: BagLine[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function SacolaDrawer({
  open,
  onClose,
  lines,
  onUpdateQty,
  onRemove,
  onClear,
}: SacolaDrawerProps) {
  if (!open) return null;

  const subtotal = lines.reduce(
    (sum, line) => sum + line.item.price * line.quantity,
    0,
  );

  const whatsappSummary =
    lines.length > 0
      ? [
          'Olá, Chocolate do Cerrado! Gostaria de fazer um pedido:',
          ...lines.map(
            (l) =>
              `• ${l.quantity}x ${l.item.name} (${formatBRL(l.item.price * l.quantity)})`,
          ),
          `Total estimado: ${formatBRL(subtotal)}`,
        ].join('\n')
      : 'Olá, Chocolate do Cerrado! Gostaria de fazer uma encomenda.';

  const whatsappUrl = buildWhatsAppUrl(whatsappSummary);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sacola-title"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[hsl(var(--ink)/0.45)] backdrop-blur-xs transition-opacity"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[hsl(var(--border))] bg-[hsl(var(--bg))] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[hsl(var(--border))] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[hsl(var(--accent-text))]" />
            <h2
              id="sacola-title"
              className="font-display text-xl font-semibold text-[hsl(var(--ink))]"
            >
              Seu Pedido
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar sacola de pedido"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[hsl(var(--border))] text-[hsl(var(--ink))] transition-colors hover:bg-[hsl(var(--surface))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--accent))]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag
                className="h-10 w-10 text-[hsl(var(--ink-muted))]"
                strokeWidth={1.25}
              />
              <p className="mt-4 font-display text-lg font-medium text-[hsl(var(--ink))]">
                Sua sacola está vazia
              </p>
              <p className="mt-1 max-w-xs text-sm text-[hsl(var(--ink-muted))]">
                Escolha seus panetones, cestas ou bebidas no cardápio para montar
                seu pedido direto no WhatsApp.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[hsl(var(--border))]">
              {lines.map(({item, quantity}) => (
                <li key={item.id} className="py-5 first:pt-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-[hsl(var(--ink-muted))]">
                        {item.category} · {item.weightOrUnit}
                      </p>
                      <h3 className="mt-0.5 font-display text-base font-semibold text-[hsl(var(--ink))]">
                        {item.name}
                      </h3>
                    </div>
                    <span className="tabular-nums shrink-0 text-sm font-semibold text-[hsl(var(--ink))]">
                      {formatBRL(item.price * quantity)}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--surface-elevated))]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label={`Diminuir quantidade de ${item.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center text-[hsl(var(--ink))] transition-colors hover:bg-[hsl(var(--surface))]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="tabular-nums min-w-[2.25rem] text-center text-sm font-semibold text-[hsl(var(--ink))]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label={`Aumentar quantidade de ${item.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center text-[hsl(var(--ink))] transition-colors hover:bg-[hsl(var(--surface))]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[hsl(var(--ink-muted))] transition-colors hover:text-[hsl(var(--accent-text))]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remover
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-[hsl(var(--border))] bg-[hsl(var(--surface))] px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-[hsl(var(--ink-muted))]">
                Total estimado
              </span>
              <span className="tabular-nums font-display text-2xl font-semibold text-[hsl(var(--ink))]">
                {formatBRL(subtotal)}
              </span>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[hsl(var(--accent))] px-6 py-3 text-sm font-semibold text-[hsl(var(--accent-foreground))] transition-colors hover:bg-[hsl(var(--accent-hover))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--accent))]"
            >
              Finalizar pedido no WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onClear}
              className="mt-2 w-full py-2 text-center text-xs font-medium text-[hsl(var(--ink-muted))] transition-colors hover:text-[hsl(var(--ink))]"
            >
              Limpar seleção
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
