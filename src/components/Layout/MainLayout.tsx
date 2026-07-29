import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div>
      <header>Teste</header>
      <main>
        <Outlet />
      </main>
      <footer>Teste</footer>
    </div>
  );
}
