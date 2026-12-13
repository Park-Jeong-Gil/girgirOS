import { forwardRef, KeyboardEvent, MouseEvent, useCallback, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useSetRecoilState } from "recoil";
import { blueScreenState } from "../store/useSystemStatus";
import useDesktopActions from "../hooks/useDesktopActions";
import DesktopContextMenu, { MenuEntry } from "./DesktopContextMenu";

interface IconProps {
  type: string;
  id: string;
  name: string;
  desc: string;
}

// 같은 아이콘을 이 시간 안에 이만큼 누르면 블루스크린이 뜬다.
const CRASH_CLICKS = 10;
const CRASH_WINDOW_MS = 3000;

const DIRECTIONS: Record<string, [number, number]> = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
};

const clearMultiSelection = (icon: HTMLElement) => {
  icon
    .closest("menu, .fileList")
    ?.querySelectorAll(".appIcon.focused")
    .forEach((el) => el.classList.remove("focused"));
};

// 바탕화면(세로 줄)과 폴더(격자) 모두에서 쓰도록, 화면상 위치로 방향키 방향의 가장 가까운 아이콘을 찾는다.
const focusNearestIcon = (current: HTMLElement, [dx, dy]: [number, number]) => {
  const icons = [
    ...(current.closest("menu, .fileList")?.querySelectorAll<HTMLElement>(".appIcon") ?? []),
  ];
  const center = (el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  };
  const from = center(current);

  let best: HTMLElement | null = null;
  let bestScore = Infinity;

  icons.forEach((icon) => {
    if (icon === current) return;
    const to = center(icon);
    const along = (to.x - from.x) * dx + (to.y - from.y) * dy;
    if (along <= 1) return;
    const across = Math.abs((to.x - from.x) * dy) + Math.abs((to.y - from.y) * dx);
    const score = along + across * 2;
    if (score < bestScore) {
      bestScore = score;
      best = icon;
    }
  });

  if (best) {
    clearMultiSelection(current);
    (best as HTMLElement).focus();
  }
};

const Icon = forwardRef<HTMLButtonElement, IconProps>(({ type, id, name, desc }, ref) => {
  const { openProgram, showAlert } = useDesktopActions();
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);
  const setBlueScreen = useSetRecoilState(blueScreenState);
  const clickTimes = useRef<number[]>([]);

  const handleClick = () => {
    const now = Date.now();
    clickTimes.current = [...clickTimes.current.filter((time) => now - time < CRASH_WINDOW_MS), now];
    if (clickTimes.current.length >= CRASH_CLICKS) {
      clickTimes.current = [];
      setBlueScreen(true);
    }
  };

  // 휴지통 메모 같은 alert 타입은 알림창으로, 나머지는 창이나 링크로 연다.
  const run = useCallback(() => {
    if (type === "alert") showAlert(id, name, desc);
    else openProgram(id);
  }, [type, id, name, desc, openProgram, showAlert]);

  const showProperties = useCallback(() => {
    showAlert(`${id}Properties`, `${name.replace(/\s+/g, " ")} Properties`, desc, "info");
  }, [id, name, desc, showAlert]);

  const menuItems = useMemo<MenuEntry[]>(
    () => [
      { label: "Open", accessKey: 0, isDefault: true, onSelect: run },
      { label: "Properties", accessKey: 1, separatorBefore: true, onSelect: showProperties },
    ],
    [run, showProperties]
  );

  const closeMenu = useCallback(() => setMenu(null), []);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      run();
      return;
    }
    const direction = DIRECTIONS[e.key];
    if (!direction) return;
    e.preventDefault();
    focusNearestIcon(e.currentTarget, direction);
  };

  const handleMouseDown = (e: MouseEvent<HTMLButtonElement>) => {
    // 드래그로 여러 개를 고른 상태에서 하나를 누르면 98 처럼 그 아이콘만 선택된다.
    if (e.button === 0) clearMultiSelection(e.currentTarget);
  };

  const handleContextMenu = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    clearMultiSelection(e.currentTarget);
    // 98 처럼 메뉴를 닫은 뒤에도 우클릭한 아이콘이 선택된 채로 남는다. (바탕화면을 누르면 해제)
    e.currentTarget.classList.add("focused");
    e.currentTarget.focus();
    setMenu({ x: e.clientX, y: e.clientY });
  };

  // 폴더 창은 드래그용 transform 이 걸려 있어 fixed 위치가 어긋나므로 바탕화면에 그린다.
  const menuRoot = document.querySelector(".DeskTopScreen") ?? document.body;

  return (
    <>
      <button
        ref={ref}
        id={id}
        className={`appIcon ${type}`}
        title={desc}
        onClick={handleClick}
        onDoubleClick={run}
        onKeyDown={handleKeyDown}
        onMouseDown={handleMouseDown}
        onContextMenu={handleContextMenu}
      >
        <span className="iconImage"></span>
        <span className="iconName">{name}</span>
      </button>
      {menu &&
        createPortal(
          <DesktopContextMenu x={menu.x} y={menu.y} items={menuItems} onClose={closeMenu} />,
          menuRoot
        )}
    </>
  );
});

export default Icon;
