import { Icon } from '@/components/icon';
import { useId } from 'react';
import styles from './command-palette.module.css';
import type { PaletteItem } from './palette-items';

interface PaletteListProps {
  items: PaletteItem[];
  activeIndex: number;
  onSelect: (item: PaletteItem) => void;
  onActivate: (index: number) => void;
}

const ICON_SIZE = 1.125;

interface IndexedItem {
  item: PaletteItem;
  index: number;
}

function groupItems(items: PaletteItem[]) {
  const names = [...new Set(items.map((item) => item.group))];
  return names.map((name) => ({
    name,
    items: items.flatMap((item, index): IndexedItem[] =>
      item.group === name ? [{ item, index }] : [],
    ),
  }));
}

export function PaletteList({ items, activeIndex, onSelect, onActivate }: PaletteListProps) {
  const listId = useId();

  return (
    <div id="command-palette-listbox" role="listbox" aria-label="Results" className={styles.list}>
      {groupItems(items).map((group, groupIndex) => {
        const labelId = `${listId}-${groupIndex}`;
        return (
          <div key={group.name} role="group" aria-labelledby={labelId} className={styles.group}>
            <span id={labelId} className={styles.groupLabel}>
              {group.name}
            </span>
            {group.items.map(({ item, index }) => (
              <div
                key={item.id}
                id={item.id}
                role="option"
                aria-selected={index === activeIndex}
                className={styles.option}
                tabIndex={-1}
                onClick={() => onSelect(item)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    onSelect(item);
                  }
                }}
                onMouseMove={() => onActivate(index)}
              >
                <Icon name={item.icon} size={ICON_SIZE} className={styles.optionIcon} />
                <span className={styles.optionLabel}>{item.label}</span>
                {item.meta && <span className={styles.meta}>{item.meta}</span>}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
