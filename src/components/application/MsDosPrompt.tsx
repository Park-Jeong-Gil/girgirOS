import { KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { useSetRecoilState } from "recoil";
import { programStatus } from "../../store/useProgramStatus";
import { careers } from "../../constants/careerData";
import { developmentSkills, toolSkills } from "../../constants/skills";
import { getCareerPeriodText, getTotalCareerText } from "../../utils/careerHelper";
import { getProjectYear, sortedProjects } from "../../utils/projectHelper";

// ---------------------------------------------------------------------------
// 가상 파일 시스템
// ---------------------------------------------------------------------------

interface FileNode {
  type: "file";
  content?: string;
  url?: string;
  longName?: string;
}

interface DirNode {
  type: "dir";
  children: Record<string, FsNode>;
  longName?: string;
}

type FsNode = FileNode | DirNode;

// DungGeunMo 는 한글이 영문 두 칸 폭이라, 열을 맞출 때 한글을 2칸으로 센다.
const displayWidth = (text: string) =>
  [...text].reduce((width, char) => width + (/[\u1100-\u11ff\u3130-\u318f\uac00-\ud7af]/.test(char) ? 2 : 1), 0);

const pad = (text: string, width: number) =>
  text + " ".repeat(Math.max(width - displayWidth(text), 0));

const README = `GirgirOS 91 - MS-DOS Prompt

이 컴퓨터에는 girgir 의 포트폴리오가 들어 있습니다.

  TYPE PROFILE.TXT    프로필 보기
  TYPE SKILLS.TXT     기술 스택 보기
  CD MYPROJ~1         프로젝트 폴더로 이동
  START 파일이름       프로젝트 사이트 열기
  HELP                전체 명령어 보기`;

const buildProfile = () =>
  [
    "NAME       : 박정길 (girgir)",
    "ROLE       : Frontend Developer",
    `CAREER     : ${getTotalCareerText(careers)}`,
    "BACKGROUND : Fine Arts -> Design -> Code",
    "",
    "[EXPERIENCE]",
    ...careers.map((career) => `  ${pad(career.COMPANY, 18)} ${getCareerPeriodText(career)}`),
    "",
    "연락처는 바탕화면의 My Profile > 프로필 에서 확인할 수 있습니다.",
  ].join("\n");

const buildSkills = () =>
  [
    "[DEVELOPMENT]",
    ...developmentSkills.map(([label, value]) => `  ${pad(label, 14)} ${value}`),
    "",
    "[TOOLS]",
    ...toolSkills.map(([label, value]) => `  ${pad(label, 14)} ${value}`),
  ].join("\n");

// 8.3 짧은 이름 (예: mapleisland -> MAPLEI~1.URL)
const toShortName = (id: string, used: Set<string>) => {
  const base = id.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6) || "SITE";
  let index = 1;
  while (used.has(`${base}~${index}.URL`)) index += 1;
  const name = `${base}~${index}.URL`;
  used.add(name);
  return name;
};

const buildFileSystem = (): DirNode => {
  const years: Record<string, FsNode> = {};
  const used = new Set<string>();

  sortedProjects
    .filter((project) => !project.SRC.endsWith("#"))
    .forEach((project) => {
      const year = getProjectYear(project);
      const folder = (years[year] ??= { type: "dir", children: {} }) as DirNode;
      folder.children[toShortName(project.ID, used)] = {
        type: "file",
        url: project.SRC,
        longName: project.TITLE,
        content: `[InternetShortcut]\nURL=${project.SRC}\n\n${project.TITLE}`,
      };
    });

  return {
    type: "dir",
    children: {
      "AUTOEXEC.BAT": {
        type: "file",
        content: "@ECHO OFF\nSET PASSION=MAX\nSET COFFEE=ON\nWIN",
      },
      "MYPROJ~1": { type: "dir", longName: "My Projects", children: years },
      "PROFILE.TXT": { type: "file", content: buildProfile() },
      "README.TXT": { type: "file", content: README },
      "SKILLS.TXT": { type: "file", content: buildSkills() },
    },
  };
};

