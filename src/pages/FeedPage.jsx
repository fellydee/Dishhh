import { Link } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import RecipeCard from "../components/RecipeCard";
import StatusBar from "../components/StatusBar";
import { BellIcon } from "../components/icons";
import { useDishApp } from "../context/DishAppContext";

function FeedPage() {
  const { dataSource, feedTab, isHydrating, recipes, setFeedTab, showToast, stories } =
    useDishApp();

  return (
    <>
      <StatusBar />
      <header className="feed-hdr">
        <div className="logo">Dishh</div>
        <div className="feed-actions">
          <button className="icon-shell" type="button" onClick={() => showToast("No new notifications")}>
            <BellIcon />
            <span className="notification-dot" />
          </button>
          <Link className="profile-chip" to="/profile">
            MA
          </Link>
        </div>
      </header>
      <div className="feed-tabs">
        {["For you", "Following", "Trending"].map((tab) => (
          <button
            key={tab}
            className={`ftab ${feedTab === tab ? "on" : ""}`}
            type="button"
            onClick={() => {
              setFeedTab(tab);
              if (tab !== "For you") {
                showToast(`${tab} feed loaded`);
              }
            }}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="content">
        {isHydrating ? (
          <div className="loading-copy">
            Loading feed from {dataSource === "supabase" ? "Supabase" : "local fallback"}...
          </div>
        ) : null}
        <div className="stories-row">
          {stories.map((story) => (
            <button
              key={story.label}
              className={`story ${story.add ? "add-story" : ""}`}
              type="button"
              onClick={() => showToast(story.toast)}
            >
              <div className={`story-ring ${story.ring}`}>
                <div className="story-inner">{story.emoji}</div>
              </div>
              <span className="story-lbl">{story.label}</span>
            </button>
          ))}
        </div>

        {recipes.map((recipe, index) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            showCommentComposer={index === 0}
          />
        ))}
        <div className="page-spacer" />
      </div>
      <BottomNav />
    </>
  );
}

export default FeedPage;
