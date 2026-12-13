import { useCallback, useEffect, useRef, useState } from "react";
import { useRecoilState, useRecoilValue } from "recoil";
import { currentProgram, programStatus } from "../store/useProgramStatus";
import { programs, system } from "../constants/desktopData";
import useDesktopActions from "../hooks/useDesktopActions";
import { OPEN_PROGRAM_EVENT } from "../utils/consoleEasterEgg";
import RunDialog from "./RunDialog";
import ShutDownDialog from "./ShutDownDialog";

type Dialog = "run" | "shutdown" | null;

// 시작 > Programs 하위 메뉴. icon 은 Start.scss 의 아이콘 클래스 이름.
const PROGRAM_ITEMS = [
  { id: "ie", label: "Internet Explorer", accessKey: 0 },
  { id: "msdos", label: "MS-DOS Prompt", accessKey: 0 },
  { id: "myPc", label: "My Profile", accessKey: 3 },
  { id: "myDoc", label: "My Projects", accessKey: 4 },
  { id: "notepad", label: "Notepad", accessKey: 0 },
];

function Start() {
  const programArr = useRecoilValue(programStatus);
  const [activeProgram, setActiveProgram] = useRecoilState(currentProgram);
  const { openProgram } = useDesktopActions();
  const [startMenuActive, setStartMenuActive] = useState<boolean>(false);
  const [dialog, setDialog] = useState<Dialog>(null);
  const [programsMenu, setProgramsMenu] = useState<{ top: number; left: number } | null>(null);
  const programsButtonRef = useRef<HTMLButtonElement>(null);
  const [now, setNow] = useState<Date>(new Date());

  // 98 시계는 분 단위라 분이 바뀔 때만 다시 그린다.
  useEffect(() => {
    const timer = setInterval(() => {
      const next = new Date();
      setNow((prev) => (prev.getMinutes() === next.getMinutes() ? prev : next));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const startButton = document.querySelector(".StartButton");
      const startMenu = document.querySelector(".startMenu");

      if (
        startButton &&
        startMenu &&
        !startButton.contains(target) &&
        !startMenu.contains(target) &&
        !target.closest(".startSubMenu")
      ) {
        setStartMenuActive(false);
      }
    };

    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  // 콘솔의 girgir.hire() 같은 명령이 보내는 이벤트를 받아 창을 연다.
  useEffect(() => {
    const handleOpen = (e: Event) => openProgram((e as CustomEvent<string>).detail);
    window.addEventListener(OPEN_PROGRAM_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_PROGRAM_EVENT, handleOpen);
  }, [openProgram]);

  // 시작 메뉴가 닫히면 하위 메뉴도 닫는다.
  useEffect(() => {
    if (!startMenuActive) setProgramsMenu(null);
  }, [startMenuActive]);

  // 98 처럼 Programs 에 마우스를 올리면 오른쪽에 하위 메뉴가 펼쳐진다.
  const openProgramsMenu = () => {
    const rect = programsButtonRef.current?.getBoundingClientRect();
    if (rect) setProgramsMenu({ top: rect.top - 3, left: rect.right });
  };

  // 시작 메뉴는 아래에서 위로 펼쳐지는 애니메이션이 있어서,
  // 펼쳐지는 도중에 연 하위 메뉴는 애니메이션이 끝난 뒤 위치를 다시 잡는다.
  const handleStartMenuTransitionEnd = () => {
    if (programsMenu) openProgramsMenu();
  };

  const closeProgramsMenu = () => setProgramsMenu(null);

  const openDialog = (next: Dialog) => {
    setStartMenuActive(false);
    setDialog(next);
  };

  const closeDialog = useCallback(() => setDialog(null), []);

  // 활성 창 버튼을 다시 누르면 최소화, 아니면 복원하고 앞으로 가져온다.
  const handleTaskbarClick = (programId: string) => {
    const $window = document.querySelector(`#${programId}App`);
    const isMinimized = $window?.classList.contains("minimized");

    if (activeProgram === programId && !isMinimized) {
      $window?.classList.add("minimized");
      setActiveProgram("");
      return;
    }

    $window?.classList.remove("minimized");
    setActiveProgram(programId);
  };

  const minimizeAllPrograms = () => {
    setActiveProgram("");
    document
      .querySelectorAll(".DeskTopScreen .ProgramWindow")
      .forEach((prog) => prog.classList.add("minimized"));
  };

  const handleMenuOpen = (programId: string) => {
    setStartMenuActive(false);
    openProgram(programId);
  };

  const timeText = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  const dateText = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="StartBar">
      <div className="startWrap">
        <button
          className={`StartButton ${startMenuActive ? "active" : ""}`}
          onClick={() => setStartMenuActive((prev) => !prev)}
          aria-label="Start"
        ></button>
        <div
          className={`startMenu ${startMenuActive ? "active" : ""}`}
          onTransitionEnd={handleStartMenuTransitionEnd}
        >
          <span className="sideLabel"><strong>Windows</strong> 91</span>
          <ul onMouseOver={(e) => !(e.target as HTMLElement).closest(".startpPrograms") && closeProgramsMenu()}>
            <li>
              <button
                ref={programsButtonRef}
                className={`startpPrograms ${programsMenu ? "open" : ""}`}
                aria-haspopup="menu"
                aria-expanded={Boolean(programsMenu)}
                onMouseEnter={openProgramsMenu}
                onClick={openProgramsMenu}
              >
                <span>P</span>rograms
              </button>
            </li>
            <li><button className="startDocuments" onClick={() => handleMenuOpen(programs.PROJECTS.ID)}><span>D</span>ocuments</button></li>
            <li><button className="startSetting" onClick={() => handleMenuOpen(system.DISPLAY.ID)}><span>S</span>ettings</button></li>
            <li><button className="startFind" onClick={() => handleMenuOpen(system.FIND.ID)}><span>F</span>ind</button></li>
            <li><button className="startHelp" onClick={() => handleMenuOpen(programs.ABOUT_ME.ID)}><span>H</span>elp</button></li>
            <li><button className="startRun" onClick={() => openDialog("run")}><span>R</span>un...</button></li>
            <li><button className="startShutdown" onClick={() => openDialog("shutdown")}>Sh<span>u</span>t Down...</button></li>
          </ul>
        </div>
      </div>
      <div className="quickButtonWrap">
        <button className="quickBtn" onClick={minimizeAllPrograms} aria-label="Show Desktop"></button>
      </div>
      <div className="appPanelWrap">
        {programArr.map((item) => (
          <button
            className={`runningProgram ${item.program === activeProgram ? "active" : ""}`}
            key={item.program}
            data-program-name={item.program}
            onClick={() => item.program && handleTaskbarClick(item.program)}
          >
            <span>{item.name}</span>
          </button>
        ))}
      </div>
      <div className="notiWrap">
        <time dateTime={now.toISOString()} title={dateText}>{timeText}</time>
      </div>

      {startMenuActive && programsMenu && (
        <ul className="contextMenu startSubMenu" role="menu" style={programsMenu}>
          {PROGRAM_ITEMS.map((item) => (
            <li key={item.id} role="none">
              <button role="menuitem" onClick={() => handleMenuOpen(item.id)}>
                <span className={`subMenuIcon ${item.id}`} aria-hidden="true"></span>
                <span>
                  {item.label.slice(0, item.accessKey)}
                  <span className="accessKey">{item.label[item.accessKey]}</span>
                  {item.label.slice(item.accessKey + 1)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {dialog === "run" && (
        <RunDialog onClose={closeDialog} onShutDown={() => setDialog("shutdown")} />
      )}
      {dialog === "shutdown" && <ShutDownDialog onClose={closeDialog} />}
    </div>
  );
}

export default Start;
