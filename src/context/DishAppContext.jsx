import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { initialRecipeForm, seedAppData } from "../data/mockData";
import {
  createComment,
  createRecipe,
  fetchAppData,
  setFollow,
  setRecipeLike,
  setRecipeSave,
} from "../services/dishApi";

const DishAppContext = createContext(null);

export function DishAppProvider({ children }) {
  const [appData, setAppData] = useState(seedAppData);
  const [dataSource, setDataSource] = useState("seed");
  const [isHydrating, setIsHydrating] = useState(true);
  const [toast, setToast] = useState("");
  const [feedTab, setFeedTab] = useState("For you");
  const [category, setCategory] = useState("All");
  const [activityTab, setActivityTab] = useState("all");
  const [profileTab, setProfileTab] = useState("recipes");
  const [detailTab, setDetailTab] = useState("ingredients");
  const [savedRecipes, setSavedRecipes] = useState({});
  const [likedRecipes, setLikedRecipes] = useState(
    Object.fromEntries(seedAppData.recipes.map((recipe) => [recipe.id, recipe.liked])),
  );
  const [followState, setFollowState] = useState(
    Object.fromEntries(seedAppData.recipes.map((recipe) => [recipe.author, recipe.following])),
  );
  const [comments, setComments] = useState(
    Object.fromEntries(seedAppData.recipes.map((recipe) => [recipe.id, recipe.commentThread])),
  );
  const [commentDrafts, setCommentDrafts] = useState({});
  const [activityFollows, setActivityFollows] = useState({});
  const [activeTags, setActiveTags] = useState(["Italian"]);
  const [recipeForm, setRecipeForm] = useState(initialRecipeForm);

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timer = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    let alive = true;

    async function hydrate() {
      setIsHydrating(true);
      const data = await fetchAppData();

      if (!alive) {
        return;
      }

      setAppData({
        stories: data.stories,
        recipes: data.recipes,
        exploreCollections: data.exploreCollections,
        trending: data.trending,
        activityItems: data.activityItems,
        profileGrid: data.profileGrid,
      });
      setDataSource(data.source);
      setSavedRecipes(
        Object.fromEntries(
          data.recipes.map((recipe) => [recipe.id, data.savedRecipeIds?.has(recipe.id) || false]),
        ),
      );
      setLikedRecipes(
        Object.fromEntries(data.recipes.map((recipe) => [recipe.id, recipe.liked])),
      );
      setFollowState(
        Object.fromEntries(data.recipes.map((recipe) => [recipe.author, recipe.following])),
      );
      setComments(
        Object.fromEntries(
          data.recipes.map((recipe) => [recipe.id, recipe.commentThread || []]),
        ),
      );
      setIsHydrating(false);
    }

    hydrate();

    return () => {
      alive = false;
    };
  }, []);

  const filteredActivity = useMemo(() => {
    if (activityTab === "all") {
      return appData.activityItems;
    }

    return appData.activityItems.filter((item) => item.type === activityTab);
  }, [activityTab, appData.activityItems]);

  const showToast = (message) => setToast(message);

  const toggleLike = (recipeId) => {
    setLikedRecipes((current) => {
      const next = !current[recipeId];
      showToast(next ? "Recipe liked! ❤️" : "Like removed");
      void setRecipeLike(recipeId, next).then((result) => {
        if (!result.ok && !result.fallback) {
          showToast("Couldn't sync like yet");
        }
      });
      return { ...current, [recipeId]: next };
    });
  };

  const toggleFollow = (author) => {
    setFollowState((current) => {
      const next = !current[author];
      showToast(next ? "Following! 🎉" : "Unfollowed");
      void setFollow(author, next).then((result) => {
        if (!result.ok && !result.fallback) {
          showToast("Couldn't sync follow yet");
        }
      });
      return { ...current, [author]: next };
    });
  };

  const toggleSave = (recipeId) => {
    setSavedRecipes((current) => {
      const next = !current[recipeId];
      showToast(next ? "Saved to collection! 🔖" : "Removed from saved");
      void setRecipeSave(recipeId, next).then((result) => {
        if (!result.ok && !result.fallback) {
          showToast("Couldn't sync save yet");
        }
      });
      return { ...current, [recipeId]: next };
    });
  };

  const postComment = (recipeId) => {
    const draft = commentDrafts[recipeId]?.trim();
    if (!draft) {
      return;
    }

    setCommentDrafts((current) => ({ ...current, [recipeId]: "" }));
    showToast("Comment posted! 💬");

    void createComment(recipeId, draft).then((result) => {
      if (!result.comment) {
        showToast("Couldn't post comment");
        return;
      }

      setComments((current) => ({
        ...current,
        [recipeId]: [...(current[recipeId] || []), result.comment],
      }));

      if (!result.ok && !result.fallback) {
        showToast("Comment saved locally only");
      }
    });
  };

  const toggleTag = (tag) => {
    setActiveTags((current) =>
      current.includes(tag)
        ? current.filter((item) => item !== tag)
        : [...current, tag],
    );
  };

  const updateFormField = (field, value) => {
    setRecipeForm((current) => ({ ...current, [field]: value }));
  };

  const updateIngredient = (id, field, value) => {
    setRecipeForm((current) => ({
      ...current,
      ingredients: current.ingredients.map((ingredient) =>
        ingredient.id === id ? { ...ingredient, [field]: value } : ingredient,
      ),
    }));
  };

  const addIngredient = () => {
    setRecipeForm((current) => ({
      ...current,
      ingredients: [...current.ingredients, { id: Date.now(), name: "", amount: "" }],
    }));
  };

  const removeIngredient = (id) => {
    setRecipeForm((current) => ({
      ...current,
      ingredients:
        current.ingredients.length === 1
          ? current.ingredients
          : current.ingredients.filter((ingredient) => ingredient.id !== id),
    }));
  };

  const updateStep = (id, value) => {
    setRecipeForm((current) => ({
      ...current,
      steps: current.steps.map((step) =>
        step.id === id ? { ...step, text: value } : step,
      ),
    }));
  };

  const addStep = () => {
    setRecipeForm((current) => ({
      ...current,
      steps: [...current.steps, { id: Date.now(), text: "" }],
    }));
  };

  const publishRecipe = async () => {
    if (!recipeForm.name.trim()) {
      showToast("Please add a recipe name!");
      return false;
    }

    const result = await createRecipe(recipeForm, activeTags);
    if (result.recipe) {
      setAppData((current) => ({
        ...current,
        recipes: [result.recipe, ...current.recipes],
      }));
      setLikedRecipes((current) => ({ ...current, [result.recipe.id]: false }));
      setSavedRecipes((current) => ({ ...current, [result.recipe.id]: false }));
      setFollowState((current) => ({ ...current, [result.recipe.author]: true }));
      setComments((current) => ({ ...current, [result.recipe.id]: [] }));
    }
    showToast("Recipe published! 🎉");
    setRecipeForm(initialRecipeForm);
    if (!result.ok && !result.fallback) {
      showToast("Recipe saved locally only");
    }
    return true;
  };

  const toggleActivityFollow = (activityId) => {
    setActivityFollows((current) => {
      const next = !current[activityId];
      if (next) {
        showToast("Following! 🎉");
      }
      return { ...current, [activityId]: next };
    });
  };

  const value = {
    ...appData,
    dataSource,
    isHydrating,
    toast,
    showToast,
    feedTab,
    setFeedTab,
    category,
    setCategory,
    activityTab,
    setActivityTab,
    filteredActivity,
    profileTab,
    setProfileTab,
    detailTab,
    setDetailTab,
    savedRecipes,
    likedRecipes,
    followState,
    comments,
    commentDrafts,
    setCommentDrafts,
    activityFollows,
    activeTags,
    recipeForm,
    toggleLike,
    toggleFollow,
    toggleSave,
    postComment,
    toggleTag,
    updateFormField,
    updateIngredient,
    addIngredient,
    removeIngredient,
    updateStep,
    addStep,
    publishRecipe,
    toggleActivityFollow,
  };

  return <DishAppContext.Provider value={value}>{children}</DishAppContext.Provider>;
}

export function useDishApp() {
  const context = useContext(DishAppContext);

  if (!context) {
    throw new Error("useDishApp must be used inside DishAppProvider");
  }

  return context;
}
