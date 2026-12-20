import { FormEvent, useMemo, useRef, useState } from "react";
import type { Project } from "../../constants/projectData";
import { getProjectDateText, getProjectYear, sortedProjects } from "../../utils/projectHelper";

// 실제로 열 수 있는 사이트만 검색 대상으로 삼는다 (IE 즐겨찾기와 같은 기준)
const searchable = sortedProjects.filter((project) => !project.SRC.endsWith("#"));

const toPlainText = (html: string) =>
  html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").toLowerCase();

const plainDescriptions = new Map(
  searchable.map((project) => [project.ID, toPlainText(project.DESCRIPTION)])
);

function FindFiles() {
  const [named, setNamed] = useState("");
  const [containing, setContaining] = useState("");
  const [results, setResults] = useState<Project[] | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const namedRef = useRef<HTMLInputElement>(null);

  const search = (e?: FormEvent) => {
    e?.preventDefault();
    const name = named.trim().toLowerCase();
    const text = containing.trim().toLowerCase();

    setSelected(null);
    setResults(
      searchable.filter(
        (project) =>
          (!name || project.TITLE.toLowerCase().includes(name)) &&
          (!text || plainDescriptions.get(project.ID)?.includes(text))
      )
    );
  };

  const reset = () => {
    setNamed("");
    setContaining("");
    setResults(null);
    setSelected(null);
    namedRef.current?.focus();
  };

  const statusText = useMemo(() => {
    if (results === null) return "";
    return `${results.length} file(s) found`;
  }, [results]);

  return (
    <div className="findFiles">
      <form className="findForm" onSubmit={search}>
        <div className="findFields">
          <label htmlFor="findNamed">
            <span>N</span>amed:
          </label>
          <input
            id="findNamed"
            ref={namedRef}
            type="text"
            autoComplete="off"
            value={named}
            onChange={(e) => setNamed(e.target.value)}
          />
          <label htmlFor="findContaining">
            <span>C</span>ontaining text:
          </label>
          <input
            id="findContaining"
            type="text"
            autoComplete="off"
            value={containing}
            onChange={(e) => setContaining(e.target.value)}
          />
          <span className="lookInLabel">
            <span>L</span>ook in:
          </span>
          <span className="lookIn">
            <span className="lookInIcon" aria-hidden="true"></span>
            My Projects
          </span>
        </div>
        <div className="findButtons">
          {/* 버튼은 flex 라서 글자를 한 덩어리로 감싸야 밑줄 글자 뒤 공백이 사라지지 않는다. */}
          <button type="submit" className="defaultButton">
            <span>F<u>i</u>nd Now</span>
          </button>
          <button type="button" disabled>
            <span>Sto<u>p</u></span>
          </button>
          <button type="button" onClick={reset}>
            <span>Ne<u>w</u> Search</span>
          </button>
        </div>
      </form>

      <div className="findResults" role="listbox" aria-label="Search results">
        <div className="findResultsHead" aria-hidden="true">
          <span>Name</span>
          <span>In Folder</span>
          <span>Date</span>
        </div>
        <ul>
          {results?.map((project) => (
            <li
              key={project.ID}
              role="option"
              aria-selected={selected === project.ID}
              className={selected === project.ID ? "selected" : ""}
              title={`${project.SRC} (더블클릭하면 새 탭으로 열립니다)`}
              onClick={() => setSelected(project.ID)}
              onDoubleClick={() => window.open(project.SRC, "_blank")}
            >
              <span className="resultName">
                <span className="resultIcon" aria-hidden="true"></span>
                {project.TITLE}
              </span>
              <span>C:\My Projects\{getProjectYear(project)}</span>
              <span>{getProjectDateText(project)}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="status-bar">
        <p className="status-bar-field">{statusText}</p>
        {selected && <p className="status-bar-field">더블클릭하면 새 탭으로 열립니다</p>}
      </div>
    </div>
  );
}

export default FindFiles;
