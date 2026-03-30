import { useNavigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import StatusBar from "../components/StatusBar";
import { ShareIcon } from "../components/icons";
import { useDishApp } from "../context/DishAppContext";

function ProfilePage() {
  const navigate = useNavigate();
  const { profileGrid, profileTab, setProfileTab, showToast } = useDishApp();

  return (
    <>
      <StatusBar transparent />
      <div className="content no-top-gap">
        <div className="profile-cover bg-ramen">
          🌿
          <button className="profile-cover-edit" type="button" onClick={() => showToast("Edit cover photo")}>
            Edit cover
          </button>
        </div>
        <div className="profile-ava-wrap">
          <div className="profile-ava">MA</div>
          <div className="profile-live">PRO</div>
        </div>
        <div className="profile-info">
          <div className="profile-name">Marco A.</div>
          <div className="profile-handle">@marco.eats · Joined 2023</div>
          <div className="profile-bio">
            Home chef obsessed with bold flavors 🌶 Italian-Filipino fusion is my thing. Sharing recipes that actually slap.
          </div>
          <div className="profile-stats">
            <div className="pstat">
              <div className="pstat-val">48</div>
              <div className="pstat-lbl">Recipes</div>
            </div>
            <div className="pstat pstat-middle">
              <div className="pstat-val">12.4k</div>
              <div className="pstat-lbl">Followers</div>
            </div>
            <div className="pstat">
              <div className="pstat-val">891</div>
              <div className="pstat-lbl">Following</div>
            </div>
          </div>
          <div className="profile-actions">
            <button className="edit-profile-btn" type="button" onClick={() => showToast("Edit profile opened")}>
              Edit Profile
            </button>
            <button className="share-profile-btn" type="button" onClick={() => showToast("Profile link copied!")}>
              <ShareIcon />
            </button>
          </div>
          <div className="profile-tabs">
            {[
              ["recipes", "Recipes"],
              ["saved", "Saved"],
              ["liked", "Liked"],
            ].map(([key, label]) => (
              <button
                key={key}
                className={`ptab ${profileTab === key ? "on" : ""}`}
                type="button"
                onClick={() => {
                  setProfileTab(key);
                  if (key !== "recipes") {
                    showToast(`${label} recipes`);
                  }
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="profile-grid">
            {profileGrid[profileTab].map((item, index) => (
              <button
                key={`${profileTab}-${index}`}
                className={`pgrid-item ${item.bgClass}`}
                type="button"
                onClick={() => (item.recipeId ? navigate(`/recipes/${item.recipeId}`) : showToast("Opening recipe"))}
              >
                <span className="profile-emoji">{item.emoji}</span>
                <div className="pgrid-likes">❤️ {item.likes}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
      <BottomNav />
    </>
  );
}

export default ProfilePage;
