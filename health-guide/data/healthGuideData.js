/**
 * Health Food Guide datasets and filtering helpers migrated verbatim from js/uricAcidGuide.js.
 */

export const uricAcidRecommended = [
  { name: 'Cooked White Rice (সাদা ভাত)', serving: '1 cup cooked', calories: '~200 kcal', note: 'নিরাপদ প্রধান খাদ্য। ব্যক্তিগত পুষ্টি ও ক্যালরির প্রয়োজন অনুযায়ী পরিমাণ সামঞ্জস্য করুন।' },
  { name: 'Vegetable Khichuri (সবজি খিচুড়ি)', serving: '1 cup', calories: '~220 kcal', note: 'ব্যক্তিগত পুষ্টি ও ক্যালরির প্রয়োজন অনুযায়ী পরিমাণ সামঞ্জস্য করুন।' },
  { name: 'Cooked Red/Brown Rice (লাল ভাত)', serving: '1 cup cooked', calories: '~210 kcal', note: 'Complex carbs and fiber without raising uric acid.' },
  { name: 'Whole Wheat Flatbread (আটার রুটি)', serving: '1 medium', calories: '~100 kcal', note: 'Better alternative to refined white bread/naan.' },
  { name: 'Cooked Lentils (ডাল)', serving: '1/2-1 cup', calories: '~120 kcal', note: 'উদ্ভিজ্জ পিউরিন সাধারণত নিরাপদ। ব্যক্তিগত প্রয়োজন অনুযায়ী পরিমিত পরিমাণে গ্রহণ করুন।' },
  { name: 'Boiled Chickpeas (সিদ্ধ ছোলা)', serving: '1/2 cup', calories: '~140 kcal', note: 'উদ্ভিজ্জ প্রোটিনের ভালো উৎস। পরিমিত পরিমাণে গ্রহণ করুন।' },
  { name: 'Spinach Bhaji (শাক ভাজি)', serving: '1/2 cup', calories: '~70 kcal', note: 'Contains purines, but plant purines do not increase gout risk.' },
  { name: 'Bottle Gourd Curry (লাউয়ের তরকারি)', serving: '1 cup', calories: '~70 kcal', note: 'Most vegetables are safe. High fiber helps manage weight and insulin.' },
  { name: 'Pointed Gourd Curry (পটলের তরকারি)', serving: '1 cup', calories: '~80 kcal', note: 'Low purine and hydrating.' },
  { name: 'Snake Gourd Curry (চিচিঙ্গা তরকারি)', serving: '1 cup', calories: '~60 kcal', note: 'Highly common local vegetable, low purine.' },
  { name: 'Green Papaya Curry (পেঁপে তরকারি)', serving: '1 cup', calories: '~65 kcal', note: 'Standard green papaya curry. Safe and healthy.' },
  { name: 'Cauliflower Curry (ফুলকপির তরকারি)', serving: '1 cup', calories: '~90 kcal', note: 'High in Vitamin C, which can lower uric acid.' },
  { name: 'Cabbage Curry (বাঁধাকপির তরকারি)', serving: '1 cup', calories: '~80 kcal', note: 'Safe vegetable option, high in fiber.' },
  { name: 'Mixed Vegetable Curry (মিক্সড সবজি তরকারি)', serving: '1 cup', calories: '~110 kcal', note: 'Standard daily mixed vegetables. Excellent fiber source.' },
  { name: 'Eggplant Bhorta (বেগুন ভর্তা)', serving: '1/2 cup', calories: '~100 kcal', note: 'Low purine vegetable.' },
  { name: 'Mashed Potato (আলু ভর্তা)', serving: '1/2 cup', calories: '~130 kcal', note: 'Starchy vegetable, low in purines. Moderation for calories.' },
  { name: 'Mashed Bottle Gourd (লাউ ভর্তা)', serving: '1/2 cup', calories: '~70 kcal', note: 'Classic mashed preparation, safe for gout.' },
  { name: 'Mashed Green Papaya (পেঁপে ভর্তা)', serving: '1/2 cup', calories: '~70 kcal', note: 'Common local mashed dish. Very low purine.' },
  { name: 'Okra Bhaji (ঢেঁড়স ভাজি)', serving: '1/2 cup', calories: '~65 kcal', note: 'Low purine and high in soluble fiber.' },
  { name: 'Ridge Gourd Curry (ঝিঙের তরকারি)', serving: '1 cup', calories: '~60 kcal', note: 'Hydrating vegetable, safe for gout.' },
  { name: 'Boiled Egg (সিদ্ধ ডিম)', serving: '1 egg', calories: '~70 kcal', note: 'ডিম সাধারণত কম-পিউরিনযুক্ত প্রোটিনের উৎস হিসেবে উপযুক্ত; পরিমিত পরিমাণে গ্রহণ করুন।' },
  { name: 'Light Egg Curry (ডিমের হালকা ঝোল)', serving: '1 egg with gravy', calories: '~120 kcal', note: 'ডিম সাধারণত কম-পিউরিনযুক্ত প্রোটিনের উৎস হিসেবে উপযুক্ত; পরিমিত পরিমাণে গ্রহণ করুন।' },
  { name: 'Light Chicken Curry (মুরগির হালকা ঝোল)', serving: '1 piece', calories: '~180 kcal', note: 'মুরগির মাংস পরিমিত পরিমাণে খাওয়া যেতে পারে। উচ্চ ইউরিক অ্যাসিড বা গাউটের ক্ষেত্রে খাবারের পরিমাণ নিয়ন্ত্রণ করা গুরুত্বপূর্ণ।' },
  { name: 'Chicken with Vegetables (মুরগির সবজি তরকারি)', serving: '1 bowl', calories: '~190 kcal', note: 'মুরগির মাংস পরিমিত পরিমাণে খাওয়া যেতে পারে। উচ্চ ইউরিক অ্যাসিড বা গাউটের ক্ষেত্রে খাবারের পরিমাণ নিয়ন্ত্রণ করা গুরুত্বপূর্ণ।' },
  { name: 'Puffed Rice (মুড়ি)', serving: '1 cup', calories: '~60 kcal', note: 'Simple carbohydrate, low in purine.' },
  { name: 'Flattened Rice (চিঁড়া)', serving: '1/2 cup', calories: '~150 kcal', note: 'Safe breakfast alternative.' },
  { name: 'Guava (পেয়ারা)', serving: '1 medium', calories: '~55 kcal', note: 'Rich in vitamin C and fiber, which may aid in uric acid excretion.' },
  { name: 'Ripe Banana (পাকা কলা)', serving: '1 medium', calories: '~105 kcal', note: 'Low in purines and high in potassium.' },
  { name: 'Watermelon (তরমুজ)', serving: '1 cup diced', calories: '~46 kcal', note: 'Hydrating and safe for gout.' },
  { name: 'Ripe Papaya (পাকা পেঁপে)', serving: '1 cup cubed', calories: '~60 kcal', note: 'Rich in Vitamin C and fiber.' },
];