// ---------------------------------------------------------------------------

const BANNER = [
  "",
  "GirgirOS 91 MS-DOS Prompt",
  "   (C)Copyright Girgirsoft 1981-1998.",
  "",
  "Type HELP for a list of commands, or TYPE README.TXT to get started.",
  "",
];

const HELP = `CD       현재 폴더를 바꿉니다          (예: CD MYPROJ~1, CD .., CD \\)
CLS      화면을 지웁니다
DATE     오늘 날짜를 보여줍니다
DIR      폴더 안의 파일 목록을 보여줍니다
ECHO     입력한 글자를 그대로 보여줍니다
EXIT     MS-DOS 프롬프트를 닫습니다
HELP     이 도움말을 보여줍니다
START    바로가기(.URL)를 새 탭으로 엽니다  (예: START MAPLEI~1.URL)
TIME     현재 시각을 보여줍니다
TYPE     텍스트 파일 내용을 보여줍니다      (예: TYPE PROFILE.TXT)
VER      버전 정보를 보여줍니다`;

const formatDosDate = (date: Date) => {
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${mm}-${dd}-${String(date.getFullYear()).slice(2)}`;
};

function MsDosPrompt() {
  const setProgramArr = useSetRecoilState(programStatus);
  const root = useMemo(buildFileSystem, []);
  const [cwd, setCwd] = useState<string[]>([]);
  const [lines, setLines] = useState<string[]>(BANNER);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);

  const prompt = `C:\\${cwd.join("\\")}>`;

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const screen = screenRef.current;
    if (screen) screen.scrollTop = screen.scrollHeight;
  }, [lines]);

  const getDir = (path: string[]) =>
    path.reduce<FsNode | undefined>(
      (node, name) => (node?.type === "dir" ? node.children[name] : undefined),
      root
    );

  // 대소문자 구분 없이, 짧은 이름과 긴 이름(My Projects) 모두로 찾는다.
  const findChild = (dir: DirNode, name: string) => {
    const target = name.toUpperCase();
    return Object.entries(dir.children).find(
      ([key, node]) => key === target || node.longName?.toUpperCase() === target
    );
  };

  const resolvePath = (raw: string): string[] | null => {
    const absolute = raw.startsWith("\\") || /^c:\\?/i.test(raw);
    const parts = raw.replace(/^c:/i, "").split("\\").filter(Boolean);
    let path = absolute ? [] : [...cwd];

    for (const part of parts) {
      if (part === ".") continue;
      if (part === "..") {
        path = path.slice(0, -1);
        continue;
      }
      const dir = getDir(path);
      if (dir?.type !== "dir") return null;
      const match = findChild(dir, part);
      if (!match) return null;
      path = [...path, match[0]];
    }
    return path;
  };

  const listDir = (path: string[]) => {
    const dir = getDir(path) as DirNode;
    const entries = Object.entries(dir.children);
    const today = formatDosDate(new Date());
    const fileCount = entries.filter(([, node]) => node.type === "file").length;
    const dirCount = entries.length - fileCount + (path.length ? 2 : 0);

    return [
      "",
      " Volume in drive C is GIRGIROS",
      ` Directory of C:\\${path.join("\\")}`,
      "",
      ...(path.length
        ? [`.              <DIR>        ${today}  12:00a .`, `..             <DIR>        ${today}  12:00a ..`]
        : []),
      ...entries.map(([name, node]) => {
        const [base, ext = ""] = name.split(".");
        const kind = node.type === "dir" ? "<DIR>     " : String(node.content?.length ?? 0).padStart(10, " ");
        return `${pad(base, 8)} ${pad(ext, 3)}   ${kind}   ${today}  12:00a ${node.longName ?? name}`;
      }),
      `${String(fileCount).padStart(9, " ")} file(s)`,
      `${String(dirCount).padStart(9, " ")} dir(s)     640 KB free (열정은 무제한)`,
      "",
    ];
  };

  const findFile = (raw: string) => {
    const path = resolvePath(raw);
    const node = path && getDir(path);
    return node?.type === "file" ? node : null;
  };

  const run = (raw: string): string[] | "clear" => {
    const trimmed = raw.trim();
    if (!trimmed) return [];

    // "cd.." 처럼 붙여 쓴 명령도 DOS 처럼 받아준다.
    const match = trimmed.match(/^(cd|chdir)(\.\.|\\)$/i);
    const [command, ...args] = match ? [match[1], match[2]] : trimmed.split(/\s+/);
    const arg = args.join(" ");

    switch (command.toLowerCase()) {
      case "help":
      case "?":
        return [HELP, ""];
      case "cls":
        return "clear";
      case "ver":
        return ["", "GirgirOS 91 [Version 4.10.1998]", ""];
      case "date":
        return [`Current date is ${new Date().toDateString().slice(0, 3)} ${formatDosDate(new Date())}`];
      case "time":
        return [`Current time is ${new Date().toTimeString().slice(0, 8)}.00`];
      case "echo":
        return [arg || "ECHO is on"];
      case "exit":
        setProgramArr((prev) => prev.filter((prog) => prog.program !== "msdos"));
        return [];
      case "dir": {
        const path = arg ? resolvePath(arg) : cwd;
        if (!path || getDir(path)?.type !== "dir") return ["File not found", ""];
        return listDir(path);
      }
      case "cd":
      case "chdir": {
        if (!arg) return [`C:\\${cwd.join("\\")}`];
        const path = resolvePath(arg);
        if (!path || getDir(path)?.type !== "dir") return ["Invalid directory", ""];
        setCwd(path);
        return [];
      }
      case "type": {
        if (!arg) return ["Required parameter missing", ""];
        const file = findFile(arg);
        if (!file) return ["File not found - " + arg.toUpperCase(), ""];
        return [file.content ?? "", ""];
      }
      case "start": {
        const file = arg && findFile(arg);
        if (!file || !file.url) return ["Cannot find the file or it is not a shortcut (.URL)", ""];
        window.open(file.url, "_blank");
        return [`Opening ${file.longName} ...`, ""];
      }
      case "a:":
      case "b:":
        return ["", "Not ready reading drive " + command[0].toUpperCase(), "Abort, Retry, Fail?", ""];
      case "hire":
        return ["", "훌륭한 선택입니다! 연락처는 My Profile > 프로필 에서 확인해 주세요.", ""];
      case "format":
        return ["", "WARNING, ALL DATA ON DRIVE C: WILL BE LOST!", "...농담입니다. 포트폴리오는 소중하니까요.", ""];
    }

    // 바로가기 파일 이름만 입력해도 실행한다.
    const file = findFile(trimmed);
    if (file?.url) {
      window.open(file.url, "_blank");
      return [`Opening ${file.longName} ...`, ""];
    }

    return ["Bad command or file name", ""];
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const result = run(input);
      if (result === "clear") {
        setLines([]);
      } else {
        setLines((prev) => [...prev, `${prompt}${input}`, ...result]);
      }
      if (input.trim()) setHistory((prev) => [...prev, input]);
      setHistoryIndex(-1);
      setInput("");
      return;
    }

    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      if (!history.length) return;
      const next =
        e.key === "ArrowUp"
          ? historyIndex === -1
            ? history.length - 1
            : Math.max(historyIndex - 1, 0)
          : historyIndex === -1
          ? -1
          : historyIndex + 1;
      if (next === -1 || next >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <div className="msDosPrompt" ref={screenRef} onClick={() => inputRef.current?.focus()}>
      <pre className="msDosOutput">{lines.join("\n")}</pre>
      <label className="msDosLine">
        <span className="msDosPromptText">{prompt}</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          spellCheck={false}
          autoComplete="off"
          aria-label="MS-DOS command"
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </label>
    </div>
  );
}

export default MsDosPrompt;
