import { Link, useNavigate } from "react-router-dom";
import { useDishApp } from "../context/DishAppContext";
import { ArrowIcon, BookmarkIcon } from "./icons";

function RecipeCard({ recipe, showCommentComposer = false }) {
  const navigate = useNavigate();
  const {
    comments,
    commentDrafts,
    followState,
    likedRecipes,
    savedRecipes,
    postComment,
    setCommentDrafts,
    toggleFollow,
    toggleLike,
    toggleSave,
    showToast,
  } = useDishApp();

  const liked = likedRecipes[recipe.id];
  const following = followState[recipe.author];
  const isSaved = savedRecipes[recipe.id];
  const recipeComments = comments[recipe.id] || [];

  return (
    <article className="rcard">
      <div className="card-link" onClick={() => navigate(`/recipes/${recipe.id}`)} role="button" tabIndex={0} onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          navigate(`/recipes/${recipe.id}`);
        }
      }}>
        <div className={`rcard-img ${recipe.bgClass}`}>
          {recipe.emoji}
          <div className={`rcard-tag ${recipe.tagClass}`}>{recipe.tag}</div>
          <button
            className="rcard-save"
            type="button"
            onClick={(event) => {
              event.preventDefault();
              toggleSave(recipe.id);
            }}
          >
            <BookmarkIcon />
            {isSaved ? " Saved" : ` ${recipe.saveCount}`}
          </button>
        </div>
        <div className="rcard-body">
          <div className="rcard-author">
            <div
              className="ava"
              style={{
                background: recipe.authorColor,
                color: recipe.authorTextColor,
              }}
            >
              {recipe.authorInitials}
            </div>
            <div className="author-meta">
              <div className="author-name">{recipe.author}</div>
              <div className="author-time">{recipe.time}</div>
            </div>
            <button
              className={`follow-chip ${following ? "on" : ""}`}
              type="button"
              onClick={(event) => {
                event.preventDefault();
                toggleFollow(recipe.author);
              }}
            >
              {following ? "Following" : "+ Follow"}
            </button>
          </div>
          <div className="rcard-title">{recipe.title}</div>
          <div className="rcard-pills">
            {recipe.pills.map((pill) => (
              <div key={pill} className="rpill">
                {pill}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rcard-actions">
        <button className={`raction ${liked ? "liked" : ""}`} type="button" onClick={() => toggleLike(recipe.id)}>
          ❤️ {liked ? recipe.likeOn : recipe.likeOff}
        </button>
        <div className="raction-sep" />
        <Link className="raction" to={`/recipes/${recipe.id}`}>
          💬 {recipe.comments}
        </Link>
        <div className="raction-sep" />
        <button className="raction" type="button" onClick={() => showToast("Link copied!")}>
          ↗ Share
        </button>
      </div>

      {recipeComments.length > 0 ? (
        <div className="comments-section">
          {recipeComments.map((comment) => (
            <div key={comment.id} className="cmt-row">
              <div className="cmt-ava" style={{ background: comment.color, color: comment.textColor }}>
                {comment.initials}
              </div>
              <div className="cmt-bubble">
                <div className="cmt-user">{comment.user}</div>
                <div className="cmt-text">{comment.text}</div>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {showCommentComposer ? (
        <div className="cmt-input-row">
          <div className="cmt-ava self-comment">MA</div>
          <input
            className="cmt-input"
            placeholder="Add a comment..."
            value={commentDrafts[recipe.id] || ""}
            onChange={(event) =>
              setCommentDrafts((current) => ({
                ...current,
                [recipe.id]: event.target.value,
              }))
            }
          />
          <button className="send-btn" type="button" onClick={() => postComment(recipe.id)}>
            <ArrowIcon />
          </button>
        </div>
      ) : null}
    </article>
  );
}

export default RecipeCard;
