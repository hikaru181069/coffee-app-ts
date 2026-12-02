import { Route, Routes } from "react-router";
import { useTranslation } from "react-i18next";
import { LoginPage } from "./pages/LoginPage.tsx";
import { RegisterPage } from "./pages/RegisterPage.tsx";
import { RecordsPage } from "./pages/RecordsPage.tsx";
import { RecordDetailPage } from "./pages/RecordDetailPage.tsx";
import { NewRecordPage } from "./pages/NewRecordPage.tsx";
import { Menu } from "./components/Menu.tsx";
import { EditRecordPage } from "./pages/EditRecordPage.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import { TopPage } from "./pages/TopPage.tsx";
import { NotFoundPage } from "./pages/NotFoundPage.tsx";

function App() {
  const { t } = useTranslation();

  return (
    <>
      <div className="min-h-screen bg-black text-neutral-50">
        <Menu />
        <main className="mx-auto max-w-4xl p-4">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/records" element={<RecordsPage />} />
            <Route path="/records/new" element={<NewRecordPage />} />
            <Route path="/records/:id" element={<RecordDetailPage />} />
            <Route path="/records/:id/edit" element={<EditRecordPage />} />
            <Route path="/profile" element={<p>{t("pages.profile")}</p>} />
            <Route path="/" element={<TopPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

export default App;
