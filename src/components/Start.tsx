import { useCallback, useEffect, useState } from "react";
import { useRecoilState, useRecoilValue } from "recoil";
import { currentProgram, programStatus } from "../store/useProgramStatus";
import { programs } from "../constants/desktopData";
import useDesktopActions from "../hooks/useDesktopActions";
import RunDialog from "./RunDialog";
import ShutDownDialog from "./ShutDownDialog";

type Dialog = "run" | "shutdown" | null;

function Start() {
  const programArr = useRecoilValue(programStatus);
  const [activeProgram, setActiveProgram] = useRecoilState(currentProgram);
  const { openProgram, showAlert } = useDesktopActions();
  const [startMenuActive, setStartMenuActive] = useState<boolean>(false);
  const [dialog, setDialog] = useState<Dialog>(null);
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
        !startMenu.contains(target)
      ) {
        setStartMenuActive(false);
      }
    };

    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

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

  const handleNotSupported = (id: string) => {
    setStartMenuActive(false);
    showAlert(id, id, "Not supported.");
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
        <div className={`startMenu ${startMenuActive ? "active" : ""}`}>
          <span className="sideLabel"><strong>Windows</strong> 91</span>
          <ul>
            <li><button className="startpPrograms" onClick={() => handleNotSupported("programs")}><span>P</span>rograms</button></li>
            <li><button className="startDocuments" onClick={() => handleMenuOpen(programs.PROJECTS.ID)}><span>D</span>ocuments</button></li>
            <li><button className="startSetting" onClick={() => handleNotSupported("setting")}><span>S</span>etting</button></li>
            <li><button className="startFind" onClick={() => handleNotSupported("find")}><span>F</span>ind</button></li>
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

      {dialog === "run" && (
        <RunDialog onClose={closeDialog} onShutDown={() => setDialog("shutdown")} />
      )}
      {dialog === "shutdown" && <ShutDownDialog onClose={closeDialog} />}
    </div>
  );
}

export default Start;
