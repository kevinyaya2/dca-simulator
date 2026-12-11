import { useNavigate } from "react-router-dom";
import "./RubiksCube.css";

export default function RubiksCube() {
  const navigate = useNavigate();

  return (
    <main className="oneui rubiksCubePage" aria-label="魔術方塊">
      <div className="shell rubiksCubeShell">
        <header>
          <button className="backBtn rubiksCubeBack" type="button" onClick={() => navigate("/")}>
            ← 返回首頁
          </button>
        </header>
        <div className="card rubiksCubeCard">
          <iframe
            className="rubiksCubeFrame"
            src={`${import.meta.env.BASE_URL}rubiks-cube/index.html`}
            title="魔術方塊遊戲"
          />
        </div>
      </div>
    </main>
  );
}