export const uricAcidLimit = [
  { name: 'Beef Liver Curry (কলিজা ভুনা)', serving: '1 portion (1/2 cup)', calories: '~220 kcal', action: 'Avoid', reason: 'Extremely high in purines, directly contributes to gout attacks.' },
  { name: 'Kidney Curry (গুরদা ভুনা)', serving: '1 portion', calories: '~180 kcal', action: 'Avoid', reason: 'Organ meat with very high purine levels.' },
  { name: 'Brain Curry (মগজ ভুনা)', serving: '1 portion', calories: '~250 kcal', action: 'Avoid', reason: 'Organ meat known to trigger acute gout.' },
  { name: 'Dried Fish Mash (শুটকি ভর্তা)', serving: '2 tbsp', calories: '~100 kcal', action: 'Avoid', reason: 'Dried fish has very high purine content. Known trigger for acute gout flare-ups.' },
  { name: 'Small Fish Curry (মলা মাছের চচ্চড়ি)', serving: '1/2 cup', calories: '~150 kcal', action: 'Avoid', reason: 'Small fish are often extremely high in purines.' },
  { name: 'Tiny Fish Curry (কাচকি মাছের চচ্চড়ি)', serving: '1/2 cup', calories: '~150 kcal', action: 'Avoid', reason: 'High purine small fish.' },
  { name: 'Hilsa Fish Curry (ইলিশ মাছের ঝোল)', serving: '1 piece', calories: '~220 kcal', action: 'Limit', reason: 'High purine fish. Limit during flare-ups.' },
  { name: 'Fried Pomfret (রূপচাঁদা ভাজা)', serving: '1 piece', calories: '~250 kcal', action: 'Limit', reason: 'High purine content.' },
  { name: 'Shrimp Curry (চিংড়ি ভুনা)', serving: '1 portion (4-5 pcs)', calories: '~180 kcal', action: 'Limit', reason: 'Shellfish with moderate-to-high purines.' },
  { name: 'Crab Curry (কাঁকড়া ভুনা)', serving: '1 portion', calories: '~150 kcal', action: 'Limit', reason: 'High purine shellfish.' },
  { name: 'Beef Curry (গরুর মাংস ভুনা)', serving: '2-3 pieces', calories: '~300 kcal', action: 'Limit', reason: 'Contains moderate-to-high purines. Keep portions small and infrequent.' },
  { name: 'Light Beef Curry (গরুর মাংসের ঝোল)', serving: '2-3 pieces', calories: '~280 kcal', action: 'Limit', reason: 'Red meat high in purines.' },
  { name: 'Mutton Curry (খাসির মাংসের ঝোল)', serving: '2-3 pieces', calories: '~320 kcal', action: 'Limit', reason: 'Red meat high in purines.' },
  { name: 'Mutton Rezala (খাসির রেজালা)', serving: '2-3 pieces', calories: '~350 kcal', action: 'Limit', reason: 'Heavy red meat preparation.' },
  { name: 'Mutton Biryani (খাসির কাচ্চি)', serving: '1 plate', calories: '~500+ kcal', action: 'Limit', reason: 'Contains high amounts of red meat and concentrated gravies.' },
  { name: 'Beef Tehari (গরুর তেহারি)', serving: '1 plate', calories: '~450 kcal', action: 'Limit', reason: 'High purine from beef.' },
  { name: 'Haleem (হালিম)', serving: '1 bowl', calories: '~300 kcal', action: 'Limit', reason: 'Contains heavy meats and sometimes organ meats/bones.' },
  { name: 'Beef Bone Broth (নেহারি)', serving: '1 bowl', calories: '~400 kcal', action: 'Avoid', reason: 'Bone broth and marrow are extremely high in purines.' },
  { name: 'Beef Kebab (গরুর কাবাব)', serving: '2 pieces', calories: '~250 kcal', action: 'Limit', reason: 'Concentrated red meat purines.' },
  { name: 'Mutton Kebab (খাসির কাবাব)', serving: '2 pieces', calories: '~260 kcal', action: 'Limit', reason: 'Concentrated red meat purines.' },
  { name: 'Soft Drinks (কোক/সফট ড্রিংকস)', serving: '1 glass/can', calories: '~150 kcal', action: 'Avoid', reason: 'High fructose is strongly linked to increased uric acid production.' },
  { name: 'Packaged Fruit Juice (প্যাকেট ফলের জুস)', serving: '1 glass', calories: '~120 kcal', action: 'Avoid', reason: 'High in concentrated fructose.' },
  { name: 'Energy Drinks (এনার্জি ড্রিংকস)', serving: '1 can', calories: '~110 kcal', action: 'Avoid', reason: 'Often contain high amounts of high-fructose corn syrup.' },
  { name: 'Sweet Snacks (চকলেট / ক্যান্ডি)', serving: '1 portion', calories: '~150 kcal', action: 'Avoid', reason: 'Fructose drives uric acid synthesis.' },
  { name: 'Traditional Sweets (মিষ্টি / রসগোল্লা)', serving: '1 piece', calories: '~150 kcal', action: 'Limit', reason: 'High in sugar, potential indirect risk for insulin/uric acid.' },
  { name: 'Carp Fish Curry (রুই/কাতলা মাছের ঝোল)', serving: '1 piece', calories: '~180 kcal', action: 'Limit', reason: 'Moderate purine fish. Normal portions are fine, avoid excessive intake.' },
  { name: 'Tuna Fish (টুনা মাছ)', serving: '1 portion', calories: '~180 kcal', action: 'Limit', reason: 'Moderate purine fish.' },
  { name: 'Fast Food (বার্গার / পিজ্জা)', serving: '1 portion', calories: '~300+ kcal', action: 'Avoid', reason: 'High in refined carbs and triggers metabolic syndrome, worsening gout.' },
  { name: 'Sweet Pretzel (জিলাপি)', serving: '1 piece', calories: '~150 kcal', action: 'Limit', reason: 'High sugar drives insulin resistance and uric acid.' },
  { name: 'Concentrated Meat Gravy (মাংসের ঘন ঝোল)', serving: '1/4 cup', calories: '~100 kcal', action: 'Avoid', reason: 'Highly concentrated meat purines.' },
];

