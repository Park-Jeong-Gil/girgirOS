import { useEffect, useRef, useState } from "react";
import { useRecoilState, useSetRecoilState } from "recoil";
import {
  SCREEN_SAVER_KEY,
  screenSaverActiveState,
  ScreenSaverSetting,
  screenSaverSettingState,
  WALLPAPER_KEY,
  wallpaperState,
  WallpaperSetting,
} from "../../store/useSystemStatus";
import { programStatus } from "../../store/useProgramStatus";
import {
  findWallpaper,
  getWallpaperBackground,
  wallpapers,
  WallpaperDisplay,
} from "../../constants/wallpapers";
import monitor from "../../assets/images/common/monitor.png";
import Starfield from "../Starfield";

type Tab = "background" | "screensaver" | "settings";

const WAIT_OPTIONS = [1, 2, 5, 10];

const DISPLAY_OPTIONS: { value: WallpaperDisplay; label: string }[] = [
  { value: "center", label: "Center" },
  { value: "tile", label: "Tile" },
  { value: "stretch", label: "Stretch" },
];

function DisplayProperties() {
  const [applied, setApplied] = useRecoilState(wallpaperState);
  const setProgramArr = useSetRecoilState(programStatus);
  const [draft, setDraft] = useState<WallpaperSetting>(applied);
  const [appliedSaver, setAppliedSaver] = useRecoilState(screenSaverSettingState);
  const [saverDraft, setSaverDraft] = useState<ScreenSaverSetting>(appliedSaver);
  const setScreenSaverActive = useSetRecoilState(screenSaverActiveState);
  const [tab, setTab] = useState<Tab>("background");
  const [previewScale, setPreviewScale] = useState(0.15);
  const screenRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const isDirty =
    draft.id !== applied.id ||
    draft.display !== applied.display ||
    saverDraft.type !== appliedSaver.type ||
    saverDraft.wait !== appliedSaver.wait;
  const showSaverPreview = tab === "screensaver" && saverDraft.type !== "none";
  const hasImage = Boolean(findWallpaper(draft.id).IMAGE);
  const preview = tab === "settings" ? applied : draft;

  // 사진 배경은 실제 화면 크기로 그린 뒤 모니터 화면을 꽉 채우도록 축소한다.
  // 모니터 이미지가 늦게 로드되면 크기가 바뀌므로 ResizeObserver 로 다시 잰다.
  useEffect(() => {
    const screen = screenRef.current;
    if (!screen) return;

    const updateScale = () => {
      if (!screen.clientWidth) return;
      setPreviewScale(
        Math.max(screen.clientWidth / window.innerWidth, screen.clientHeight / window.innerHeight)
      );
    };
    const observer = new ResizeObserver(updateScale);
    observer.observe(screen);
    window.addEventListener("resize", updateScale);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateScale);
    };
  }, []);

  useEffect(() => {
    listRef.current?.querySelector(".selected")?.scrollIntoView({ block: "nearest" });
  }, [draft.id]);

  const close = () => {
    setProgramArr((prev) => prev.filter((prog) => prog.program !== "display"));
  };

  const applySetting = (setting: WallpaperSetting) => {
    setApplied(setting);
    localStorage.setItem(WALLPAPER_KEY, JSON.stringify(setting));
  };

  const apply = () => {
    applySetting(draft);
    setAppliedSaver(saverDraft);
    localStorage.setItem(SCREEN_SAVER_KEY, JSON.stringify(saverDraft));
  };

  // 98 의 Preview 처럼 지금 고른 화면 보호기를 바로 실행한다. (마우스를 움직이면 해제)
  const previewSaver = () => {
    setAppliedSaver(saverDraft);
    setScreenSaverActive(true);
  };

  const handleListKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const index = wallpapers.findIndex((item) => item.ID === draft.id);
    const next = Math.min(Math.max(index + (e.key === "ArrowDown" ? 1 : -1), 0), wallpapers.length - 1);
    setDraft((prev) => ({ ...prev, id: wallpapers[next].ID }));
  };

  return (
    <div className="displayProperties">
      <menu role="tablist">
        <li role="tab" aria-selected={tab === "background"} onClick={() => setTab("background")}>
          <button>Background</button>
        </li>
        <li role="tab" aria-selected={tab === "screensaver"} onClick={() => setTab("screensaver")}>
          <button>Screen Saver</button>
        </li>
        <li role="tab" aria-selected={tab === "settings"} onClick={() => setTab("settings")}>
          <button>Settings</button>
        </li>
      </menu>

      <div className="displayPanel" role="tabpanel">
        <div className="monitorPreview">
          <img src={monitor} alt="" />
          <div className="monitorScreen" ref={screenRef}>
            <div
              className="monitorScreenInner"
              style={
                // 패턴은 98 처럼 원래 픽셀 크기 그대로 보여준다.
                findWallpaper(preview.id).IMAGE
                  ? {
                      width: window.innerWidth,
                      height: window.innerHeight,
                      transform: `scale(${previewScale})`,
                      background: getWallpaperBackground(preview.id, preview.display),
                    }
                  : {
                      width: "100%",
                      height: "100%",
                      background: getWallpaperBackground(preview.id, preview.display),
                    }
              }
            ></div>
            {showSaverPreview && <Starfield count={60} />}
          </div>
        </div>

        {tab === "screensaver" && (
          <div className="saverSection">
            <fieldset>
              <legend>
                <span>S</span>creen Saver
              </legend>
              <div className="saverRow">
                <select
                  aria-label="Screen Saver"
                  value={saverDraft.type}
                  onChange={(e) =>
                    setSaverDraft((prev) => ({ ...prev, type: e.target.value as ScreenSaverSetting["type"] }))
                  }
                >
                  <option value="none">(None)</option>
                  <option value="starfield">Starfield</option>
                </select>
                <button type="button" disabled={saverDraft.type === "none"} onClick={previewSaver}>
                  <span>
                    Pre<u>v</u>iew
                  </span>
                </button>
              </div>
              <div className="saverRow">
                <label htmlFor="saverWait" className={saverDraft.type === "none" ? "disabled" : ""}>
                  <span>W</span>ait:
                </label>
                <select
                  id="saverWait"
                  value={saverDraft.wait}
                  disabled={saverDraft.type === "none"}
                  onChange={(e) => setSaverDraft((prev) => ({ ...prev, wait: Number(e.target.value) }))}
                >
                  {WAIT_OPTIONS.map((minutes) => (
                    <option key={minutes} value={minutes}>
                      {minutes}
                    </option>
                  ))}
                </select>
                <span className={saverDraft.type === "none" ? "disabled" : ""}>minutes</span>
              </div>
            </fieldset>
          </div>
        )}

        {tab === "background" ? (
          <div className="wallpaperSection">
            <p className="sectionLabel">
              <span>W</span>allpaper
            </p>
            <p>Select an HTML Document or a picture:</p>
            <div className="wallpaperRow">
              <ul
                className="wallpaperList"
                role="listbox"
                tabIndex={0}
                ref={listRef}
                aria-label="Wallpaper"
                onKeyDown={handleListKeyDown}
              >
                {wallpapers.map((wallpaper) => (
                  <li
                    key={wallpaper.ID}
                    role="option"
                    aria-selected={draft.id === wallpaper.ID}
                    className={draft.id === wallpaper.ID ? "selected" : ""}
                    onClick={() => setDraft((prev) => ({ ...prev, id: wallpaper.ID }))}
                    onDoubleClick={() => applySetting({ ...draft, id: wallpaper.ID })}
                  >
                    <span
                      className={`wallpaperIcon ${wallpaper.ID === "none" ? "none" : wallpaper.IMAGE ? "image" : "pattern"}`}
                      aria-hidden="true"
                    ></span>
                    {wallpaper.NAME}
                  </li>
                ))}
              </ul>
              <div className="wallpaperSide">
                <button type="button" disabled>
                  <span>B</span>rowse...
                </button>
                <label htmlFor="wallpaperDisplay" className={hasImage ? "" : "disabled"}>
                  <span>D</span>isplay:
                </label>
                <select
                  id="wallpaperDisplay"
                  value={draft.display}
                  disabled={!hasImage}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, display: e.target.value as WallpaperDisplay }))
                  }
                >
                  {DISPLAY_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        ) : tab === "settings" ? (
          <div className="settingsSection">
            <p className="sectionLabel">Display:</p>
            <p>Plug and Play Monitor on GirgirOS Display Adapter</p>
            <div className="settingsRow">
              <fieldset>
                <legend>Colors</legend>
                <p>
                  {window.screen.colorDepth >= 24
                    ? `True Color (${window.screen.colorDepth} bit)`
                    : `High Color (${window.screen.colorDepth} bit)`}
                </p>
              </fieldset>
              <fieldset>
                <legend>Screen area</legend>
                <p>
                  {window.screen.width} by {window.screen.height} pixels
                </p>
              </fieldset>
            </div>
            <p className="settingsNote">
              Browser window: {window.innerWidth} by {window.innerHeight} pixels
              {window.devicePixelRatio > 1 && ` (x${window.devicePixelRatio} DPI)`}
            </p>
          </div>
        ) : null}
      </div>

      <div className="dialogButtons">
        <button
          type="button"
          className="defaultButton"
          onClick={() => {
            apply();
            close();
          }}
        >
          OK
        </button>
        <button type="button" onClick={close}>
          Cancel
        </button>
        <button type="button" onClick={apply} disabled={!isDirty}>
          <span>A</span>pply
        </button>
      </div>
    </div>
  );
}

export default DisplayProperties;
