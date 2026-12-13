import { useState, useEffect, useRef } from "react";
import TopMenu from "../toolBar/TopMenu";
import { posters, logos, artworks } from "../../constants/design";
import defualtImage from "../../assets/images/design/defualt.png";

interface DesignProps {}

function Design({}: DesignProps) {
  const [activeTab, setActiveTab] = useState("Poster");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeButton, setActiveButton] = useState<string | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const [activeTool, setActiveTool] = useState("pencil"); // 연필 도구 기본 활성화
  const [foregroundColor, setForegroundColor] = useState("rgb(0,0,0)");
  const [backgroundColor, setBackgroundColor] = useState("rgb(255,255,255)");
  const [eraserSize, setEraserSize] = useState(7); // 지우개 크기 (기본: 보통 크기)

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    setActiveButton(null);
    // setSelectedImage(null);
  };

  const handleImageClick = (imageSrc: string, buttonId: string) => {
    setSelectedImage(imageSrc);
    setActiveButton(buttonId); // 클릭된 버튼의 ID를 activeButton 상태에 저장
    // Canvas 초기화
    if (canvasRef.current) {
      const context = canvasRef.current.getContext("2d");
      if (context) {
        context.clearRect(
          0,
          0,
          canvasRef.current.width,
          canvasRef.current.height
        );
      }
    }
  };

  const renderImageList = (images: { src: string; id: string }[]) =>
    images.map((image) => (
      <li key={image.id}>
        <button
          className={activeButton === image.id ? "active" : ""}
          onClick={() => handleImageClick(image.src, image.id)}
        >
          <img src={image.src} alt={image.id} />
        </button>
      </li>
    ));

  // Canvas 초기화 함수 수정
  const initializeCanvas = (imgElement: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = imgElement.width;
    canvas.height = imgElement.height;

    const context = canvas.getContext("2d");
    if (!context) return;

    context.drawImage(imgElement, 0, 0);
    context.strokeStyle = foregroundColor; // 초기 색상을 foregroundColor로 설정
    context.lineWidth = 1;
    context.lineCap = "round";
    context.globalCompositeOperation = "source-over"; // 기본 합성 모드
    contextRef.current = context;
  };

  // 이미지 로드 시 Canvas 초기화
  useEffect(() => {
    if (imageRef.current && imageRef.current.complete) {
      initializeCanvas(imageRef.current);
    }
  }, [selectedImage]);

  // 마우스 이벤트 핸들러
  const startDrawing = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas || !contextRef.current) return;

    const rect = canvas.getBoundingClientRect();

    // 도구별 설정
    if (activeTool === "eraser") {
      contextRef.current.globalCompositeOperation = "destination-out";
      contextRef.current.lineWidth = eraserSize; // 선택한 지우개 크기 사용
      contextRef.current.strokeStyle = "rgba(0,0,0,1)"; // 투명도 값
    } else if (activeTool === "pencil") {
      contextRef.current.globalCompositeOperation = "source-over";
      contextRef.current.strokeStyle = foregroundColor;
      contextRef.current.lineWidth = 1;
    }

    contextRef.current.beginPath();
    contextRef.current.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent) => {
    if (!isDrawing || !contextRef.current || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    contextRef.current.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    contextRef.current.stroke();
  };

  // 마우스 움직임 추적
  const handleMouseMove = (e: React.MouseEvent) => {
    draw(e);
  };

  const stopDrawing = () => {
    if (!contextRef.current) return;
    contextRef.current.closePath();
    setIsDrawing(false);
  };

  const handleToolClick = (tool: string) => {
    setActiveTool(tool);
  };

  // switchColors 함수 수정
  const switchColors = () => {
    const temp = foregroundColor;
    setForegroundColor(backgroundColor);
    setBackgroundColor(temp);

    if (contextRef.current) {
      contextRef.current.strokeStyle = backgroundColor; // 스위치 후 새로운 전경색으로 업데이트
    }
  };

  // handleColorClick 함수 수정
  const handleColorClick = (color: string) => {
    setForegroundColor(color);
    // 연필 도구일 때만 즉시 색상 변경
    if (contextRef.current && activeTool === "pencil") {
      contextRef.current.strokeStyle = color;
    }
  };

  return (
    <>
      <TopMenu programId="design" variant="paint" />
      <div className="designContainer">
        <div className="editorWrap">
          <div className="side">
            <ul className="tools">
              <li>
                <button className="toolBtn" title="자유형 선택"></button>
              </li>
              <li>
                <button className="toolBtn" title="선택"></button>
              </li>
              <li>
                <button
                  className={`toolBtn ${
                    activeTool === "eraser" ? "active" : ""
                  }`}
                  title="지우개/색 지우개"
                  onClick={() => handleToolClick("eraser")}
                ></button>
              </li>
              <li>
                <button className="toolBtn" title="색 칠하기"></button>
              </li>
              <li>
                <button className="toolBtn" title="색 골라내기"></button>
              </li>
              <li>
                <button className="toolBtn" title="돋보기"></button>
              </li>
              <li>
                <button
                  className={`toolBtn ${
                    activeTool === "pencil" ? "active" : ""
                  }`}
                  title="연필"
                  onClick={() => handleToolClick("pencil")}
                ></button>
              </li>
              <li>
                <button className="toolBtn" title="붓"></button>
              </li>
              <li>
                <button className="toolBtn" title="에어브러쉬"></button>
              </li>
              <li>
                <button className="toolBtn" title="텍스트"></button>
              </li>
              <li>
                <button className="toolBtn" title="선"></button>
              </li>
              <li>
                <button className="toolBtn" title="곡선"></button>
              </li>
              <li>
                <button className="toolBtn" title="직사각형"></button>
              </li>
              <li>
                <button className="toolBtn" title="다각형"></button>
              </li>
              <li>
                <button className="toolBtn" title="타원"></button>
              </li>
              <li>
                <button className="toolBtn" title="둥근 직사각형"></button>
              </li>
            </ul>
            <div className="optionBox">
              {activeTool === "eraser" && (
                <div className="eraserSizes">
                  <button
                    className={eraserSize === 4 ? "active" : ""}
                    onClick={() => setEraserSize(4)}
                    title="작은 크기"
                  >
                    <span className="size-small"></span>
                  </button>
                  <button
                    className={eraserSize === 7 ? "active" : ""}
                    onClick={() => setEraserSize(7)}
                    title="보통 크기"
                  >
                    <span className="size-medium"></span>
                  </button>
                  <button
                    className={eraserSize === 10 ? "active" : ""}
                    onClick={() => setEraserSize(10)}
                    title="중간 크기"
                  >
                    <span className="size-large"></span>
                  </button>
                  <button
                    className={eraserSize === 14 ? "active" : ""}
                    onClick={() => setEraserSize(14)}
                    title="큰 크기"
                  >
                    <span className="size-xlarge"></span>
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="drawField">
            <img
              ref={imageRef}
              src={selectedImage || defualtImage}
              alt="Selected"
              onLoad={(e) => initializeCanvas(e.target as HTMLImageElement)}
              style={{ display: "none" }}
            />
            <canvas
              ref={canvasRef}
              className={`drawCanvas ${
                activeTool === "pencil" ? "pencil" : ""
              } ${activeTool === "eraser" ? `eraser eraser-size-${eraserSize}` : ""}`}
              onMouseDown={startDrawing}
              onMouseMove={handleMouseMove}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
            />
          </div>
        </div>
        <div className="selectWrap">
          <div className="tab">
            <button
              className={activeTab === "Poster" ? "active" : ""}
              onClick={() => handleTabClick("Poster")}
            >
              Poster
            </button>
            <button
              className={activeTab === "Logo" ? "active" : ""}
              onClick={() => handleTabClick("Logo")}
            >
              Logo
            </button>
            <button
              className={activeTab === "Artwork" ? "active" : ""}
              onClick={() => handleTabClick("Artwork")}
            >
              Artwork
            </button>
          </div>
          <div className="list">
            {/* Poster */}
            <ul
              data-list="Poster"
              style={{ display: activeTab === "Poster" ? "flex" : "none" }}
            >
              {renderImageList(posters)}
            </ul>
            {/* Logo */}
            <ul
              data-list="Logo"
              style={{ display: activeTab === "Logo" ? "flex" : "none" }}
            >
              {renderImageList(logos)}
            </ul>
            {/* Artwork */}
            <ul
              data-list="Artwork"
              style={{ display: activeTab === "Artwork" ? "flex" : "none" }}
            >
              {renderImageList(artworks)}
            </ul>
          </div>
        </div>
        <div className="footerWrap">
          <div className="pallete">
            <p className="selectColor" onClick={switchColors}>
              <span
                className="colorBox bottom-right"
                style={{ backgroundColor: backgroundColor }}
                data-color={backgroundColor}
              ></span>
              <span
                className="colorBox top-left"
                style={{ backgroundColor: foregroundColor }}
                data-color={foregroundColor}
              ></span>
            </p>
            <ul className="colorList">
              {[
                "rgb(0,0,0)",
                "rgb(128,128,128)",
                "rgb(128,0,0)",
                "rgb(128,128,0)",
                "rgb(0,128,0)",
                "rgb(0,128,128)",
                "rgb(0,0,128)",
                "rgb(128,0,128)",
                "rgb(128,128,64)",
                "rgb(0,64,64)",
                "rgb(0,128,255)",
                "rgb(0,64,128)",
                "rgb(64,0,255)",
                "rgb(128,64,0)",
                "rgb(255,255,255)",
                "rgb(192,192,192)",
                "rgb(255,0,0)",
                "rgb(255,255,0)",
                "rgb(0,255,0)",
                "rgb(0,255,255)",
                "rgb(0,0,255)",
                "rgb(255,0,255)",
                "rgb(255,255,128)",
                "rgb(0,255,128)",
                "rgb(128,255,255)",
                "rgb(128,128,255)",
                "rgb(255,0,128)",
                "rgb(255,128,64)",
              ].map((color, index) => (
                <li key={index}>
                  <span
                    className="colorBox"
                    data-color={color}
                    onClick={() => handleColorClick(color)}
                    style={{ backgroundColor: color }}
                  ></span>
                </li>
              ))}
            </ul>
          </div>
          <div className="status-bar">
            <p className="statusBox statusLeft">
              각 탭에서 이미지를 선택 해주세요.{" "}
            </p>
            <p className="statusBox statusMiddle"></p>
            <p className="statusBox statusRight"></p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Design;