export const diabetesRecommended = [
  { name: 'Cooked Red/Brown Rice (লাল ভাত)', serving: '1 cup cooked', calories: '~210 kcal', note: 'Lower glycemic index than white rice. Aids blood sugar management.' },
  { name: 'Cooked White Rice (সাদা ভাত)', serving: '1 cup cooked', calories: '~200 kcal', note: 'Can be included if portion is strictly controlled and paired with vegetables.' },
  { name: 'Whole Wheat Flatbread (আটার রুটি)', serving: '1 medium', calories: '~100 kcal', note: 'Better fiber content than white flour (maida) paratha/naan.' },
  { name: 'Vegetable Khichuri (সবজি খিচুড়ি)', serving: '1 cup', calories: '~220 kcal', note: 'If made with vegetables and dal, it has better GI than plain white rice.' },
  { name: 'Puffed/Flattened Rice (চিঁড়া / মুড়ি)', serving: '1 cup', calories: '~100 kcal', note: 'Light carbohydrate, watch portion sizes.' },
  { name: 'Cooked Lentils (ডাল)', serving: '1 cup', calories: '~120 kcal', note: 'Excellent plant protein and soluble fiber to stabilize blood sugar.' },
  { name: 'Boiled Chickpeas (ছোলা)', serving: '1/2 cup', calories: '~150 kcal', note: 'High in fiber and protein, prevents sugar spikes.' },
  { name: 'Spinach Bhaji (শাক ভাজি)', serving: '1/2 cup', calories: '~70 kcal', note: 'Non-starchy vegetable, very low carb. Use moderate oil.' },
  { name: 'Bitter Gourd Bhaji (করলা ভাজি)', serving: '1/2 cup', calories: '~60 kcal', note: 'Traditionally known to help with blood sugar control.' },
  { name: 'Bottle Gourd Curry (লাউয়ের তরকারি)', serving: '1 cup', calories: '~70 kcal', note: 'High fiber, low calorie vegetable.' },
  { name: 'Okra Bhaji (ঢেঁড়স ভাজি)', serving: '1/2 cup', calories: '~65 kcal', note: 'Soluble fiber helps slow sugar absorption.' },
  { name: 'Cauliflower Curry (ফুলকপির তরকারি)', serving: '1 cup', calories: '~90 kcal', note: 'Rich in fiber and antioxidants.' },
  { name: 'Cabbage Bhaji (বাঁধাকপি ভাজি)', serving: '1/2 cup', calories: '~60 kcal', note: 'Low-carb vegetable option.' },
  { name: 'Pointed Gourd Curry (পটলের তরকারি)', serving: '1 cup', calories: '~80 kcal', note: 'Low GI vegetable.' },
  { name: 'Ridge Gourd Curry (ঝিঙে তরকারি)', serving: '1 cup', calories: '~60 kcal', note: 'Very low calorie and hydrating.' },
  { name: 'Mixed Vegetable Curry (মিক্সড সবজি তরকারি)', serving: '1 cup', calories: '~110 kcal', note: 'Fills you up without raising blood sugar.' },
  { name: 'Carp Fish Curry (রুই/কাতলার ঝোল)', serving: '1 piece', calories: '~150 kcal', note: 'Healthy protein. Light curry is best.' },
  { name: 'Small Fish Curry (ছোট মাছের তরকারি)', serving: '1/2 cup', calories: '~140 kcal', note: 'Good source of protein and calcium.' },
  { name: 'Light Chicken Curry (মুরগির ঝোল)', serving: '1 piece', calories: '~180 kcal', note: 'Lean protein without added carbohydrates. Prefer skinless.' },
  { name: 'Chicken Kosha (মুরগি কষা)', serving: '1 piece', calories: '~200 kcal', note: 'Protein source, but be mindful of the oil used.' },
  { name: 'Boiled Egg (সিদ্ধ ডিম)', serving: '1 egg', calories: '~70 kcal', note: 'High-quality protein, keeps you full.' },
  { name: 'Egg Curry (ডিমের ঝোল)', serving: '1 egg', calories: '~120 kcal', note: 'Good protein, avoid eating too much of the potato in the curry.' },
  { name: 'Sour Yogurt (টক দই)', serving: '1/2 cup', calories: '~60 kcal', note: 'Probiotics and protein. Avoid sweetened (misti) versions.' },
  { name: 'Guava (পেয়ারা)', serving: '1 medium', calories: '~45 kcal', note: 'Low glycemic index fruit rich in fiber.' },
  { name: 'Ripe Papaya (পাকা পেঁপে)', serving: '1 bowl', calories: '~60 kcal', note: 'Moderate GI, portion control is key.' },
  { name: 'Apple (আপেল)', serving: '1 medium', calories: '~95 kcal', note: 'Contains pectin fiber to slow sugar release.' },
  { name: 'Local Berries (আমলকী/জাম)', serving: '1/2 cup', calories: '~40 kcal', note: 'Low sugar fruit option.' },
  { name: 'Almonds (কাঠবাদাম)', serving: '10-15 pieces', calories: '~100 kcal', note: 'Healthy fats and magnesium for insulin sensitivity.' },
  { name: 'Peanuts (চিনা বাদাম)', serving: '2 tbsp', calories: '~110 kcal', note: 'Helps improve insulin sensitivity.' },
  { name: 'Lemon Water (লেবুর শরবত)', serving: '1 glass', calories: '~5 kcal', note: 'Refreshing drink. Do not add sugar.' },
];

