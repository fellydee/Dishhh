import { useNavigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import StatusBar from "../components/StatusBar";
import { CameraIcon, PlayIcon, PlusCircleIcon } from "../components/icons";
import { useDishApp } from "../context/DishAppContext";
import { cuisineTags } from "../data/mockData";

function CreatePage() {
  const navigate = useNavigate();
  const {
    activeTags,
    addIngredient,
    addStep,
    publishRecipe,
    recipeForm,
    removeIngredient,
    showToast,
    toggleTag,
    updateFormField,
    updateIngredient,
    updateStep,
  } = useDishApp();

  return (
    <>
      <StatusBar />
      <div className="create-hdr">
        <div className="section-title">New Recipe</div>
        <button
          className="pub-btn"
          type="button"
          onClick={async () => {
            if (await publishRecipe()) {
              navigate("/");
            }
          }}
        >
          Publish ✓
        </button>
      </div>
      <div className="content">
        <button className="upload-zone" type="button" onClick={() => showToast("Camera opened!")}>
          <div className="upload-icon">
            <CameraIcon />
          </div>
          <div className="upload-text">Tap to add a photo or video</div>
          <div className="upload-sub">JPG, PNG, MP4 · Max 50MB</div>
        </button>

        <div className="form-section">
          <div className="form-label">Recipe name</div>
          <input
            className="form-input"
            placeholder="Give your dish a great name..."
            value={recipeForm.name}
            onChange={(event) => updateFormField("name", event.target.value)}
          />
        </div>

        <div className="form-section">
          <div className="form-label">Description</div>
          <textarea
            className="form-input form-textarea"
            placeholder="What makes this dish special?"
            value={recipeForm.description}
            onChange={(event) => updateFormField("description", event.target.value)}
          />
        </div>

        <div className="section-inline-label">
          <div className="form-label">Cuisine tags</div>
        </div>
        <div className="tags-grid">
          {cuisineTags.map((tag) => (
            <button
              key={tag}
              className={`tag-btn ${activeTags.includes(tag) ? "on" : ""}`}
              type="button"
              onClick={() => toggleTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="meta-row">
          <div className="meta-input">
            <div className="meta-label">Prep time</div>
            <input
              className="meta-field"
              placeholder="25 min"
              value={recipeForm.prepTime}
              onChange={(event) => updateFormField("prepTime", event.target.value)}
            />
          </div>
          <div className="meta-input">
            <div className="meta-label">Servings</div>
            <input
              className="meta-field"
              placeholder="2"
              value={recipeForm.servings}
              onChange={(event) => updateFormField("servings", event.target.value)}
            />
          </div>
        </div>

        <div className="section-inline-label">
          <div className="form-label">Ingredients</div>
        </div>
        <div className="ingr-section">
          {recipeForm.ingredients.map((ingredient) => (
            <div key={ingredient.id} className="ingr-row">
              <input
                className="ingr-name"
                placeholder="e.g. Spaghetti"
                value={ingredient.name}
                onChange={(event) =>
                  updateIngredient(ingredient.id, "name", event.target.value)
                }
              />
              <input
                className="ingr-amt"
                placeholder="200g"
                value={ingredient.amount}
                onChange={(event) =>
                  updateIngredient(ingredient.id, "amount", event.target.value)
                }
              />
              <button className="ingr-del" type="button" onClick={() => removeIngredient(ingredient.id)}>
                ×
              </button>
            </div>
          ))}
        </div>

        <div className="section-inline-label">
          <button className="add-btn" type="button" onClick={addIngredient}>
            <PlusCircleIcon />
            Add ingredient
          </button>
        </div>

        <div className="section-inline-label">
          <div className="form-label">Steps</div>
        </div>
        <div className="ingr-section">
          {recipeForm.steps.map((step, index) => (
            <div key={step.id} className="step-compose">
              <div className="step-pill">{index + 1}</div>
              <textarea
                className="form-input form-textarea step-input"
                placeholder={`Describe step ${index + 1}...`}
                value={step.text}
                onChange={(event) => updateStep(step.id, event.target.value)}
              />
            </div>
          ))}
        </div>

        <div className="section-inline-label">
          <button className="add-btn" type="button" onClick={addStep}>
            <PlusCircleIcon />
            Add step
          </button>
        </div>

        <button className="ai-gen-btn" type="button" onClick={() => showToast("✦ AI is generating your recipe...")}>
          <div className="ai-badge">✦</div>
          <div className="ai-text-wrap">
            <div className="ai-title">Generate with AI</div>
            <div className="ai-sub">Describe an idea, AI builds the full recipe</div>
          </div>
          <PlayIcon />
        </button>
        <div className="page-spacer" />
      </div>
      <BottomNav />
    </>
  );
}

export default CreatePage;
