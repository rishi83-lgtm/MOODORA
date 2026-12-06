const moodRows = [
  {
    mood: "happy",
    emoji: "😊",
    description: "Bright and light",
    colors: ["#FACC15", "#FB923C"],
    songs: [["Happy", "Pharrell Williams"], ["Levitating", "Dua Lipa"], ["Good as Hell", "Lizzo"]],
    quotes: [
      ["Let the small bright things count. Joy grows when you notice it.", "Moodora Reflection"],
      ["Give yourself permission to enjoy the moment you are in.", "Moodora Reflection"],
      ["A little gratitude can make an ordinary day glow.", "Moodora Reflection"],
    ],
    activities: [
      ["💃", "Dancing", "Put on a favorite upbeat track and move freely for five minutes."],
      ["🚶", "Outdoor walk", "Take a refreshing stroll and soak in some natural light."],
      ["🤝", "Meet friends", "Share a laugh or a good conversation with someone you enjoy."],
    ],
  },
  {
    mood: "sad",
    emoji: "😢",
    description: "Heavy and quiet",
    colors: ["#60A5FA", "#6366F1"],
    songs: [["Someone Like You", "Adele"], ["Fix You", "Coldplay"], ["Skinny Love", "Bon Iver"]],
    quotes: [
      ["You can take today one gentle breath at a time.", "Moodora Reflection"],
      ["You do not have to solve everything before you rest.", "Moodora Reflection"],
      ["Be kind to yourself; hard feelings deserve care, not judgment.", "Moodora Reflection"],
    ],
    activities: [
      ["🎧", "Relaxing music", "Choose a gentle playlist and let yourself slow down."],
      ["✍️", "Journaling", "Write what is on your mind without judging the words."],
      ["🚶", "Gentle walk", "Take a short, unhurried walk and notice what is around you."],
    ],
  },
  {
    mood: "angry",
    emoji: "😡",
    description: "Hot and restless",
    colors: ["#F87171", "#DC2626"],
    songs: [["Lose Yourself", "Eminem"], ["Killing in the Name", "Rage Against the Machine"], ["Break Stuff", "Limp Bizkit"]],
    quotes: [
      ["A pause can make room for a wiser next step.", "Moodora Reflection"],
      ["You can acknowledge the feeling without letting it choose your actions.", "Moodora Reflection"],
      ["Breathe out slowly; give your body a moment to unclench.", "Moodora Reflection"],
    ],
    activities: [
      ["🌬️", "Breathing exercise", "Breathe in for four counts and out for six, several times."],
      ["🧘", "Meditation", "Try a short guided meditation and bring attention to your breath."],
      ["🏃", "Physical exercise", "Channel some energy into a brisk walk or a safe workout."],
    ],
  },
  {
    mood: "relaxed",
    emoji: "😌",
    description: "Calm and easy",
    colors: ["#34D399", "#14B8A6"],
    songs: [["Weightless", "Marconi Union"], ["Banana Pancakes", "Jack Johnson"], ["Sunset Lover", "Petit Biscuit"]],
    quotes: [
      ["There is no need to rush a moment that is already enough.", "Moodora Reflection"],
      ["Let stillness be something you do, not something you have to earn.", "Moodora Reflection"],
      ["Rest is part of the rhythm, too.", "Moodora Reflection"],
    ],
    activities: [
      ["📖", "Reading", "Settle somewhere comfortable and enjoy a few pages."],
      ["🌿", "Nature walk", "Take a slow walk and notice the breeze, light, and sounds."],
      ["🎧", "Listen to music", "Put on a calm track and enjoy a few unhurried minutes."],
    ],
  },
  {
    mood: "romantic",
    emoji: "💖",
    description: "Warm and tender",
    colors: ["#F472B6", "#EC4899"],
    songs: [["Perfect", "Ed Sheeran"], ["Tum Hi Ho", "Arijit Singh"], ["Thinking Out Loud", "Ed Sheeran"]],
    quotes: [
      ["Make space for the warmth you want to share.", "Moodora Reflection"],
      ["Love can be found in the thoughtful details of an ordinary day.", "Moodora Reflection"],
      ["Tenderness is a language you can offer yourself, too.", "Moodora Reflection"],
    ],
    activities: [
      ["🎧", "Romantic music", "Build a gentle playlist for a quiet evening."],
      ["✍️", "Write a letter", "Write a heartfelt note to someone you cherish—or to yourself."],
      ["🎬", "Romantic movie", "Pick a favorite love story and make a cozy movie night."],
    ],
  },
  {
    mood: "stressed",
    emoji: "😰",
    description: "Tight and overloaded",
    colors: ["#FB923C", "#F97316"],
    songs: [["Clair de Lune", "Claude Debussy"], ["River Flows in You", "Yiruma"], ["Holocene", "Bon Iver"]],
    quotes: [
      ["You can take one small step; the rest can wait for its turn.", "Moodora Reflection"],
      ["Unclench your jaw, lower your shoulders, and take a slower breath.", "Moodora Reflection"],
      ["A short pause is a useful part of moving forward.", "Moodora Reflection"],
    ],
    activities: [
      ["🧘", "Meditation", "Try a two-minute body scan and let your shoulders soften."],
      ["🌬️", "Deep breathing", "Breathe in gently, then let your exhale last a little longer."],
      ["☕", "Take a break", "Step away for a few minutes and drink some water or tea."],
    ],
  },
  {
    mood: "bored",
    emoji: "🥱",
    description: "Flat and idle",
    colors: ["#A78BFA", "#8B5CF6"],
    songs: [["Blinding Lights", "The Weeknd"], ["Shut Up and Dance", "Walk the Moon"], ["Dance Monkey", "Tones and I"]],
    quotes: [
      ["Curiosity can turn a quiet hour into a new beginning.", "Moodora Reflection"],
      ["Try a tiny detour; you may find something worth following.", "Moodora Reflection"],
      ["A new idea often starts with a small experiment.", "Moodora Reflection"],
    ],
    activities: [
      ["🎮", "Play a game", "Try a short puzzle or a cozy game for a change of pace."],
      ["🧠", "Learn something new", "Pick a topic and explore one interesting thing about it."],
      ["🎬", "Watch a movie", "Choose a film you have been meaning to see."],
    ],
  },
  {
    mood: "motivated",
    emoji: "🔥",
    description: "Driven and ready",
    colors: ["#8B5CF6", "#6366F1"],
    songs: [["Eye of the Tiger", "Survivor"], ["Stronger", "Kanye West"], ["Till I Collapse", "Eminem"]],
    quotes: [
      ["Start with the next clear step; momentum can follow.", "Moodora Reflection"],
      ["Small, steady effort gives big goals somewhere to begin.", "Moodora Reflection"],
      ["Focus on what you can move forward today.", "Moodora Reflection"],
    ],
    activities: [
      ["🎯", "Set goals", "Write down three clear priorities for the next day."],
      ["📚", "Read a book", "Spend a focused session with a book that inspires you."],
      ["💻", "Work on a project", "Choose one meaningful task and give it your attention."],
    ],
  },
];

export const MOOD_IDS = moodRows.map(({ mood }) => mood);

export const RECOMMENDATION_DATA = moodRows.map((row) => ({
  ...row,
  songs: row.songs.map(([title, artist], index) => ({
    id: `${row.mood}-song-${index + 1}`,
    title,
    artist,
    listenUrl: `https://music.youtube.com/search?q=${encodeURIComponent(`${title} ${artist}`)}`,
  })),
  quotes: row.quotes.map(([text, author], index) => ({
    id: `${row.mood}-quote-${index + 1}`,
    text,
    author,
  })),
  activities: row.activities.map(([icon, title, description], index) => ({
    id: `${row.mood}-activity-${index + 1}`,
    icon,
    title,
    description,
  })),
}));
