import { CURRENT_USER, seedAppData } from "../data/mockData";
import { getSupabaseClient, isSupabaseConfigured } from "../lib/supabase";

function countLabel(value) {
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1).replace(".0", "")}k`;
  }

  return `${value}`;
}

function groupBy(items, getKey) {
  return items.reduce((accumulator, item) => {
    const key = getKey(item);
    accumulator[key] = accumulator[key] || [];
    accumulator[key].push(item);
    return accumulator;
  }, {});
}

function normalizeComment(record) {
  return {
    id: record.id,
    initials: record.initials,
    color: record.color,
    textColor: record.text_color,
    user: record.user_handle,
    text: record.body,
  };
}

function normalizeReview(record) {
  return {
    initials: record.initials,
    color: record.color,
    textColor: record.text_color,
    user: `${record.user_handle} ${record.rating_label ?? ""}`.trim(),
    text: record.body,
  };
}

function normalizeRecipe(record, relationData) {
  const likeCount = record.like_count ?? 0;
  const saveCount = record.save_count ?? 0;
  const commentsCount =
    relationData.commentsByRecipe[record.id]?.length ?? record.comments_count ?? 0;

  return {
    id: record.id,
    emoji: record.emoji,
    bgClass: record.bg_class,
    tag: record.tag,
    tagClass: record.tag_class,
    saveCount: countLabel(saveCount),
    author: record.author_handle,
    authorInitials: record.author_initials,
    authorColor: record.author_color,
    authorTextColor: record.author_text_color,
    authorFollowers: record.author_followers_label,
    time: record.time_label,
    title: record.title,
    pills: record.pills ?? [],
    likeOff: countLabel(likeCount),
    likeOn: countLabel(likeCount + 1),
    liked: relationData.likedRecipeIds.has(record.id),
    comments: countLabel(commentsCount),
    following: relationData.followedAuthors.has(record.author_handle),
    commentThread: relationData.commentsByRecipe[record.id] ?? [],
    stats: record.stats ?? [],
    ingredients: record.ingredients ?? [],
    steps: record.steps ?? [],
    reviews: relationData.reviewsByRecipe[record.id] ?? [],
  };
}

async function fetchSupabaseData() {
  const supabase = getSupabaseClient();

  const [
    recipesRes,
    storiesRes,
    collectionsRes,
    trendingRes,
    activityRes,
    commentsRes,
    reviewsRes,
    likesRes,
    savesRes,
    followsRes,
  ] = await Promise.all([
    supabase.from("recipes").select("*").order("created_at", { ascending: false }),
    supabase.from("stories").select("*").order("sort_order", { ascending: true }),
    supabase.from("explore_collections").select("*").order("sort_order", { ascending: true }),
    supabase.from("trending_recipes").select("*").order("rank", { ascending: true }),
    supabase.from("activity_feed").select("*").order("created_at", { ascending: false }),
    supabase.from("recipe_comments").select("*").order("created_at", { ascending: true }),
    supabase.from("recipe_reviews").select("*").order("created_at", { ascending: false }),
    supabase.from("recipe_likes").select("recipe_id").eq("user_handle", CURRENT_USER.handle),
    supabase.from("recipe_saves").select("recipe_id").eq("user_handle", CURRENT_USER.handle),
    supabase.from("profile_follows").select("profile_handle").eq("follower_handle", CURRENT_USER.handle),
  ]);

  const failure = [
    recipesRes,
    storiesRes,
    collectionsRes,
    trendingRes,
    activityRes,
    commentsRes,
    reviewsRes,
    likesRes,
    savesRes,
    followsRes,
  ].find((result) => result.error);

  if (failure?.error) {
    throw failure.error;
  }

  const commentsByRecipe = groupBy(
    commentsRes.data.map((item) => ({ ...normalizeComment(item), recipeId: item.recipe_id })),
    (item) => item.recipeId,
  );
  const reviewsByRecipe = groupBy(
    reviewsRes.data.map((item) => ({ ...normalizeReview(item), recipeId: item.recipe_id })),
    (item) => item.recipeId,
  );
  const likedRecipeIds = new Set(likesRes.data.map((item) => item.recipe_id));
  const savedRecipeIds = new Set(savesRes.data.map((item) => item.recipe_id));
  const followedAuthors = new Set(followsRes.data.map((item) => item.profile_handle));

  return {
    stories: storiesRes.data.map((item) => ({
      label: item.label,
      emoji: item.emoji,
      ring: item.ring,
      add: item.is_add_story,
      toast: item.toast_message,
    })),
    recipes: recipesRes.data.map((item) =>
      normalizeRecipe(item, {
        commentsByRecipe,
        reviewsByRecipe,
        likedRecipeIds,
        followedAuthors,
      }),
    ),
    exploreCollections: collectionsRes.data.map((item) => ({
      title: item.title,
      sub: item.subtitle,
      emoji: item.emoji,
      bgClass: item.bg_class,
      tall: item.tall,
      recipeId: item.recipe_id,
      toast: item.toast_message,
    })),
    trending: trendingRes.data.map((item) => ({
      rank: item.rank,
      title: item.title,
      sub: item.subtitle,
      emoji: item.emoji,
      recipeId: item.recipe_id,
      toast: item.toast_message,
    })),
    activityItems: activityRes.data.map((item) => ({
      id: item.id,
      username: item.username,
      initials: item.initials,
      color: item.color,
      textColor: item.text_color,
      text: item.body,
      time: item.time_label,
      thumb: item.thumb_emoji,
      follow: item.show_follow_cta,
      type: item.type,
      isNew: item.is_new,
    })),
    profileGrid: seedAppData.profileGrid,
    savedRecipeIds,
    source: "supabase",
  };
}

export async function fetchAppData() {
  if (!isSupabaseConfigured()) {
    return {
      ...seedAppData,
      savedRecipeIds: new Set(),
      source: "seed",
    };
  }

  try {
    return await fetchSupabaseData();
  } catch (error) {
    console.warn("Supabase fetch failed, using seed data fallback.", error);
    return {
      ...seedAppData,
      savedRecipeIds: new Set(),
      source: "seed",
    };
  }
}

export async function setRecipeLike(recipeId, shouldLike) {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, fallback: true };
  }

  if (shouldLike) {
    const { error } = await supabase.from("recipe_likes").upsert({
      recipe_id: recipeId,
      user_handle: CURRENT_USER.handle,
    });
    return { ok: !error, error };
  }

  const { error } = await supabase
    .from("recipe_likes")
    .delete()
    .eq("recipe_id", recipeId)
    .eq("user_handle", CURRENT_USER.handle);
  return { ok: !error, error };
}

export async function setRecipeSave(recipeId, shouldSave) {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, fallback: true };
  }

  if (shouldSave) {
    const { error } = await supabase.from("recipe_saves").upsert({
      recipe_id: recipeId,
      user_handle: CURRENT_USER.handle,
    });
    return { ok: !error, error };
  }

  const { error } = await supabase
    .from("recipe_saves")
    .delete()
    .eq("recipe_id", recipeId)
    .eq("user_handle", CURRENT_USER.handle);
  return { ok: !error, error };
}

export async function setFollow(authorHandle, shouldFollow) {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, fallback: true };
  }

  if (shouldFollow) {
    const { error } = await supabase.from("profile_follows").upsert({
      profile_handle: authorHandle,
      follower_handle: CURRENT_USER.handle,
    });
    return { ok: !error, error };
  }

  const { error } = await supabase
    .from("profile_follows")
    .delete()
    .eq("profile_handle", authorHandle)
    .eq("follower_handle", CURRENT_USER.handle);
  return { ok: !error, error };
}

export async function createComment(recipeId, body) {
  const supabase = getSupabaseClient();
  const fallbackComment = {
    id: `${recipeId}-${Date.now()}`,
    initials: CURRENT_USER.initials,
    color: "var(--lime)",
    textColor: "#0a0a0a",
    user: CURRENT_USER.handle,
    text: body,
  };

  if (!supabase) {
    return { ok: false, fallback: true, comment: fallbackComment };
  }

  const { data, error } = await supabase
    .from("recipe_comments")
    .insert({
      recipe_id: recipeId,
      user_handle: CURRENT_USER.handle,
      initials: CURRENT_USER.initials,
      color: "var(--lime)",
      text_color: "#0a0a0a",
      body,
    })
    .select()
    .single();

  return {
    ok: !error,
    error,
    comment: data ? normalizeComment(data) : fallbackComment,
  };
}

export async function createRecipe(recipeForm, activeTags) {
  const supabase = getSupabaseClient();
  const fallbackRecipe = {
    id: `draft-${Date.now()}`,
    title: recipeForm.name,
    emoji: "🍽️",
    bgClass: "bg-curry",
    tag: "✨ New",
    tagClass: "tag-pink",
    author: CURRENT_USER.handle,
    authorInitials: CURRENT_USER.initials,
    authorColor: "var(--lime)",
    authorTextColor: "#0a0a0a",
    authorFollowers: "0 followers",
    time: "Just now",
    saveCount: "0",
    pills: [
      recipeForm.prepTime ? `⏱ ${recipeForm.prepTime}` : "⏱ New",
      recipeForm.servings ? `👤 ${recipeForm.servings} servings` : "👤 1 serving",
      ...(activeTags.length ? [activeTags[0]] : []),
    ],
    likeOff: "0",
    likeOn: "1",
    liked: false,
    comments: "0",
    following: true,
    commentThread: [],
    reviews: [],
    stats: [
      { label: "Prep", value: recipeForm.prepTime || "0m" },
      { label: "Serves", value: recipeForm.servings || "1" },
      { label: "Kcal", value: "TBD" },
      { label: "Rating", value: "New" },
    ],
    ingredients: recipeForm.ingredients
      .filter((item) => item.name.trim())
      .map((item) => [item.name, item.amount || "to taste"]),
    steps: recipeForm.steps
      .filter((item) => item.text.trim())
      .map((item) => item.text),
  };

  if (!supabase) {
    return { ok: false, fallback: true, recipe: fallbackRecipe };
  }

  const { data, error } = await supabase
    .from("recipes")
    .insert({
      title: recipeForm.name,
      emoji: fallbackRecipe.emoji,
      bg_class: fallbackRecipe.bgClass,
      tag: fallbackRecipe.tag,
      tag_class: fallbackRecipe.tagClass,
      author_handle: fallbackRecipe.author,
      author_initials: fallbackRecipe.authorInitials,
      author_color: fallbackRecipe.authorColor,
      author_text_color: fallbackRecipe.authorTextColor,
      author_followers_label: fallbackRecipe.authorFollowers,
      time_label: fallbackRecipe.time,
      pills: fallbackRecipe.pills,
      stats: fallbackRecipe.stats,
      ingredients: fallbackRecipe.ingredients,
      steps: fallbackRecipe.steps,
      like_count: 0,
      save_count: 0,
      comments_count: 0,
    })
    .select()
    .single();

  return {
    ok: !error,
    error,
    recipe: data ? { ...fallbackRecipe, id: data.id } : fallbackRecipe,
  };
}
