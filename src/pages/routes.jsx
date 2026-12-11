import { lazy } from "react";

const Home = lazy(() => import("./Home"));
const DCA = lazy(() => import("./DCA"));
const MDCalculator = lazy(() => import("./MDCalculator"));
const SnackMerge = lazy(() => import("./SnackMerge"));
const RandomWalk = lazy(() => import("./RandomWalk"));
const AgarNebula = lazy(() => import("./AgarNebula"));
const CardGame = lazy(() => import("./CardGame"));
const FightGame = lazy(() => import("./FightGame"));
const JumpGame = lazy(() => import("./JumpGame"));
const AutoBattle = lazy(() => import("./AutoBattle"));
const ToeicVocab = lazy(() => import("./ToeicVocab"));
const JapaneseStudy = lazy(() => import("./JapaneseStudy"));
const FlappySalaryGame = lazy(() => import("./FlappySalaryGame"));
const SpicyGame = lazy(() => import("./SpicyGame"));
const BombGame = lazy(() => import("./BombGame"));
const CrossyRoad = lazy(() => import("./CrossyRoad"));
const PetBuddy = lazy(() => import("./PetBuddy"));
const AngryBirdLike = lazy(() => import("./AngryBirdLike"));
const OfficeTowerDefense = lazy(() => import("./officeDefense/OfficeTowerDefense"));
const PocketSiege = lazy(() => import("./PocketSiege"));
const KevinLifeRPG = lazy(() => import("./KevinLifeRPG"));
const Stock = lazy(() => import("./Stock"));
const ChromaOps = lazy(() => import("./ChromaOps"));
const RubiksCube = lazy(() => import("./RubiksCube"));

const routes = [
  { path: "/", element: <Home />, title: "Home" },
  { path: "/dca", element: <DCA />, title: "DCA Simulator" },
  { path: "/cards", element: <CardGame />, title: "Deck Builder" },
  { path: "/fight", element: <FightGame />, title: "Fight Game" },
  { path: "/jump", element: <JumpGame />, title: "Jump Game" },
  { path: "/autobattle", element: <AutoBattle />, title: "Auto Battle" },
  { path: "/toeic", element: <ToeicVocab />, title: "TOEIC Vocab" },
  { path: "/japanese-study", element: <JapaneseStudy />, title: "日文自習室" },
  { path: "/flappy", element: <FlappySalaryGame />, title: "Flappy Salary" },
  { path: "/spicy", element: <SpicyGame />, title: "Spicy Game" },
  { path: "/md-calc", element: <MDCalculator />, title: "MD Calculator" },
  { path: "/snack-merge", element: <SnackMerge />, title: "Taiwan Snack Merge" },
  { path: "/maze", element: <RandomWalk />, title: "Maze Escape" },
  { path: "/mandelbrot", element: <AgarNebula />, title: "Neon Agar" },
  { path: "/bomb", element: <BombGame />, title: "Bomberman" },
  { path: "/crossy", element: <CrossyRoad />, title: "Crossy Shiba" },
  { path: "/angry", element: <AngryBirdLike />, title: "Angry-like" },
  { path: "/pet", element: <PetBuddy />, title: "Pet Buddy" },
  { path: "/office-td", element: <OfficeTowerDefense />, title: "Office Tower Defense" },
  { path: "/pocket-siege", element: <PocketSiege />, title: "Pocket Siege" },
  { path: "/kevin-life", element: <KevinLifeRPG />, title: "Kevin Life RPG" },
  { path: "/stock", element: <Stock />, title: "Taiwan Stocks" },
  { path: "/chroma-ops", element: <ChromaOps />, title: "CHROMA OPS" },
  { path: "/rubiks-cube", element: <RubiksCube />, title: "魔術方塊" },
];

export default routes;