export const diabetesLimit = [
  { name: 'Extra White Rice (বেশি পরিমাণ সাদা ভাত)', serving: '2+ cups', calories: '~400+ kcal', action: 'Limit', reason: 'High glycemic index. Large portions cause rapid sugar spikes.' },
  { name: 'Polao (পোলাও)', serving: '1 plate', calories: '~400 kcal', action: 'Limit', reason: 'High in refined carbs and fats. Keep portions very small.' },
  { name: 'Biryani (বিরিয়ানি)', serving: '1 plate', calories: '~500+ kcal', action: 'Limit', reason: 'High calorie, high fat, and high carb. Spikes blood sugar.' },
  { name: 'Beef Tehari (তেহারি)', serving: '1 plate', calories: '~450 kcal', action: 'Limit', reason: 'High in carbohydrates and fats.' },
  { name: 'Paratha (পরোটা)', serving: '1 piece', calories: '~250 kcal', action: 'Limit', reason: 'Refined flour (maida) and oil spikes blood sugar quickly. Use Atta Roti instead.' },
  { name: 'Naan Bread (নান রুটি)', serving: '1 piece', calories: '~250 kcal', action: 'Limit', reason: 'Made with maida, raises blood glucose quickly.' },
  { name: 'Fried Puffed Bread (লুচি / পুরি)', serving: '2 pieces', calories: '~200 kcal', action: 'Avoid', reason: 'Deep fried maida is terrible for insulin resistance.' },
  { name: 'Mashed Potato (আলু ভর্তা)', serving: '1/2 cup', calories: '~130 kcal', action: 'Limit', reason: 'High starchy carbohydrate, raises blood sugar.' },
  { name: 'Potato Curry (আলুর দম)', serving: '1/2 cup', calories: '~150 kcal', action: 'Limit', reason: 'High in starch. Watch portions.' },
  { name: 'Sweet Yogurt (মিষ্টি দই)', serving: '1 small cup', calories: '~150 kcal', action: 'Avoid', reason: 'Contains very high amounts of added sugar.' },
  { name: 'Traditional Sweets (রসগোল্লা / সন্দেশ)', serving: '1 piece', calories: '~150 kcal', action: 'Avoid', reason: 'Extremely high in refined sugar.' },
  { name: 'Sweet Pretzel (জিলাপি)', serving: '1 piece', calories: '~150 kcal', action: 'Avoid', reason: 'Deep fried and soaked in sugar syrup.' },
  { name: 'Dark Sweets (চমচম / কালো জাম)', serving: '1 piece', calories: '~180 kcal', action: 'Avoid', reason: 'Very high sugar content.' },
  { name: 'Rice Pudding (পায়েস / ফিরনি)', serving: '1 bowl', calories: '~250 kcal', action: 'Avoid', reason: 'Contains significant added sugars and refined rice.' },
  { name: 'Soft Drinks (সফট ড্রিংকস)', serving: '1 glass', calories: '~120 kcal', action: 'Avoid', reason: 'Liquid sugar rapidly spikes blood glucose levels.' },
  { name: 'Fruit Juice (ফলের জুস)', serving: '1 glass', calories: '~110 kcal', action: 'Limit', reason: 'Lacks the fiber of whole fruit, causing faster sugar spikes.' },
  { name: 'Samosa (সিঙ্গারা / সমুচা)', serving: '1 piece', calories: '~150 kcal', action: 'Limit', reason: 'High in refined carbs and unhealthy fats, promoting insulin resistance.' },
  { name: 'Biscuits (বিস্কুট / টোস্ট)', serving: '2-3 pieces', calories: '~100 kcal', action: 'Limit', reason: 'Often made with refined flour and added sugar.' },
  { name: 'Cake (কেক / পেস্ট্রি)', serving: '1 slice', calories: '~250 kcal', action: 'Avoid', reason: 'High in sugar and saturated/trans fats.' },
  { name: 'Ice Cream (আইসক্রিম)', serving: '1/2 cup', calories: '~140 kcal', action: 'Avoid', reason: 'High in sugar and fat.' },
  { name: 'Sugar (চিনি / গুড়)', serving: '1 tbsp', calories: '~60 kcal', action: 'Avoid', reason: 'Empty calories that immediately spike blood sugar.' },
  { name: 'Honey (মধু)', serving: '1 tbsp', calories: '~60 kcal', action: 'Limit', reason: 'Still simple sugars. Treat them similarly to white sugar.' },
  { name: 'Ripe Mango (পাকা আম)', serving: '1 medium', calories: '~150 kcal', action: 'Limit', reason: 'High natural sugar content. Eat in small portions.' },
  { name: 'Grapes (আঙুর / লিচু)', serving: '1 cup / 5-6 pcs', calories: '~100 kcal', action: 'Limit', reason: 'Can quickly raise blood sugar due to high natural sugar density.' },
  { name: 'Very Ripe Banana (বেশি পাকা কলা)', serving: '1 medium', calories: '~105 kcal', action: 'Limit', reason: 'As bananas ripen, their starch turns to sugar.' },
  { name: 'Dates (খেজুর)', serving: '2-3 pieces', calories: '~60 kcal', action: 'Limit', reason: 'Concentrated natural sugars.' },
  { name: 'Fast Food (বার্গার / পিজ্জা)', serving: '1 portion', calories: '~300+ kcal', action: 'Limit', reason: 'Refined buns/crusts and unhealthy fats worsen insulin resistance.' },
  { name: 'Processed Meat (সসেজ)', serving: '1-2 pieces', calories: '~150 kcal', action: 'Limit', reason: 'High in sodium and unhealthy fats.' },
  { name: 'Noodles (নুডলস / পাস্তা)', serving: '1 plate', calories: '~250 kcal', action: 'Limit', reason: 'High carbohydrate content. Choose whole wheat if possible.' },
  { name: 'Sweetened Tea (চিনি যুক্ত চা)', serving: '1 cup', calories: '~40 kcal', action: 'Avoid', reason: 'Drinking tea with sugar multiple times a day spikes glucose.' },
];

