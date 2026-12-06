import { API_CONFIG, serviceUrl } from "./apiConfig.js";
import { normalizeLanguage } from "./languageConfig.js";

const SAMPLE_QUOTES = {
  happy: [
    "Let today's small joys take up all the room they need.",
    "Your laughter is proof that light can find its way back.",
    "Celebrate the good without asking it to last forever.",
    "A bright moment becomes brighter when you notice it.",
    "Joy is not a finish line; it is a way of walking.",
    "Carry this warmth gently into whatever comes next.",
    "You are allowed to feel good without explaining why.",
    "The ordinary can sparkle when you meet it with wonder.",
    "Make a little room for delight, then let it surprise you.",
    "This happiness belongs to you. Let yourself have it.",
  ],
  sad: [
    "You do not have to hurry through a feeling to heal.",
    "Even a quiet day is still a day you made it through.",
    "Rest is a brave answer when your heart feels heavy.",
    "There is room for the ache and for hope beside it.",
    "A soft beginning still counts as a beginning.",
    "You deserve kindness most on the days you doubt it.",
    "Let someone sit with you; you do not need perfect words.",
    "The weather inside you can change, one breath at a time.",
    "Your story has chapters beyond the one that hurts.",
    "For now, getting through this moment is enough.",
  ],
  angry: [
    "Pause long enough to choose what your strength protects.",
    "A slower breath can make space for a wiser reply.",
    "You can honor the feeling without letting it steer.",
    "Your power is clearest when it is guided by purpose.",
    "Step back, soften your shoulders, and begin again.",
    "Patience is strength with room to think.",
    "You are allowed to take a moment before you respond.",
    "Not every spark needs to become a fire.",
    "Let the first wave pass before you choose your next move.",
    "Calm does not erase your truth; it helps you speak it.",
  ],
  relaxed: [
    "Nothing needs to be solved in this one quiet breath.",
    "Let the day move around you while you stay here.",
    "Peace grows when you stop asking this moment to be more.",
    "Your shoulders can put down what your mind is carrying.",
    "Slow is a beautiful speed when you are finding yourself.",
    "Notice the space between one thought and the next.",
    "You can be still and still be moving forward.",
    "Let ease be something you practice, not something you earn.",
    "The present is a soft place to set your attention.",
    "Breathe in enough. Breathe out what can wait.",
  ],
  romantic: [
    "Love grows where two people make room to be real.",
    "The smallest acts of care can say the most.",
    "Let affection feel like warmth, never a question of worth.",
    "A thoughtful pause can be its own kind of love.",
    "Closeness begins with listening all the way through.",
    "Choose the kind of love that lets both hearts breathe.",
    "Tenderness is strength offered without keeping score.",
    "Make a home in the moments you share with care.",
    "Love is a practice of noticing and showing up again.",
    "You deserve a connection that feels safe to grow in.",
  ],
  stressed: [
    "You only need to take the next manageable step.",
    "A pause is productive when it helps you return with care.",
    "Separate what is urgent from what is simply loud.",
    "You are a person, not a list of things to finish.",
    "Let one clear breath be the start of a softer plan.",
    "Progress can be small and still be real.",
    "You do not have to carry tomorrow in this moment.",
    "Begin with what you can influence; release the rest.",
    "Give yourself the same patience you give your work.",
    "One thing at a time is a strong way forward.",
  ],
  bored: [
    "Follow one curious thought and see what it opens.",
    "A new question can turn a familiar day sideways.",
    "Make something imperfect just to see what happens.",
    "Try the tiny adventure hiding inside your routine.",
    "Curiosity is a door; you get to choose what is behind it.",
    "Change one small detail and meet the day again.",
    "Play is not wasted time; it is how ideas stretch.",
    "Look closer. The ordinary has more going on than it admits.",
    "You do not need a grand plan to start exploring.",
    "Let a random idea be interesting before it has to be useful.",
  ],
  motivated: [
    "Keep the promise you made to your future self today.",
    "Consistency turns a small effort into a direction.",
    "Start before you feel ready; clarity can meet you there.",
    "Discipline is choosing what matters more than what is easy.",
    "Make the next step so clear that you can begin now.",
    "Your pace is allowed to be steady instead of spectacular.",
    "Every focused minute is a vote for the life you want.",
    "Finish one meaningful thing, then build from there.",
    "The goal is not flawless effort; it is returning to it.",
    "You have made it through every beginning you once feared.",
  ],
};

