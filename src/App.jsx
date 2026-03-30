import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { DishAppProvider } from "./context/DishAppContext";
import AppLayout from "./components/AppLayout";
import ActivityPage from "./pages/ActivityPage";
import CreatePage from "./pages/CreatePage";
import ExplorePage from "./pages/ExplorePage";
import FeedPage from "./pages/FeedPage";
import ProfilePage from "./pages/ProfilePage";
import RecipeDetailPage from "./pages/RecipeDetailPage";

function App() {
  return (
    <DishAppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<FeedPage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/create" element={<CreatePage />} />
            <Route path="/activity" element={<ActivityPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/recipes/:recipeId" element={<RecipeDetailPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DishAppProvider>
  );
}

export default App;