export const cholesterolRecommended = [
  { name: 'Cooked Red/Brown Rice (লাল ভাত)', serving: '1 cup cooked', calories: '~210 kcal', note: 'Whole grain alternative with more fiber than white rice.' },
  { name: 'Whole Wheat Flatbread (আটার রুটি)', serving: '1 medium', calories: '~100 kcal', note: 'Provides complex carbs and fiber.' },
  { name: 'Oats (ওটস)', serving: '1 cup cooked', calories: '~150 kcal', note: 'Rich in soluble fiber which binds to cholesterol and removes it.' },
  { name: 'Cooked Lentils (ডাল)', serving: '1 cup', calories: '~120 kcal', note: 'High in fiber and plant protein.' },
  { name: 'Boiled Chickpeas (সিদ্ধ ছোলা)', serving: '1/2 cup', calories: '~140 kcal', note: 'Excellent source of soluble fiber.' },
  { name: 'Light Fish Curry (হালকা মাছের ঝোল)', serving: '1 piece', calories: '~150 kcal', note: 'Provides heart-healthy omega-3. Use moderate oil.' },
  { name: 'Steamed Hilsa (ভাপা ইলিশ)', serving: '1 piece', calories: '~200 kcal', note: 'Rich in omega-3. Baking/steaming is better than frying.' },
  { name: 'Chicken Curry (মুরগির ঝোল)', serving: '1 piece', calories: '~180 kcal', note: 'Lean protein source. Removing skin reduces saturated fat.' },
  { name: 'Spinach Bhaji (শাক ভাজি)', serving: '1/2 cup', calories: '~70 kcal', note: 'Antioxidants protect arterial walls. Cook with minimal oil.' },
  { name: 'Eggplant Bhorta (বেগুন ভর্তা)', serving: '1/2 cup', calories: '~80 kcal', note: 'Good source of soluble fiber. Use mustard oil instead of deep frying.' },
  { name: 'Okra Bhaji (ঢেঁড়স ভাজি)', serving: '1/2 cup', calories: '~65 kcal', note: 'Contains mucilage, a soluble fiber that lowers cholesterol.' },
  { name: 'Bottle Gourd Curry (লাউয়ের তরকারি)', serving: '1 cup', calories: '~70 kcal', note: 'Low calorie, good for heart health.' },
  { name: 'Pointed Gourd Curry (পটলের তরকারি)', serving: '1 cup', calories: '~80 kcal', note: 'Healthy vegetable option.' },
  { name: 'Cauliflower Curry (ফুলকপির তরকারি)', serving: '1 cup', calories: '~90 kcal', note: 'High in fiber.' },
  { name: 'Mixed Vegetable Curry (মিক্সড সবজি তরকারি)', serving: '1 cup', calories: '~110 kcal', note: 'High in fiber and nutrients.' },
  { name: 'Tomato Salad (টমেটো সালাদ)', serving: '1/2 cup', calories: '~25 kcal', note: 'Rich in lycopene, good for heart health.' },
  { name: 'Garlic (রসুন)', serving: '1-2 cloves', calories: '~10 kcal', note: 'May modestly lower cholesterol and blood pressure. Use in curries.' },
  { name: 'Sour Yogurt (টক দই)', serving: '1/2 cup', calories: '~60 kcal', note: 'Healthy dairy option compared to full-fat sweet yogurt.' },
  { name: 'Apple (আপেল)', serving: '1 medium', calories: '~95 kcal', note: 'High in pectin, a type of soluble fiber that lowers LDL.' },
  { name: 'Orange (কমলা / মাল্টা)', serving: '1 medium', calories: '~60 kcal', note: 'Rich in pectin and Vitamin C.' },
  { name: 'Guava (পেয়ারা)', serving: '1 medium', calories: '~45 kcal', note: 'High fiber fruit.' },
  { name: 'Local Berries (আমলকী/জাম)', serving: '1/2 cup', calories: '~40 kcal', note: 'High in antioxidants and fiber.' },
  { name: 'Almonds (কাঠবাদাম)', serving: '10-15 pieces', calories: '~100 kcal', note: 'Contains healthy unsaturated fats. Keep portions small.' },
  { name: 'Walnuts (আখরোট)', serving: '4-5 whole', calories: '~130 kcal', note: 'High in plant-based omega-3s.' },
  { name: 'Cooking Oil (সরিষার তেল / অলিভ অয়েল)', serving: '1 tbsp', calories: '~120 kcal', note: 'Use healthy oils for cooking instead of butter/ghee/palm oil.' },
  { name: 'Basil Seeds (তোকমা / ইসবগুল)', serving: '1 tbsp', calories: '~15 kcal', note: 'Concentrated source of soluble fiber.' },
  { name: 'Green Tea (গ্রিন টি)', serving: '1 cup', calories: '0 kcal', note: 'Antioxidants may help lower total cholesterol.' },
  { name: 'Boiled Egg (সিদ্ধ ডিম)', serving: '1 egg', calories: '~70 kcal', note: 'Dietary cholesterol in eggs is okay in moderation (3-4 a week).' },
  { name: 'Puffed/Flattened Rice (চিঁড়া / মুড়ি)', serving: '1 cup', calories: '~100 kcal', note: 'Fat-free carbohydrate option.' },
  { name: 'Low-Fat Milk (কম ননীযুক্ত দুধ)', serving: '1 glass', calories: '~105 kcal', note: 'Better alternative to full-fat dairy.' },
];