const HINDI_SAMPLE_QUOTES = {
  happy: [
    "आज की छोटी खुशियों को पूरी जगह दें।",
    "आपकी हँसी बताती है कि रोशनी फिर लौट सकती है।",
    "अच्छे पलों का आनंद लें, उन्हें हमेशा रहने की शर्त न दें।",
    "जब आप ध्यान देते हैं, तो एक उजला पल और चमक उठता है।",
    "खुशी मंज़िल नहीं, आगे बढ़ने का एक सुंदर तरीका है।",
    "इस गर्माहट को सहेजकर अगले पल तक ले जाएँ।",
    "अच्छा महसूस करने के लिए आपको कोई वजह बताने की ज़रूरत नहीं।",
    "आश्चर्य से देखें, तो साधारण दिन भी चमकने लगता है।",
    "खुशी के लिए थोड़ी जगह बनाएँ और उसे आने दें।",
    "यह खुशी आपकी है—इसे खुलकर महसूस करें।",
  ],
  sad: [
    "ठीक होने के लिए किसी भावना को जल्दी पार करना ज़रूरी नहीं।",
    "एक शांत दिन भी ऐसा दिन है जिसे आपने पार किया।",
    "जब मन भारी हो, आराम करना भी बहादुरी है।",
    "दर्द के साथ उम्मीद के लिए भी जगह है।",
    "एक नरम शुरुआत भी शुरुआत ही होती है।",
    "जिन दिनों आप खुद पर शक करें, उन्हीं दिनों दया सबसे ज़रूरी है।",
    "किसी को अपने पास बैठने दें—आपको सही शब्द ढूँढ़ने की ज़रूरत नहीं।",
    "एक साँस के साथ मन का मौसम भी बदल सकता है।",
    "आपकी कहानी में उस अध्याय के बाद भी बहुत कुछ है।",
    "अभी के लिए, इस पल तक पहुँचना ही काफी है।",
  ],
  angry: [
    "रुककर सोचें कि आपकी ताकत किस चीज़ की रक्षा करना चाहती है।",
    "एक धीमी साँस समझदारी भरे जवाब के लिए जगह बनाती है।",
    "आप अपनी भावना को मान सकते हैं, बिना उसे दिशा देने दिए।",
    "उद्देश्य से जुड़ने पर आपकी ताकत सबसे साफ़ दिखती है।",
    "पीछे हटें, कंधे ढीले करें और फिर से शुरुआत करें।",
    "धैर्य वह ताकत है जिसमें सोचने की जगह होती है।",
    "जवाब देने से पहले एक पल लेना आपका अधिकार है।",
    "हर चिंगारी को आग बनना ज़रूरी नहीं।",
    "अगला कदम चुनने से पहले पहली लहर को गुजरने दें।",
    "शांति आपकी सच्चाई नहीं मिटाती; उसे बेहतर ढंग से कहने में मदद करती है।",
  ],
  relaxed: [
    "इस शांत साँस में कुछ भी सुलझाना ज़रूरी नहीं।",
    "दिन को अपने आसपास बहने दें और आप इस पल में रहें।",
    "जब आप इस पल को बदलने की ज़िद छोड़ते हैं, शांति बढ़ती है।",
    "आपके कंधे वह बोझ रख सकते हैं जो मन उठाए हुए है।",
    "खुद को खोजते समय धीमी चाल भी सुंदर होती है।",
    "एक विचार और दूसरे विचार के बीच की जगह महसूस करें।",
    "आप स्थिर रहकर भी आगे बढ़ सकते हैं।",
    "सुकून अभ्यास से आता है, इसे कमाना नहीं पड़ता।",
    "वर्तमान पल आपके ध्यान के लिए एक नरम जगह है।",
    "जितनी साँस चाहिए लें, जो इंतज़ार कर सकता है उसे छोड़ दें।",
  ],
  romantic: [
    "प्यार वहाँ बढ़ता है जहाँ दोनों को सच्चा रहने की जगह मिले।",
    "देखभाल के छोटे काम भी बहुत कुछ कह जाते हैं।",
    "प्यार को गर्माहट जैसा महसूस होने दें, अपनी कीमत का सवाल नहीं।",
    "सोच-समझकर लिया गया विराम भी प्यार की भाषा है।",
    "पूरी बात सुनने से ही नज़दीकी शुरू होती है।",
    "ऐसा प्यार चुनें जिसमें दोनों दिल खुलकर साँस ले सकें।",
    "कोमलता वह ताकत है जो बिना हिसाब रखे साथ देती है।",
    "देखभाल से बाँटे गए पलों में अपना घर बनाएँ।",
    "प्यार ध्यान देने और फिर से साथ निभाने का अभ्यास है।",
    "आप ऐसे रिश्ते के हकदार हैं जिसमें सुरक्षित होकर बढ़ सकें।",
  ],
  stressed: [
    "आपको बस अगला आसान कदम उठाना है।",
    "अगर विराम आपको स्नेह के साथ लौटने में मदद करे, तो वह भी प्रगति है।",
    "जो ज़रूरी है, उसे उस चीज़ से अलग करें जो बस शोर कर रही है।",
    "आप इंसान हैं, कामों की सूची नहीं।",
    "एक साफ़ साँस नरम योजना की शुरुआत हो सकती है।",
    "छोटी प्रगति भी सच्ची प्रगति है।",
    "इस पल में आपको आने वाले कल का बोझ उठाने की ज़रूरत नहीं।",
    "जिस पर आपका असर है उससे शुरू करें, बाकी को जाने दें।",
    "अपने काम के साथ खुद को भी उतना ही धैर्य दें।",
    "एक समय में एक काम करना आगे बढ़ने का मजबूत तरीका है।",
  ],
  bored: [
    "एक जिज्ञासु विचार के पीछे चलें और देखें वह कहाँ ले जाता है।",
    "एक नया सवाल साधारण दिन को नया मोड़ दे सकता है।",
    "कुछ अधूरा बनाएँ—सिर्फ़ यह देखने के लिए कि क्या होता है।",
    "अपनी दिनचर्या में छिपे छोटे रोमांच को आज़माएँ।",
    "जिज्ञासा एक दरवाज़ा है; उसके पीछे क्या है, आप चुन सकते हैं।",
    "एक छोटी चीज़ बदलें और दिन को नए सिरे से देखें।",
    "खेलना समय की बर्बादी नहीं; विचारों को फैलने का मौका है।",
    "ज़रा ध्यान से देखें—साधारण में भी बहुत कुछ चल रहा है।",
    "खोज शुरू करने के लिए बड़ी योजना की ज़रूरत नहीं।",
    "किसी नए विचार को उपयोगी होने से पहले दिलचस्प होने दें।",
  ],
  motivated: [
    "आज अपने आने वाले कल से किया वादा निभाएँ।",
    "नियमित छोटा प्रयास आपको एक दिशा देता है।",
    "तैयार महसूस होने से पहले शुरू करें; स्पष्टता रास्ते में मिल सकती है।",
    "अनुशासन है आसान चीज़ से ज़्यादा ज़रूरी चीज़ को चुनना।",
    "अगला कदम इतना साफ़ रखें कि अभी शुरू कर सकें।",
    "आपकी गति स्थिर हो सकती है; उसे असाधारण होना ज़रूरी नहीं।",
    "ध्यान से बिताया हर मिनट आपके मनचाहे जीवन की ओर एक कदम है।",
    "एक अर्थपूर्ण काम पूरा करें, फिर आगे बढ़ें।",
    "लक्ष्य बेदाग़ कोशिश नहीं, बल्कि उस पर लौटते रहना है।",
    "आप हर उस शुरुआत से आगे आए हैं जिससे कभी डरते थे।",
  ],
};

