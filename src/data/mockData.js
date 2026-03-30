export const CURRENT_USER = {
  handle: "marco.eats",
  initials: "MA",
};

export const navItems = [
  { to: "/", label: "Feed", icon: "grid" },
  { to: "/explore", label: "Explore", icon: "search" },
  { to: "/create", label: "Create", icon: "create" },
  { to: "/activity", label: "Activity", icon: "activity" },
  { to: "/profile", label: "Profile", icon: "profile" },
];

export const categoryOptions = ["All", "🍝 Italian", "🍜 Asian", "🌮 Mexican", "🥗 Vegan", "🍰 Desserts", "🔥 Quick"];
export const cuisineTags = ["Italian", "Asian", "Mexican", "Vegan", "Quick", "Dessert", "Healthy", "Spicy 🌶"];

export const initialRecipeForm = {
  name: "",
  description: "",
  prepTime: "",
  servings: "",
  ingredients: [
    { id: 1, name: "", amount: "" },
    { id: 2, name: "", amount: "" },
  ],
  steps: [{ id: 1, text: "" }],
};

export const seedStories = [
  { label: "Your story", emoji: "+", ring: "gray", add: true, toast: "Story creator coming soon" },
  { label: "Lena", emoji: "🍝", ring: "pink", toast: "Viewing Lena's story" },
  { label: "Carlos", emoji: "🥘", ring: "purple", toast: "Viewing Carlos's story" },
  { label: "Yuki", emoji: "🍱", ring: "amber", toast: "Viewing Yuki's story" },
  { label: "Priya", emoji: "🥗", ring: "blue", toast: "Viewing Priya's story" },
  { label: "Diego", emoji: "🍕", ring: "lime", toast: "Viewing Diego's story" },
];

