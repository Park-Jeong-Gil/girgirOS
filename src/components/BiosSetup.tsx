import { useEffect, useState } from "react";
import { careers } from "../constants/careerData";
import { getCareerPeriodText, getTotalCareerText } from "../utils/careerHelper";

interface BiosSetupProps {
  onSaveExit: () => void;
  onExit: () => void;
}

type Row = [label: string, value: string];

interface MenuItem {
  title: string;
  help: string;
  rows?: () => Row[];
  message?: string;
  action?: "save" | "exit";
}

const MENU: MenuItem[] = [
  {
    title: "Standard CMOS Features",
    help: "Name, Role, Career ...",
    rows: () => [
      ["Name", "박정길 (girgir)"],
      ["Role", "Frontend Developer"],
      ["Total Career", getTotalCareerText(careers)],
      ["Background", "Fine Arts → Design → Code"],
      ["Date (mm:dd:yy)", new Date().toLocaleDateString("en-US")],
    ],
  },
  {
    title: "Advanced BIOS Features",
    help: "Work Experience",
    rows: () => careers.map((career) => [career.COMPANY, getCareerPeriodText(career)]),
  },
  {
    title: "Integrated Peripherals",
    help: "Development Skills",
    rows: () => [
      ["Language", "TypeScript / JavaScript"],
      ["Framework", "React / Next.js"],
      ["State", "Recoil / Zustand / React Query"],
      ["Interaction", "GSAP / WebGL / Three.js"],
      ["Style", "SCSS / CSS3"],
      ["Build", "Vite / Gulp / Node.js"],
    ],
  },
  {
    title: "PnP/PCI Configurations",
    help: "Design & Work Tools",
    rows: () => [
      ["Design", "Photoshop / Illustrator / Figma"],
      ["3D", "Blender"],
      ["Collaboration", "Jira / Confluence / Notion / Slack"],
      ["VCS", "Git / Github / Gitlab"],
    ],
  },
  {
    title: "Power Management Setup",
    help: "Developer Power Settings",
    rows: () => [
      ["Coffee Level", "[Optimal]"],
      ["Curiosity", "[Always On]"],
      ["Night Owl Mode", "[Enabled]"],
      ["Bug Tolerance", "[Zero]"],
      ["Suspend Mode", "[Disabled]"],
    ],
  },
  {
    title: "Frequency/Voltage Control",
    help: "Clock Speed Settings",
    rows: () => [
      ["Passion Frequency", "[Overclocked]"],
      ["Learning Rate", "[Auto]"],
      ["Spread Spectrum", "[Frontend + Design]"],
    ],
  },
  {
    title: "Load Fail-Safe Defaults",
    help: "Load Fail-Safe Defaults",
    message: "기본값으로 되돌리기엔 이미 너무 많이 성장했습니다.",
  },
  {
    title: "Load Optimized Defaults",
    help: "Load Optimized Defaults",
    message: "이미 최적화되어 있습니다. 매일 조금씩 더.",
  },
  {
    title: "Set Supervisor Password",
    help: "Change/Set/Disable Password",
    message: "Password: ******** (힌트: 함께 일하고 싶은 사람)",
  },
  {
    title: "Save & Exit Setup",
    help: "Save Data to CMOS & Exit SETUP",
    action: "save",
  },
  {
    title: "Exit Without Saving",
    help: "Abandon all Data & Exit SETUP",
    action: "exit",
  },
];

const HALF = Math.ceil(MENU.length / 2);

const SETUP_KEYS = new Set([
  "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Enter", "Escape", "F10", "y", "Y", "n", "N",
]);

function BiosSetup({ onSaveExit, onExit }: BiosSetupProps) {
  const [selected, setSelected] = useState(0);
  const [detail, setDetail] = useState<MenuItem | null>(null);
  const [popup, setPopup] = useState<MenuItem | null>(null);

  const open = (item: MenuItem) => {
    if (item.rows) setDetail(item);
    else setPopup(item);
  };

  const confirmPopup = (yes: boolean) => {
    if (popup?.action === "save" && yes) onSaveExit();
    else if (popup?.action === "exit" && yes) onExit();
    setPopup(null);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!SETUP_KEYS.has(e.key) && !popup) return;
      if (SETUP_KEYS.has(e.key)) e.preventDefault();

      if (popup) {
        if (!popup.action) setPopup(null);
        else if (e.key === "Enter" || e.key.toLowerCase() === "y") confirmPopup(true);
        else if (e.key === "Escape" || e.key.toLowerCase() === "n") confirmPopup(false);
        return;
      }

      if (detail) {
        if (e.key === "Escape" || e.key === "Enter") setDetail(null);
        return;
      }

      switch (e.key) {
        case "ArrowUp":
          setSelected((prev) => (prev - 1 + MENU.length) % MENU.length);
          break;
        case "ArrowDown":
          setSelected((prev) => (prev + 1) % MENU.length);
          break;
        case "ArrowLeft":
        case "ArrowRight":
          setSelected((prev) => Math.min((prev + HALF) % (HALF * 2), MENU.length - 1));
          break;
        case "Enter":
          open(MENU[selected]);
          break;
        case "Escape":
          setPopup(MENU[MENU.length - 1]);
          break;
        case "F10":
          setPopup(MENU[MENU.length - 2]);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  const renderItem = (item: MenuItem, index: number) => (
    <li key={item.title}>
      <span className="arrow" aria-hidden="true">{item.rows ? "►" : ""}</span>
      <button
        className={index === selected ? "selected" : ""}
        onMouseEnter={() => setSelected(index)}
        onClick={() => open(item)}
      >
        {item.title}
      </button>
    </li>
  );

  return (
    <section className="biosSetup" aria-label="CMOS Setup Utility">
      <header className="setupHeader">
        CMOS Setup Utility
        <span className="copyright"> - Copyright (C) 2024 GIRGIR Software</span>
      </header>

      {detail ? (
        <div className="setupDetail">
          <h2>{detail.title}</h2>
          <dl>
            {detail.rows?.().map(([label, value]) => (
              <div className="detailRow" key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <button className="detailBack" onClick={() => setDetail(null)}>
            Esc : Exit
          </button>
        </div>
      ) : (
        <div className="setupMenu">
          <ul>{MENU.slice(0, HALF).map((item, i) => renderItem(item, i))}</ul>
          <ul>{MENU.slice(HALF).map((item, i) => renderItem(item, i + HALF))}</ul>
        </div>
      )}

      <footer className="setupFooter">
        <p className="keyHint">
          Esc : Quit &nbsp;&nbsp; ↑ ↓ → ← : Select Item &nbsp;&nbsp; F10 : Save &amp; Exit Setup
        </p>
        <p className="touchHint">
          {detail ? (
            <button onClick={() => setDetail(null)}>◄ Tap : Back</button>
          ) : (
            "Tap : Select Item"
          )}
        </p>
        <p className="setupHelp">{detail ? detail.help : MENU[selected].help}</p>
      </footer>

      {popup && (
        <div className="setupPopup" role="alertdialog">
          {popup.action ? (
            <>
              <p>
                {popup.action === "save" ? "SAVE to CMOS and EXIT" : "Quit Without Saving"} (Y/N)? Y
              </p>
              <div className="popupButtons">
                <button onClick={() => confirmPopup(true)}>[Y]</button>
                <button onClick={() => confirmPopup(false)}>[N]</button>
              </div>
            </>
          ) : (
            <>
              <p>{popup.message}</p>
              <div className="popupButtons">
                <button onClick={() => setPopup(null)}>[OK]</button>
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}

export default BiosSetup;