const SAMPLE_QUOTES_BY_LANGUAGE = { en: SAMPLE_QUOTES, hi: HINDI_SAMPLE_QUOTES };

export const MOOD_QUOTES_BY_LANGUAGE = Object.fromEntries(
  Object.entries(SAMPLE_QUOTES_BY_LANGUAGE).map(([language, moodQuotes]) => [
    language,
    Object.fromEntries(Object.entries(moodQuotes).map(([mood, quotes]) => [
      mood,
      quotes.map((text, index) => ({
        id: language === "en" ? `quote-${mood}-${index + 1}` : `quote-${language}-${mood}-${index + 1}`,
        mood,
        language,
        text,
        author: "Moodora",
        isMock: true,
      })),
    ])),
  ]),
);

export const MOOD_QUOTES = MOOD_QUOTES_BY_LANGUAGE.en;

export async function getQuotesByMood(mood, language = "en") {
  const normalizedMood = typeof mood === "string" ? mood.trim().toLowerCase() : "";
  if (!normalizedMood) return [];
  const normalizedLanguage = normalizeLanguage(language);
  if (!API_CONFIG.quotesBaseUrl) return MOOD_QUOTES_BY_LANGUAGE[normalizedLanguage][normalizedMood] || [];

  // Configure VITE_QUOTES_API_URL when an external quotes provider is available.
  const endpoint = serviceUrl(API_CONFIG.quotesBaseUrl, `moods/${encodeURIComponent(normalizedMood)}/quotes`);
  const url = `${endpoint}?language=${encodeURIComponent(normalizedLanguage)}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Quotes service request failed (HTTP ${response.status}).`);
  const payload = await response.json();
  if (!Array.isArray(payload.quotes)) throw new Error("Quotes service returned an invalid quotes list.");
  return payload.quotes;
}