export const cholesterolLimit = [
  { name: 'Beef Curry (গরুর মাংস ভুনা)', serving: '2-3 pieces', calories: '~320 kcal', action: 'Limit', reason: 'High in saturated fat which raises LDL (bad) cholesterol.' },
  { name: 'Beef Tehari (গরুর তেহারি)', serving: '1 plate', calories: '~450 kcal', action: 'Limit', reason: 'Cooked with beef fat and heavy oil.' },
  { name: 'Mutton Curry (খাসির মাংসের ঝোল)', serving: '2-3 pieces', calories: '~350 kcal', action: 'Limit', reason: 'High in saturated fat.' },
  { name: 'Mutton Biryani (খাসির বিরিয়ানি)', serving: '1 plate', calories: '~550 kcal', action: 'Limit', reason: 'Heavy ghee and fatty meats.' },
  { name: 'Fried Chicken (মুরগি ভাজা)', serving: '1 piece', calories: '~250 kcal', action: 'Avoid', reason: 'Very high in saturated fat. Avoid deep frying and skin-on.' },
  { name: 'Fried Fish (মাছ ভাজা)', serving: '1 piece', calories: '~220 kcal', action: 'Limit', reason: 'Frying in oil adds significant saturated fat compared to curries.' },
  { name: 'Beef Liver Curry (কলিজা ভুনা)', serving: '1 portion', calories: '~250 kcal', action: 'Limit', reason: 'Very high in dietary cholesterol. Moderation advised.' },
  { name: 'Brain Curry (মগজ ভুনা)', serving: '1 portion', calories: '~250 kcal', action: 'Limit', reason: 'Extremely high in dietary cholesterol.' },
  { name: 'Clarified Butter (ঘি)', serving: '1 tbsp', calories: '~115 kcal', action: 'Limit', reason: 'Concentrated source of saturated fat. Use very sparingly.' },
  { name: 'Butter (মাখন)', serving: '1 tbsp', calories: '~100 kcal', action: 'Limit', reason: 'High in saturated fat which raises LDL.' },
  { name: 'Margarine (ডালডা)', serving: '1 tbsp', calories: '~100 kcal', action: 'Avoid', reason: 'Contains trans fats (partially hydrogenated oils) which are very bad for heart health.' },
  { name: 'Paratha (পরোটা)', serving: '1 piece', calories: '~250 kcal', action: 'Limit', reason: 'Usually cooked with lots of oil or ghee.' },
  { name: 'Fried Puffed Bread (লুচি / পুরি)', serving: '2 pieces', calories: '~200 kcal', action: 'Avoid', reason: 'Deep fried in oil/dalda.' },
  { name: 'Samosa (সিঙ্গারা / সমুচা)', serving: '1 portion', calories: '~200+ kcal', action: 'Avoid', reason: 'Often cooked in reused unhealthy oils containing trans fats.' },
  { name: 'Deep Fried Snacks (পেঁয়াজু / বেগুনি)', serving: '2-3 pieces', calories: '~180 kcal', action: 'Limit', reason: 'Deep fried snacks add unnecessary fats.' },
  { name: 'Full-Fat Milk (পূর্ণ ননীযুক্ত দুধ)', serving: '1 glass', calories: '~150 kcal', action: 'Limit', reason: 'Contains saturated fat. Choose skim or low-fat options instead.' },
  { name: 'Sweet Yogurt (মিষ্টি দই)', serving: '1 cup', calories: '~150 kcal', action: 'Limit', reason: 'High fat and high sugar.' },
  { name: 'Traditional Sweets (মিষ্টি / রসগোল্লা)', serving: '1 piece', calories: '~150 kcal', action: 'Limit', reason: 'Excess sugar can lower HDL (good) cholesterol and raise triglycerides.' },
  { name: 'Rice Pudding (পায়েস / ফিরনি)', serving: '1 bowl', calories: '~250 kcal', action: 'Limit', reason: 'Contains full-fat milk and high sugar.' },
  { name: 'Ice Cream (আইসক্রিম)', serving: '1/2 cup', calories: '~140 kcal', action: 'Limit', reason: 'High in saturated fat and sugar.' },
  { name: 'Biscuits (প্যাকেটজাত বিস্কুট)', serving: '1 portion', calories: '~200+ kcal', action: 'Avoid', reason: 'Often contain trans fats and high saturated fat.' },
  { name: 'Pastry (পেস্ট্রি / প্যাটিস)', serving: '1 piece', calories: '~250 kcal', action: 'Avoid', reason: 'Made with large amounts of butter/shortening or dalda.' },
  { name: 'Fast Food (বার্গার / পিজ্জা)', serving: '1 portion', calories: '~300+ kcal', action: 'Limit', reason: 'High in saturated fats from meat and cheese.' },
  { name: 'Processed Meat (সসেজ / নাগেট)', serving: '1-2 pieces', calories: '~150 kcal', action: 'Avoid', reason: 'High in saturated fat, sodium, and preservatives.' },
  { name: 'Potato Chips (চিপস)', serving: '1 packet', calories: '~150 kcal', action: 'Avoid', reason: 'High in unhealthy fats and sodium.' },
  { name: 'Soft Drinks (সফট ড্রিংকস)', serving: '1 glass', calories: '~120 kcal', action: 'Limit', reason: 'Added sugars are linked to higher triglycerides.' },
  { name: 'Tea Creamer (চা/কফির ক্রিমার)', serving: '1 tbsp', calories: '~20 kcal', action: 'Avoid', reason: 'Often contain trans fats and saturated fats.' },
  { name: 'Mayonnaise (মেয়োনিজ)', serving: '1 tbsp', calories: '~90 kcal', action: 'Limit', reason: 'Calorie dense and contains saturated fats depending on the oil used.' },
  { name: 'Coconut Oil (নারিকেল তেল)', serving: '1 tbsp', calories: '~117 kcal', action: 'Limit', reason: 'High in saturated fat.' },
  { name: 'Palm Oil (পাম অয়েল)', serving: '1 tbsp', calories: '~120 kcal', action: 'Limit', reason: 'High in saturated fat compared to mustard/olive oil.' },
];

