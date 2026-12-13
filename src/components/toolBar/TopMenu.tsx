import { MouseEvent, useCallback, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useSetRecoilState } from "recoil";
import { programStatus } from "../../store/useProgramStatus";
import useDesktopActions from "../../hooks/useDesktopActions";
import DesktopContextMenu, { MenuEntry } from "../DesktopContextMenu";

type MenuName = "File" | "Edit" | "View" | "Go" | "Favorites" | "Tools" | "Help";

interface TopMenuProps {
  // 메뉴가 붙어 있는 창의 프로그램 ID (예: myPc, ie, notepad)
  programId: string;
  variant: "folder" | "explorer" | "notepad" | "paint";
  // IE 의 Go > Home Page 처럼 창 안의 상태를 바꿔야 하는 동작
  onHome?: () => void;
}

// 버튼 순서는 기존 CSS(nth-child 로 일부 메뉴를 숨김)에 맞춰 그대로 둔다.
const MENU_BUTTONS: { name: MenuName; accessKey: number }[] = [
  { name: "File", accessKey: 0 },
  { name: "Edit", accessKey: 0 },
  { name: "View", accessKey: 0 },
  { name: "Go", accessKey: 0 },
  { name: "Favorites", accessKey: 1 },
  { name: "Tools", accessKey: 0 },
  { name: "Help", accessKey: 0 },
];

const ABOUT_TEXT = `GirgirOS 91
Version 4.10.1998
Copyright © 1981-1998 Girgirsoft

This product is licensed to:
방문자님

Memory: 640 KB (열정은 무제한)`;

function TopMenu({ programId, variant, onHome }: TopMenuProps) {
  const setProgramArr = useSetRecoilState(programStatus);
  const { openProgram, showAlert } = useDesktopActions();
  const [open, setOpen] = useState<{ name: MenuName; x: number; y: number } | null>(null);

  const windowSelector = `#${programId}App`;

  const close = useCallback(() => setOpen(null), []);

  // 98 의 Refresh 처럼 창 내용을 잠깐 지웠다가 다시 그린다.
  const refresh = useCallback(() => {
    const body = document.querySelector<HTMLElement>(`${windowSelector} .window-body`);
    if (!body) return;
    body.style.visibility = "hidden";
    setTimeout(() => (body.style.visibility = ""), 120);
  }, [windowSelector]);

  const selectAll = useCallback(() => {
    if (variant === "notepad") {
      document.querySelector<HTMLTextAreaElement>(`${windowSelector} textarea`)?.select();
      return;
    }
    document
      .querySelectorAll(`${windowSelector} .fileList .appIcon`)
      .forEach((icon) => icon.classList.add("focused"));
  }, [variant, windowSelector]);

  const menus = useMemo<Record<MenuName, MenuEntry[]>>(() => {
    const canSelectAll = variant === "folder" || variant === "notepad";

    return {
      File: [
        {
          label: "Close",
          accessKey: 0,
          onSelect: () => setProgramArr((prev) => prev.filter((prog) => prog.program !== programId)),
        },
      ],
      Edit: [{ label: "Select All", accessKey: 7, disabled: !canSelectAll, onSelect: selectAll }],
      View: [{ label: "Refresh", accessKey: 2, onSelect: refresh }],
      Go: [
        { label: "Home Page", accessKey: 0, onSelect: () => (onHome ? onHome() : openProgram("ie")) },
        { label: "My Profile", accessKey: 3, separatorBefore: true, onSelect: () => openProgram("myPc") },
        { label: "My Projects", accessKey: 4, onSelect: () => openProgram("myDoc") },
      ],
      Favorites: [
        { label: "Github", accessKey: 0, onSelect: () => openProgram("github") },
        { label: "Resume", accessKey: 0, onSelect: () => openProgram("wanted") },
      ],
      Tools: [
        { label: "Find Files or Folders...", accessKey: 0, onSelect: () => openProgram("find") },
        { label: "MS-DOS Prompt", accessKey: 0, onSelect: () => openProgram("msdos") },
      ],
      Help: [
        { label: "Help Topics", accessKey: 0, onSelect: () => openProgram("about") },
        {
          label: "About GirgirOS",
          accessKey: 0,
          separatorBefore: true,
          onSelect: () => showAlert("aboutGirgirOS", "About GirgirOS", ABOUT_TEXT, "info"),
        },
      ],
    };
  }, [variant, programId, onHome, openProgram, showAlert, setProgramArr, selectAll, refresh]);

  const openMenu = (name: MenuName, button: HTMLElement) => {
    const rect = button.getBoundingClientRect();
    setOpen({ name, x: rect.left, y: rect.bottom });
  };

  const handleClick = (name: MenuName) => (e: MouseEvent<HTMLButtonElement>) => {
    if (open?.name === name) close();
    else openMenu(name, e.currentTarget);
  };

  // 98 처럼 메뉴가 열린 상태에서 옆 메뉴에 마우스를 올리면 그 메뉴로 바뀐다.
  const handleMouseEnter = (name: MenuName) => (e: MouseEvent<HTMLButtonElement>) => {
    if (open && open.name !== name) openMenu(name, e.currentTarget);
  };

  // 창은 드래그용 transform 이 걸려 있어 fixed 위치가 어긋나므로 바탕화면에 그린다.
  const menuRoot = document.querySelector(".DeskTopScreen") ?? document.body;

  return (
    <div className="toolBar topMenu">
      {MENU_BUTTONS.map(({ name, accessKey }) => (
        <button
          key={name}
          className={open?.name === name ? "open" : undefined}
          aria-haspopup="menu"
          aria-expanded={open?.name === name}
          onMouseDown={(e) => e.stopPropagation()}
          onClick={handleClick(name)}
          onMouseEnter={handleMouseEnter(name)}
        >
          {name.slice(0, accessKey)}
          <span>{name[accessKey]}</span>
          {name.slice(accessKey + 1)}
        </button>
      ))}
      {open &&
        createPortal(
          <DesktopContextMenu
            key={open.name}
            x={open.x}
            y={open.y}
            items={menus[open.name]}
            onClose={close}
          />,
          menuRoot
        )}
    </div>
  );
}

export default TopMenu;
