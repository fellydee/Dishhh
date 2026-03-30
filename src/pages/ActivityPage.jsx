import BottomNav from "../components/BottomNav";
import StatusBar from "../components/StatusBar";
import { useDishApp } from "../context/DishAppContext";

function ActivityPage() {
  const {
    activityFollows,
    activityTab,
    filteredActivity,
    isHydrating,
    setActivityTab,
    toggleActivityFollow,
  } = useDishApp();

  return (
    <>
      <StatusBar />
      <div className="screen-pad-top">
        <div className="section-title">Activity</div>
      </div>
      <div className="activity-tabs">
        {[
          ["all", "All"],
          ["likes", "Likes"],
          ["comments", "Comments"],
          ["follows", "Follows"],
        ].map(([key, label]) => (
          <button
            key={key}
            className={`atab ${activityTab === key ? "on" : ""}`}
            type="button"
            onClick={() => setActivityTab(key)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="content">
        <div className="subhead">New — 3</div>
        {isHydrating ? <div className="loading-copy">Loading activity...</div> : null}
        <div className="activity-list">
          {filteredActivity.map((item) => (
            <div key={item.id} className="act-row">
              <div className="act-ava" style={{ background: item.color, color: item.textColor }}>
                {item.initials}
              </div>
              <div className="act-info">
                <div className="act-text">
                  <span>{item.username}</span> {item.text}
                </div>
                <div className="act-time">{item.time}</div>
              </div>
              {item.follow ? (
                <button
                  className={`act-follow-btn ${activityFollows[item.id] ? "on" : ""}`}
                  type="button"
                  onClick={() => toggleActivityFollow(item.id)}
                >
                  {activityFollows[item.id] ? "Following" : "+ Follow"}
                </button>
              ) : (
                <div className="act-thumb">{item.thumb}</div>
              )}
              {item.isNew ? <div className="new-dot" /> : null}
            </div>
          ))}
        </div>
        <div className="page-spacer" />
      </div>
      <BottomNav />
    </>
  );
}

export default ActivityPage;
