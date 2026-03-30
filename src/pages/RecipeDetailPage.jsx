import { useNavigate, useParams } from "react-router-dom";
import { BackIcon, BookmarkIcon } from "../components/icons";
import { useDishApp } from "../context/DishAppContext";

function RecipeDetailPage() {
  const navigate = useNavigate();
  const { recipeId } = useParams();
  const {
    detailTab,
    followState,
    likedRecipes,
    recipes,
    setDetailTab,
    showToast,
    toggleFollow,
    toggleLike,
    toggleSave,
  } = useDishApp();

  const recipe = recipes.find((item) => item.id === recipeId) || recipes[0];

  if (!recipe) {
    return null;
  }

  return (
    <>
      <div className="content no-top-gap">
        <div className={`detail-img ${recipe.bgClass}`}>
          {recipe.emoji}
          <button className="detail-back" type="button" onClick={() => navigate(-1)}>
            <BackIcon />
          </button>
          <div className="detail-more">···</div>
        </div>
        <div className="detail-body">
          <div className="detail-title">{recipe.title}</div>
          <div className="detail-chef-row">
            <div className="ava" style={{ background: recipe.authorColor, color: recipe.authorTextColor }}>
              {recipe.authorInitials}
            </div>
            <div className="detail-chef-meta">
              <div className="detail-chef-name">{recipe.author}</div>
              <div className="detail-chef-sub">{recipe.authorFollowers}</div>
            </div>
            <button
              className={`follow-chip ${followState[recipe.author] ? "on" : ""}`}
              type="button"
              onClick={() => toggleFollow(recipe.author)}
            >
              {followState[recipe.author] ? "Following" : "+ Follow"}
            </button>
          </div>
          <div className="detail-stat-row">
            {recipe.stats.map((stat) => (
              <div key={stat.label} className="dstat">
                <div className="dstat-val">{stat.value}</div>
                <div className="dstat-lbl">{stat.label}</div>
              </div>
            ))}
          </div>
          <div className="detail-tabs">
            {["ingredients", "steps", "reviews"].map((tab) => (
              <button
                key={tab}
                className={`dtab ${detailTab === tab ? "on" : ""}`}
                type="button"
                onClick={() => setDetailTab(tab)}
              >
                {tab[0].toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
          {detailTab === "ingredients" ? (
            <div>
              {recipe.ingredients.map(([name, amount]) => (
                <div key={name} className="ingr-list-item">
                  <span className="ingr-item-name">{name}</span>
                  <span className="ingr-item-amt">{amount}</span>
                </div>
              ))}
              <button className="cook-btn" type="button" onClick={() => showToast("Cooking mode started! 🍳")}>
                Start Cooking Mode →
              </button>
            </div>
          ) : null}
          {detailTab === "steps" ? (
            <div>
              {recipe.steps.map((step, index) => (
                <div key={step} className="step-item">
                  <div className="step-num">{index + 1}</div>
                  <div className="step-text">{step}</div>
                </div>
              ))}
              <button className="cook-btn" type="button" onClick={() => showToast("Cooking mode started! 🍳")}>
                Start Cooking Mode →
              </button>
            </div>
          ) : null}
          {detailTab === "reviews" ? (
            <div>
              <div className="review-score">
                <div className="review-score-value">4.9</div>
                <div>
                  <div className="review-stars">★★★★★</div>
                  <div className="review-sub">Based on 284 reviews</div>
                </div>
              </div>
              {recipe.reviews.map((review) => (
                <div key={review.user} className="cmt-row">
                  <div className="cmt-ava" style={{ background: review.color, color: review.textColor }}>
                    {review.initials}
                  </div>
                  <div className="cmt-bubble">
                    <div className="cmt-user">{review.user}</div>
                    <div className="cmt-text">{review.text}</div>
                  </div>
                </div>
              ))}
              <button className="cook-btn" type="button" onClick={() => showToast("Review submitted! ⭐")}>
                Write a Review
              </button>
            </div>
          ) : null}
        </div>
      </div>
      <div className="navbar detail-navbar">
        <div className="detail-actions">
          <button className="raction detail-like" type="button" onClick={() => toggleLike(recipe.id)}>
            ❤️ {likedRecipes[recipe.id] ? recipe.likeOn : recipe.likeOff}
          </button>
          <button className="raction detail-share" type="button" onClick={() => showToast("Link copied!")}>
            ↗ Share
          </button>
          <button className="raction detail-save" type="button" onClick={() => toggleSave(recipe.id)}>
            <BookmarkIcon />
          </button>
        </div>
      </div>
    </>
  );
}

export default RecipeDetailPage;
