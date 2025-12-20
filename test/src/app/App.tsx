import { Header } from "./components/Header";

export default function App() {
  return (
    <div className="size-full flex flex-col gap-8 items-center justify-center bg-slate-900 p-8">
      <Header>
        <h1>Betriebs-System-Entwicklung</h1>
        <p>Für Einsteiger...</p>
      </Header>
    </div>
  );
}