export const HEALTH_GUIDE_CONDITIONS = [
  { id: 'uric-acid', icon: '\u{1F9B4}', title: 'Uric Acid / Gout' },
  { id: 'diabetes', icon: '\u{1FA78}', title: 'Diabetes' },
  { id: 'cholesterol', icon: '\u{1FAC0}', title: 'High Cholesterol' },
];

export const HEALTH_GUIDE_CONDITION_TITLES = {
  'uric-acid': 'Uric Acid / Gout',
  diabetes: 'Diabetes',
  cholesterol: 'High Cholesterol',
};

export function getHealthGuideItems(conditionId, categoryType) {
  if (conditionId === 'uric-acid') {
    return categoryType === 'recommended' ? uricAcidRecommended : uricAcidLimit;
  }
  if (conditionId === 'diabetes') {
    return categoryType === 'recommended' ? diabetesRecommended : diabetesLimit;
  }
  if (conditionId === 'cholesterol') {
    return categoryType === 'recommended' ? cholesterolRecommended : cholesterolLimit;
  }
  return [];
}

/**
 * Matches js/uricAcidGuide.js renderHealthGuideList() filtering & Bengali/English aliases.
 */
export function filterHealthGuideItems(items, rawQuery = '') {
  const query = String(rawQuery || '').toLowerCase().trim();
  if (!query) return items;

  return items.filter((item) => {
    const name = item.name.toLowerCase();
    const note = (item.note || item.reason || '').toLowerCase();
    if (name.includes(query) || note.includes(query)) return true;
    if (query === 'roti' && (name.includes('flatbread') || name.includes('রুটি'))) return true;
    if (query === 'dal' && (name.includes('lentils') || name.includes('ডাল'))) return true;
    if (query === 'egg' && (name.includes('dim') || name.includes('ডিম'))) return true;
    return false;
  });
}