export const seedRecipes = [
  {
    id: "carbonara",
    emoji: "🍝",
    bgClass: "bg-pasta",
    tag: "🔥 Trending",
    tagClass: "tag-lime",
    saveCount: "2.4k",
    author: "lena.russo",
    authorInitials: "LR",
    authorColor: "var(--pink)",
    authorTextColor: "#fff",
    authorFollowers: "12.4k followers",
    time: "2 hours ago",
    title: "Truffle Carbonara that hits different 🔥",
    pills: ["⏱ 25 min", "👤 2 servings", "⭐ 4.9", "Italian"],
    likeOff: "3.2k",
    likeOn: "3.3k",
    liked: true,
    comments: "284",
    following: true,
    commentThread: [
      {
        id: "c1",
        initials: "YK",
        color: "var(--amber)",
        textColor: "#0a0a0a",
        user: "yuki_kitchen",
        text: "made this last night omg obsessed 😭",
      },
      {
        id: "c2",
        initials: "PK",
        color: "var(--purple)",
        textColor: "#fff",
        user: "priya.eats",
        text: "the truffle oil is soo elite fr 🤌",
      },
    ],
    stats: [
      { label: "Prep", value: "25m" },
      { label: "Serves", value: "2" },
      { label: "Kcal", value: "520" },
      { label: "Rating", value: "4.9" },
    ],
    ingredients: [
      ["Spaghetti", "200g"],
      ["Egg yolks", "3 pcs"],
      ["Pecorino Romano", "80g"],
      ["Guanciale", "100g"],
      ["Truffle oil", "1 tbsp"],
      ["Black pepper", "to taste"],
    ],
    steps: [
      "Boil salted water and cook spaghetti until 1 min before al dente. Reserve 1 cup pasta water.",
      "Render guanciale in a cold pan over medium heat until crispy. Remove from heat.",
      "Whisk egg yolks with grated Pecorino, black pepper, and a splash of pasta water until creamy.",
      "Toss hot pasta with guanciale and pan drippings off heat. Add egg mixture slowly, stirring fast.",
      "Drizzle truffle oil, add more Pecorino, plate immediately. Eat now or cry later.",
    ],
    reviews: [
      { initials: "YK", color: "var(--amber)", textColor: "#0a0a0a", user: "yuki_kitchen ★★★★★", text: "made this last night and my whole family was obsessed. the truffle oil is a game changer 😭" },
      { initials: "PK", color: "var(--purple)", textColor: "#fff", user: "priya.eats ★★★★★", text: "ok this actually slaps. made it twice this week already" },
      { initials: "DG", color: "var(--blue)", textColor: "#fff", user: "diego.cooks ★★★★☆", text: "super legit, used pancetta instead of guanciale and it still was elite" },
    ],
  },
  {
    id: "mango-bowl",
    emoji: "🥗",
    bgClass: "bg-bowl",
    tag: "✨ New",
    tagClass: "tag-pink",
    saveCount: "891",
    author: "priya.eats",
    authorInitials: "PK",
    authorColor: "var(--purple)",
    authorTextColor: "#fff",
    authorFollowers: "8.2k followers",
    time: "5 hours ago",
    title: "Mango Avocado Bowl szn is back 🥭",
    pills: ["⏱ 15 min", "👤 1 serving", "Vegan", "⭐ 4.7"],
    likeOff: "1.1k",
    likeOn: "1.2k",
    liked: false,
    comments: "97",
    following: false,
    commentThread: [],
    stats: [
      { label: "Prep", value: "15m" },
      { label: "Serves", value: "1" },
      { label: "Kcal", value: "360" },
      { label: "Rating", value: "4.7" },
    ],
    ingredients: [["Mango", "1"], ["Avocado", "1"], ["Yogurt", "1 cup"]],
    steps: ["Slice fruit.", "Layer in bowl.", "Top and serve."],
    reviews: [],
  },
  {
    id: "tonkotsu",
    emoji: "🍜",
    bgClass: "bg-ramen",
    tag: "👑 Popular",
    tagClass: "tag-purple",
    saveCount: "5.7k",
    author: "carlos.grills",
    authorInitials: "CG",
    authorColor: "var(--amber)",
    authorTextColor: "#0a0a0a",
    authorFollowers: "19.8k followers",
    time: "Yesterday",
    title: "18-hour Tonkotsu you need to try rn 🍜",
    pills: ["⏱ 18 hrs", "👤 4 servings", "Japanese"],
    likeOff: "8.4k",
    likeOn: "8.5k",
    liked: false,
    comments: "622",
    following: false,
    commentThread: [],
    stats: [
      { label: "Cook", value: "18h" },
      { label: "Serves", value: "4" },
      { label: "Kcal", value: "640" },
      { label: "Rating", value: "4.8" },
    ],
    ingredients: [["Pork bones", "2 kg"], ["Noodles", "4 nests"]],
    steps: ["Simmer broth.", "Cook noodles.", "Assemble bowls."],
    reviews: [],
  },
];

export const seedExploreCollections = [
  { title: "Ramen Master Class", sub: "284 recipes", emoji: "🍜", bgClass: "bg-ramen", tall: true, recipeId: "tonkotsu" },
  { title: "Pasta Week", sub: "198 recipes", emoji: "🍝", bgClass: "bg-pasta", toast: "Opening Pasta collection" },
  { title: "Taco Tuesday", sub: "112 recipes", emoji: "🌮", bgClass: "bg-tacos", toast: "Opening Tacos collection" },
  { title: "Sushi at Home", sub: "76 recipes", emoji: "🍣", bgClass: "bg-sushi", toast: "Opening Sushi collection" },
  { title: "Sweet Treats", sub: "340 recipes", emoji: "🎂", bgClass: "bg-cake", toast: "Opening Desserts collection" },
];

export const seedTrending = [
  { rank: "01", title: "Truffle Carbonara", sub: "by lena.russo · 8.4k saves", emoji: "🍝", recipeId: "carbonara" },
  { rank: "02", title: "Miso Butter Salmon", sub: "by yuki_kitchen · 6.1k saves", emoji: "🐟", toast: "Opening recipe" },
  { rank: "03", title: "Smash Tacos", sub: "by carlos.grills · 5.9k saves", emoji: "🌮", toast: "Opening recipe" },
  { rank: "04", title: "Matcha Tiramisu", sub: "by yuki_kitchen · 4.3k saves", emoji: "🍵", toast: "Opening recipe" },
  { rank: "05", title: "Mango Lassi Bowl", sub: "by priya.eats · 3.8k saves", emoji: "🥭", toast: "Opening recipe" },
];

