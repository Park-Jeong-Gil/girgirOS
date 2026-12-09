import { FormEvent, KeyboardEvent as ReactKeyboardEvent, useEffect, useRef, useState } from "react";
import useDesktopActions from "../hooks/useDesktopActions";

interface RunDialogProps {
  onClose: () => void;
  onShutDown: () => void;
}

const HISTORY_KEY = "girgirOS.runHistory";

// 입력값 → 실행할 프로그램 ID
const PROGRAM_COMMANDS: Record<string, string> = {
  notepad: "notepad",
  "notepad.exe": "notepad",
  iexplore: "ie",
  "iexplore.exe": "ie",
  explorer: "myPc",
  "explorer.exe": "myPc",
  winver: "about",
  help: "about",
  profile: "profile",
  "my computer": "myPc",
  mypc: "myPc",
  projects: "myDoc",
  recycled: "trashCan",
  website: "website",
  design: "design",
  github: "github",
  resume: "wanted",
};

const loadHistory = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
};

function RunDialog({ onClose, onShutDown }: RunDialogProps) {
  const { openProgram, showAlert } = useDesktopActions();
  const [history] = useState<string[]>(loadHistory);
  const [value, setValue] = useState(history[0] ?? "");
  const [listOpen, setListOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.select();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const toggleList = () => {
    if (!history.length) return;
    setHighlighted(history.indexOf(value));
    setListOpen((prev) => !prev);
  };

  const pickHistory = (item: string) => {
    setValue(item);
    setListOpen(false);
    inputRef.current?.focus();
  };

  // 98 콤보박스처럼 Alt+↓ 로 목록을 열고, 열린 상태에서는 ↑↓/Enter/Esc 로 고른다.
  const handleInputKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (!listOpen) {
      if ((e.altKey && e.key === "ArrowDown") || e.key === "F4") {
        e.preventDefault();
        toggleList();
      }
      return;
    }

    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setHighlighted((prev) => Math.min(Math.max(prev + step, 0), history.length - 1));
    } else if (e.key === "Enter" && highlighted >= 0) {
      e.preventDefault();
      pickHistory(history[highlighted]);
    } else if (e.key === "Escape") {
      e.stopPropagation();
      setListOpen(false);
    }
  };

  const saveHistory = (command: string) => {
    const next = [command, ...history.filter((item) => item !== command)].slice(0, 10);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  };

  const runCommand = (raw: string) => {
    const command = raw.trim().toLowerCase().replace(/\s+/g, " ");

    if (PROGRAM_COMMANDS[command]) {
      openProgram(PROGRAM_COMMANDS[command]);
      return;
    }

    if (/^(https?:\/\/|www\.)/.test(command)) {
      window.open(command.startsWith("www.") ? `https://${raw.trim()}` : raw.trim(), "_blank");
      return;
    }

    switch (command) {
      case "format c:":
      case "format c":
        showAlert(
          "runFormat",
          "Format C:",
          "C: 드라이브를 포맷할 수 없습니다. 여기 담긴 포트폴리오가 너무 소중하기 때문입니다.",
          "error"
        );
        return;
      case "hire":
      case "hire girgir":
      case "채용":
        openProgram("profile");
        showAlert(
          "runHire",
          "탁월한 선택",
          "훌륭한 결정입니다! 방금 열린 프로필 창에서 연락처를 확인해 주세요.",
          "info"
        );
        return;
      case "cmd":
      case "command":
      case "command.com":
        showAlert(
          "runCmd",
          "MS-DOS Prompt",
          "MS-DOS 모드는 다음 업데이트에서 만나요. 그 전까지는 이 Run 창을 터미널이라고 생각해 주세요.",
          "info"
        );
        return;
      case "shutdown":
      case "exit":
        onShutDown();
        return;
      case "rm -rf /":
      case "del *.*":
      case "deltree c:\\":
        showAlert("runRm", "Access Denied", "좋은 시도였습니다. 하지만 이 컴퓨터는 생각보다 튼튼합니다.", "error");
        return;
    }

    showAlert(
      `runNotFound${Date.now()}`,
      raw.trim(),
      `Cannot find the file '${raw.trim()}' (or one of its components). Make sure the path and filename are correct and that all required libraries are available.`,
      "error"
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const command = value.trim();
    if (!command) return;

    saveHistory(command);
    onClose();
    runCommand(command);
  };

  return (
    <div className="window runDialog" role="dialog" aria-labelledby="runDialogTitle">
      <div className="title-bar">
        <h2 className="title-bar-text" id="runDialogTitle">Run</h2>
        <div className="title-bar-controls">
          <button aria-label="Help" type="button" onClick={() => openProgram("about")}></button>
          <button aria-label="Close" type="button" onClick={onClose}></button>
        </div>
      </div>
      <form className="window-body" onSubmit={handleSubmit}>
        <div className="runInfo">
          <span className="runIcon" aria-hidden="true"></span>
          <p>
            Type the name of a program, folder, document, or Internet resource,
            and Windows will open it for you.
          </p>
        </div>
        <div className="runField">
          <label htmlFor="runInput">
            <span>O</span>pen:
          </label>
          <div className="comboBox">
            <input
              id="runInput"
              ref={inputRef}
              type="text"
              role="combobox"
              aria-expanded={listOpen}
              aria-controls="runHistory"
              autoComplete="off"
              spellCheck={false}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={handleInputKeyDown}
              onBlur={() => setListOpen(false)}
            />
            <button
              type="button"
              className="comboArrow"
              aria-label="Show history"
              tabIndex={-1}
              onMouseDown={(e) => e.preventDefault()}
              onClick={toggleList}
            ></button>
            {listOpen && (
              <ul className="comboList" id="runHistory" role="listbox">
                {history.map((item, index) => (
                  <li
                    key={item}
                    role="option"
                    aria-selected={index === highlighted}
                    className={index === highlighted ? "highlighted" : ""}
                    onMouseEnter={() => setHighlighted(index)}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => pickHistory(item)}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="dialogButtons">
          <button type="submit">OK</button>
          <button type="button" onClick={onClose}>Cancel</button>
          <button type="button" disabled>Browse...</button>
        </div>
      </form>
    </div>
  );
}

export default RunDialog;
