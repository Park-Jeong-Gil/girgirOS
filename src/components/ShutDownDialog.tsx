import { FormEvent, useEffect, useState } from "react";
import { useSetRecoilState } from "recoil";
import { shutDownMode, systemState } from "../store/useSystemStatus";
import useDesktopActions from "../hooks/useDesktopActions";

interface ShutDownDialogProps {
  onClose: () => void;
}

type Choice = "shutdown" | "restart";

function ShutDownDialog({ onClose }: ShutDownDialogProps) {
  const setSystemStatus = useSetRecoilState(systemState);
  const setShutDownMode = useSetRecoilState(shutDownMode);
  const { openProgram } = useDesktopActions();
  const [choice, setChoice] = useState<Choice>("shutdown");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setShutDownMode(choice);
    setSystemStatus("shutDown");
  };

  const handleHelp = () => {
    onClose();
    openProgram("about");
  };

  return (
    <div className="shutDownOverlay">
      <div className="window shutDownDialog" role="dialog" aria-labelledby="shutDownTitle">
        <div className="title-bar">
          <h2 className="title-bar-text" id="shutDownTitle">Shut Down Windows</h2>
          <div className="title-bar-controls">
            <button aria-label="Close" type="button" onClick={onClose}></button>
          </div>
        </div>
        <form className="window-body" onSubmit={handleSubmit}>
          <div className="shutDownBody">
            <span className="shutDownIcon" aria-hidden="true"></span>
            <fieldset>
              <legend>What do you want the computer to do?</legend>
              <div className="field-row">
                <input
                  id="shutDownChoice"
                  type="radio"
                  name="shutDownChoice"
                  checked={choice === "shutdown"}
                  onChange={() => setChoice("shutdown")}
                  autoFocus
                />
                <label htmlFor="shutDownChoice">
                  <span>S</span>hut down
                </label>
              </div>
              <div className="field-row">
                <input
                  id="restartChoice"
                  type="radio"
                  name="shutDownChoice"
                  checked={choice === "restart"}
                  onChange={() => setChoice("restart")}
                />
                <label htmlFor="restartChoice">
                  <span>R</span>estart
                </label>
              </div>
            </fieldset>
          </div>
          <div className="shutDownButtons">
            <button type="submit">OK</button>
            <button type="button" onClick={onClose}>Cancel</button>
            <button type="button" onClick={handleHelp}><span>H</span>elp</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ShutDownDialog;
