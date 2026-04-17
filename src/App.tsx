import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { useAppData } from "./hooks/useAppData";
import { BooksPage } from "./pages/BooksPage";
import { DashboardPage } from "./pages/DashboardPage";
import { RecordsPage } from "./pages/RecordsPage";
import { StatsPage } from "./pages/StatsPage";
import { TimerPage } from "./pages/TimerPage";

const App = () => {
  const app = useAppData();

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<DashboardPage books={app.books} sessions={app.sessions} />} />
        <Route
          path="/timer"
          element={
            <TimerPage
              books={app.books}
              activeTimer={app.activeTimer}
              onStart={app.startTimer}
              onPause={app.pauseTimer}
              onResume={app.resumeTimer}
              onEnd={app.endTimer}
            />
          }
        />
        <Route
          path="/records"
          element={<RecordsPage books={app.books} sessions={app.sessions} onAddManual={app.addSession} onDelete={app.deleteSession} />}
        />
        <Route
          path="/books"
          element={<BooksPage books={app.books} sessions={app.sessions} onAdd={app.addBook} onUpdate={app.updateBook} onDelete={app.removeBook} />}
        />
        <Route path="/stats" element={<StatsPage books={app.books} sessions={app.sessions} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};

export default App;
