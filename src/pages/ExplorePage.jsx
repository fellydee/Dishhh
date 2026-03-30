import { useNavigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import StatusBar from "../components/StatusBar";
import { SearchIcon } from "../components/icons";
import { useDishApp } from "../context/DishAppContext";
import { categoryOptions } from "../data/mockData";

function ExplorePage() {
  const navigate = useNavigate();
  const { category, exploreCollections, setCategory, showToast, trending } =
    useDishApp();

  return (
    <>
      <StatusBar />
      <div className="screen-pad-top">
        <div className="section-title">Explore</div>
      </div>
      <div className="content">
        <div className="search-wrap">
          <div className="search-box">
            <SearchIcon />
            <input placeholder="Search recipes, chefs, cuisines..." />
          </div>
        </div>
        <div className="cats-row">
          {categoryOptions.map((item) => (
            <button
              key={item}
              className={`cat-chip ${category === item ? "on" : ""}`}
              type="button"
              onClick={() => {
                setCategory(item);
                showToast(`Filtered by ${item.replace(/[^a-zA-Z ]/g, "").trim()}`);
              }}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="explore-grid">
          {exploreCollections.map((item) => (
            <button
              key={item.title}
              className={`egrid-card ${item.tall ? "tall" : ""}`}
              type="button"
              onClick={() => {
                if (item.recipeId) {
                  navigate(`/recipes/${item.recipeId}`);
                } else {
                  showToast(item.toast);
                }
              }}
            >
              <div className={`egrid-img ${item.bgClass}`}>{item.emoji}</div>
              <div className="egrid-info">
                <div className="egrid-title">{item.title}</div>
                <div className="egrid-sub">{item.sub}</div>
              </div>
            </button>
          ))}
        </div>
        <div className="trending-section">
          <div className="section-title section-margin">Trending this week</div>
          {trending.map((item) => (
            <button
              key={item.rank}
              className="trend-row"
              type="button"
              onClick={() => {
                if (item.recipeId) {
                  navigate(`/recipes/${item.recipeId}`);
                } else {
                  showToast(item.toast);
                }
              }}
            >
              <div className="trend-num">{item.rank}</div>
              <div className="trend-info">
                <div className="trend-title">{item.title}</div>
                <div className="trend-sub">{item.sub}</div>
              </div>
              <div className="trend-img">{item.emoji}</div>
            </button>
          ))}
        </div>
        <div className="page-spacer" />
      </div>
      <BottomNav />
    </>
  );
}

export default ExplorePage;
