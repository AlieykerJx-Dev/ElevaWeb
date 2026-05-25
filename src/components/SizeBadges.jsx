import { getSizeStock } from '../lib/stockUtils';

export default function SizeBadges({ sizes, selectedSize, onSelect }) {
  if (!sizes?.length) {
    return (
      <p className="text-xs text-zinc-500">Sin tallas registradas</p>
    );
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {sizes.map((entry) => {
        const stock = getSizeStock(entry);
        const isSelected = selectedSize === entry.size;
        const inStock = stock > 0;

        return (
          <button
            key={entry.size}
            type="button"
            onClick={() => onSelect(entry.size)}
            className={[
              'rounded-full border px-2.5 py-1 text-xs font-medium transition-all duration-200',
              isSelected
                ? 'border-white bg-white text-zinc-900 shadow-sm'
                : inStock
                  ? 'border-zinc-600 bg-zinc-900/80 text-zinc-200 hover:border-zinc-400'
                  : 'border-zinc-800 bg-zinc-950 text-zinc-500',
            ].join(' ')}
            aria-pressed={isSelected}
          >
            <span>{entry.size}</span>
            <span
              className={`ml-1 tabular-nums ${inStock ? 'text-zinc-500' : 'text-zinc-600'}`}
            >
              {inStock ? stock : '0'}
            </span>
          </button>
        );
      })}
    </div>
  );
}