export const seedActivityItems = [
  { id: "a1", username: "lena.russo", initials: "LR", color: "var(--pink)", textColor: "#fff", text: "liked your Carbonara recipe", time: "2 min ago", thumb: "🍝", type: "likes", isNew: true },
  { id: "a2", username: "yuki_kitchen", initials: "YK", color: "var(--amber)", textColor: "#0a0a0a", text: "started following you", time: "18 min ago", follow: true, type: "follows", isNew: true },
  { id: "a3", username: "priya.eats", initials: "PK", color: "var(--purple)", textColor: "#fff", text: "commented on your bowl", time: "45 min ago", thumb: "🥗", type: "comments", isNew: true },
  { id: "a4", username: "diego.cooks", initials: "DG", color: "var(--blue)", textColor: "#fff", text: "saved your Tonkotsu Ramen", time: "3 hours ago", thumb: "🍜", type: "likes" },
  { id: "a5", username: "mia.foodie", initials: "MF", color: "var(--lime)", textColor: "#0a0a0a", text: "started following you", time: "5 hours ago", follow: true, type: "follows" },
  { id: "a6", username: "lena.russo", initials: "LR", color: "var(--pink)", textColor: "#fff", text: "replied to your comment", time: "Yesterday", thumb: "🍝", type: "comments" },
  { id: "a7", username: "carlos.grills", initials: "CG", color: "#3a3a3a", textColor: "#aaa", text: "liked your comment", time: "Yesterday", thumb: "🌮", type: "likes" },
  { id: "a8", username: "yuki_kitchen", initials: "YK", color: "var(--amber)", textColor: "#0a0a0a", text: "mentioned you in a recipe", time: "2 days ago", thumb: "🍱", type: "comments" },
];

export const seedProfileGrid = {
  recipes: [
    { emoji: "🍝", bgClass: "bg-pasta", likes: "3.2k", recipeId: "carbonara" },
    { emoji: "🍜", bgClass: "bg-ramen", likes: "8.4k", recipeId: "tonkotsu" },
    { emoji: "🥗", bgClass: "bg-bowl", likes: "1.1k", recipeId: "mango-bowl" },
    { emoji: "🌮", bgClass: "bg-tacos", likes: "2.8k" },
    { emoji: "🍣", bgClass: "bg-sushi", likes: "993" },
    { emoji: "🎂", bgClass: "bg-cake", likes: "4.5k" },
    { emoji: "🍛", bgClass: "bg-curry", likes: "672" },
    { emoji: "🥘", bgClass: "bg-pasta", likes: "1.9k" },
    { emoji: "🍲", bgClass: "bg-ramen", likes: "340" },
  ],
  saved: [
    { emoji: "🍝", bgClass: "bg-pasta", likes: "Saved", recipeId: "carbonara" },
    { emoji: "🐟", bgClass: "bg-sushi", likes: "Cook later" },
    { emoji: "🥭", bgClass: "bg-bowl", likes: "Weekend", recipeId: "mango-bowl" },
    { emoji: "🍵", bgClass: "bg-cake", likes: "Dessert" },
    { emoji: "🌮", bgClass: "bg-tacos", likes: "Party" },
    { emoji: "🍜", bgClass: "bg-ramen", likes: "Broth lab", recipeId: "tonkotsu" },
  ],
  liked: [
    { emoji: "🍣", bgClass: "bg-sushi", likes: "Liked" },
    { emoji: "🥘", bgClass: "bg-curry", likes: "Liked" },
    { emoji: "🍝", bgClass: "bg-pasta", likes: "Liked", recipeId: "carbonara" },
    { emoji: "🎂", bgClass: "bg-cake", likes: "Liked" },
    { emoji: "🍜", bgClass: "bg-ramen", likes: "Liked", recipeId: "tonkotsu" },
    { emoji: "🥗", bgClass: "bg-bowl", likes: "Liked", recipeId: "mango-bowl" },
  ],
};

export const seedAppData = {
  stories: seedStories,
  recipes: seedRecipes,
  exploreCollections: seedExploreCollections,
  trending: seedTrending,
  activityItems: seedActivityItems,
  profileGrid: seedProfileGrid,
};
