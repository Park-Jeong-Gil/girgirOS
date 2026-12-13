import { useEffect, useLayoutEffect, useRef, useState } from "react";

export interface MenuEntry {
  label: string;
  // label 에서 밑줄을 그을 글자 위치 (98 단축키 표시)
  accessKey?: number;
  disabled?: boolean;
  // 더블클릭과 같은 동작인 기본 항목. 98 처럼 굵게 보여준다.
  isDefault?: boolean;
  separatorBefore?: boolean;
  onSelect?: () => void;
}

interface DesktopContextMenuProps {
  x: number;
  y: number;
  items: MenuEntry[];
  onClose: () => void;
}

function DesktopContextMenu({ x, y, items, onClose }: DesktopContextMenuProps) {
  const menuRef = useRef<HTMLUListElement>(null);
  const [position, setPosition] = useState({ left: x, top: y });

  // 화면 밖으로 나가면 98 처럼 커서 반대쪽으로 펼친다.
  useLayoutEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    const { width, height } = menu.getBoundingClientRect();
    setPosition({
      left: x + width > window.innerWidth ? Math.max(x - width, 0) : x,
      top: y + height > window.innerHeight ? Math.max(y - height, 0) : y,
    });
  }, [x, y]);

  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) onClose();
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      const item = items.find(
        (entry) =>
          !entry.disabled &&
          entry.accessKey !== undefined &&
          entry.label[entry.accessKey].toLowerCase() === e.key.toLowerCase()
      );
      if (item) {
        onClose();
        item.onSelect?.();
      }
    };

    window.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", onClose);
    return () => {
      window.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", onClose);
    };
  }, [items, onClose]);

  const renderLabel = ({ label, accessKey }: MenuEntry) =>
    accessKey === undefined ? (
      label
    ) : (
      <>
        {label.slice(0, accessKey)}
        <span className="accessKey">{label[accessKey]}</span>
        {label.slice(accessKey + 1)}
      </>
    );

  return (
    <ul
      className="contextMenu"
      role="menu"
      ref={menuRef}
      style={position}
      onContextMenu={(e) => e.preventDefault()}
    >
      {items.map((item) => (
        <li key={item.label} role="none" className={item.separatorBefore ? "separated" : ""}>
          <button
            role="menuitem"
            className={item.isDefault ? "default" : undefined}
            disabled={item.disabled}
            onClick={() => {
              onClose();
              item.onSelect?.();
            }}
          >
            {renderLabel(item)}
          </button>
        </li>
      ))}
    </ul>
  );
}

export default DesktopContextMenu;
