export const foodDatabase = [
    // 1. STAPLES
    { id: 'f1', name: 'Plain Rice (\u09AD\u09BE\u09A4)', category: 'Rice', caloriesPer100g: 130, servingSize: '100-150g', description: 'Staple white rice, cooked' },
    { id: 'f2', name: 'Brown Rice (\u09B2\u09BE\u09B2 \u099A\u09BE\u09B2\u09C7\u09B0 \u09AD\u09BE\u09A4)', category: 'Rice', caloriesPer100g: 111, servingSize: '100-150g', description: 'Whole grain rice, cooked' },
    { id: 'f4', name: 'Flattened Rice (\u099A\u09BF\u0981\u09DC\u09BE)', category: 'Rice', caloriesPer100g: 346, servingSize: '30-40g', description: 'Dry beaten rice' },
    { id: 'f5', name: 'Puffed Rice (\u09AE\u09C1\u09DC\u09BF)', category: 'Rice', caloriesPer100g: 402, servingSize: '1 cup', description: 'Puffed rice snack' },
    { id: 'f3', name: 'Whole Wheat Roti (\u09B0\u09C1\u099F\u09BF)', category: 'Bread', caloriesPer100g: 297, servingSize: '1 piece', description: 'Flatbread made from whole wheat' },
    { id: 'f54', name: 'Paratha (\u09AA\u09B0\u09CB\u099F\u09BE)', category: 'Bread', caloriesPer100g: 320, servingSize: '1 piece', description: 'Flaky pan-fried flatbread' },
    { id: 'f55', name: 'Naan Bread (\u09A8\u09BE\u09A8 \u09B0\u09C1\u099F\u09BF)', category: 'Bread', caloriesPer100g: 290, servingSize: '1 piece', description: 'Oven-baked flatbread' },
    { id: 'f53', name: 'Polao (\u09AA\u09CB\u09B2\u09BE\u0993)', category: 'Rice', caloriesPer100g: 180, servingSize: '150g', description: 'Aromatic seasoned rice' },
    { id: 'f52', name: 'Vegetable Khichuri (\u09B8\u09AC\u099C\u09BF \u0996\u09BF\u099A\u09C1\u09DC\u09BF)', category: 'Rice', caloriesPer100g: 150, servingSize: '200g', description: 'Rice and lentils with vegetables' },
    { id: 'f51', name: 'Chicken Biryani (\u099A\u09BF\u0995\u09C7\u09A8 \u09AC\u09BF\u09B0\u09BF\u09DF\u09BE\u09A8\u09BF)', category: 'Rice', caloriesPer100g: 200, servingSize: '250g', description: 'Spiced rice with chicken' },
    { id: 'f80', name: 'Mutton Biryani (\u09AE\u09BE\u099F\u09A8 \u09AC\u09BF\u09B0\u09BF\u09DF\u09BE\u09A8\u09BF)', category: 'Rice', caloriesPer100g: 220, servingSize: '250g', description: 'Spiced rice with mutton' },
    { id: 'f81', name: 'Beef Biryani (\u09AC\u09BF\u09AB \u09AC\u09BF\u09B0\u09BF\u09DF\u09BE\u09A8\u09BF)', category: 'Rice', caloriesPer100g: 230, servingSize: '250g', description: 'Spiced rice with beef' },

    // 2. LENTILS & DAL
    { id: 'f6', name: 'Red Lentil Soup (\u09AE\u09B8\u09C1\u09B0 \u09A1\u09BE\u09B2)', category: 'Lentils', caloriesPer100g: 116, servingSize: '150g', description: 'Cooked red lentil soup' },
    { id: 'f7', name: 'Yellow Lentil Soup (\u09AE\u09C1\u0997 \u09A1\u09BE\u09B2)', category: 'Lentils', caloriesPer100g: 105, servingSize: '150g', description: 'Cooked yellow lentil soup' },
    { id: 'f8', name: 'Chickpeas Curry (\u099B\u09CB\u09B2\u09BE \u09AD\u09C1\u09A8\u09BE)', category: 'Lentils', caloriesPer100g: 164, servingSize: '150g', description: 'Spiced chickpeas' },
    { id: 'f9', name: 'Kidney Beans Curry (\u09B0\u09BE\u099C\u09AE\u09BE \u09A4\u09B0\u0995\u09BE\u09B0\u09BF)', category: 'Lentils', caloriesPer100g: 127, servingSize: '150g', description: 'Spiced red kidney beans' },

    // 3. FISH
    { id: 'f38', name: 'Rui Fish Curry (\u09B0\u09C1\u0987 \u09AE\u09BE\u099B\u09C7\u09B0 \u099D\u09CB\u09B2)', category: 'Fish', caloriesPer100g: 140, servingSize: '1 piece with gravy', description: 'Traditional Rui fish curry' },
    { id: 'f39', name: 'Katla Fish Curry (\u0995\u09BE\u09A4\u09B2\u09BE \u09AE\u09BE\u099B\u09C7\u09B0 \u099D\u09CB\u09B2)', category: 'Fish', caloriesPer100g: 140, servingSize: '1 piece with gravy', description: 'Traditional Katla fish curry' },
    { id: 'f41', name: 'Pangas Fish Curry (\u09AA\u09BE\u0999\u09CD\u0997\u09BE\u09B8 \u09AE\u09BE\u099B\u09C7\u09B0 \u099D\u09CB\u09B2)', category: 'Fish', caloriesPer100g: 150, servingSize: '1 piece with gravy', description: 'Pangas fish in rich curry' },
    { id: 'f40', name: 'Tilapia Fish Fry (\u09A4\u09C7\u09B2\u09BE\u09AA\u09BF\u09AF\u09BC\u09BE \u09AE\u09BE\u099B \u09AD\u09BE\u099C\u09BE)', category: 'Fish', caloriesPer100g: 180, servingSize: '1 piece', description: 'Pan-fried Tilapia fish' },
    { id: 'f89', name: 'Fish Fry (\u09AE\u09BE\u099B \u09AD\u09BE\u099C\u09BE)', category: 'Fish', caloriesPer100g: 190, servingSize: '1 piece', description: 'Pan-fried local fish piece' },
    { id: 'f82', name: 'Pabda Fish Curry (\u09AA\u09BE\u09AC\u09A6\u09BE \u09AE\u09BE\u099B\u09C7\u09B0 \u099D\u09CB\u09B2)', category: 'Fish', caloriesPer100g: 130, servingSize: '1 piece with gravy', description: 'Pabda fish in light curry' },
    { id: 'f83', name: 'Tengra Fish Curry (\u099F\u09C7\u0982\u09B0\u09BE \u09AE\u09BE\u099B\u09C7\u09B0 \u099D\u09CB\u09B2)', category: 'Fish', caloriesPer100g: 120, servingSize: '100g with gravy', description: 'Small Tengra fish curry' },
    { id: 'f84', name: 'Koi Fish Curry (\u0995\u0987 \u09AE\u09BE\u099B\u09C7\u09B0 \u099D\u09CB\u09B2)', category: 'Fish', caloriesPer100g: 135, servingSize: '1 piece with gravy', description: 'Traditional Koi fish curry' },
    { id: 'f85', name: 'Magur Fish Curry (\u09AE\u09BE\u0997\u09C1\u09B0 \u09AE\u09BE\u099B\u09C7\u09B0 \u099D\u09CB\u09B2)', category: 'Fish', caloriesPer100g: 125, servingSize: '1 piece with gravy', description: 'Catfish curry' },
    { id: 'f37', name: 'Steamed Hilsa (\u0987\u09B2\u09BF\u09B6 \u09AD\u09BE\u09AA\u09BE)', category: 'Fish', caloriesPer100g: 275, servingSize: '100g', description: 'Steamed Hilsa fish in mustard sauce' },
    { id: 'f56', name: 'Mashed Fish (\u09AE\u09BE\u099B\u09C7\u09B0 \u09AD\u09B0\u09CD\u09A4\u09BE)', category: 'Fish', caloriesPer100g: 150, servingSize: '50g', description: 'Mashed fish with onion and chili' },
    { id: 'f42', name: 'Shrimp Curry (\u099A\u09BF\u0982\u09DC\u09BF \u09AE\u09BE\u099B\u09C7\u09B0 \u099D\u09CB\u09B2)', category: 'Fish', caloriesPer100g: 160, servingSize: '100g', description: 'Spiced shrimp curry' },

    // 4. MEAT
    { id: 'f44', name: 'Beef Curry (\u0997\u09B0\u09C1\u09B0 \u09AE\u09BE\u0982\u09B8\u09C7\u09B0 \u099D\u09CB\u09B2)', category: 'Meat', caloriesPer100g: 280, servingSize: '100g', description: 'Spicy beef curry' },
    { id: 'f58', name: 'Beef Kabab (\u0997\u09B0\u09C1\u09B0 \u09AE\u09BE\u0982\u09B8\u09C7\u09B0 \u0995\u09BE\u09AC\u09BE\u09AC)', category: 'Meat', caloriesPer100g: 250, servingSize: '2 pieces', description: 'Minced or chunk beef kabab' },
    { id: 'f59', name: 'Beef Steak (\u09AC\u09BF\u09AB \u09B8\u09CD\u099F\u09C7\u0995)', category: 'Meat', caloriesPer100g: 270, servingSize: '150g', description: 'Grilled or pan-seared beef steak', cuisine: 'American & Fast Food' },
    { id: 'f43', name: 'Chicken Curry (\u09AE\u09C1\u09B0\u0997\u09BF\u09B0 \u09AE\u09BE\u0982\u09B8\u09C7\u09B0 \u099D\u09CB\u09B2)', category: 'Meat', caloriesPer100g: 180, servingSize: '100g', description: 'Traditional chicken curry with bone' },
    { id: 'f61', name: 'Chicken Fry (\u09AE\u09C1\u09B0\u0997\u09BF\u09B0 \u09AE\u09BE\u0982\u09B8 \u09AD\u09BE\u099C\u09BE)', category: 'Meat', caloriesPer100g: 250, servingSize: '1 piece', description: 'Fried chicken piece' },
    { id: 'f62', name: 'Chicken Roast (\u09AE\u09C1\u09B0\u0997\u09BF\u09B0 \u09B0\u09CB\u09B8\u09CD\u099F)', category: 'Meat', caloriesPer100g: 220, servingSize: '1 piece', description: 'Rich, mildly sweet chicken roast' },
    { id: 'f63', name: 'Grilled Chicken (\u0997\u09CD\u09B0\u09BF\u09B2\u09CD\u09A1 \u099A\u09BF\u0995\u09C7\u09A8)', category: 'Meat', caloriesPer100g: 190, servingSize: '1 piece', description: 'Spiced grilled chicken' },
    { id: 'f64', name: 'Mutton Curry (\u0996\u09BE\u09B8\u09BF\u09B0 \u09AE\u09BE\u0982\u09B8\u09C7\u09B0 \u099D\u09CB\u09B2)', category: 'Meat', caloriesPer100g: 290, servingSize: '100g', description: 'Traditional mutton curry' },
    { id: 'f65', name: 'Mutton Rezala (\u0996\u09BE\u09B8\u09BF\u09B0 \u09B0\u09C7\u099C\u09BE\u09B2\u09BE)', category: 'Meat', caloriesPer100g: 310, servingSize: '100g', description: 'Rich mutton curry with yogurt/cashew' },
    { id: 'f66', name: 'Duck Curry (\u09B9\u09BE\u0981\u09B8\u09C7\u09B0 \u09AE\u09BE\u0982\u09B8\u09C7\u09B0 \u099D\u09CB\u09B2)', category: 'Meat', caloriesPer100g: 330, servingSize: '100g', description: 'Rich and spicy duck curry' },

    // 5. EGG
    { id: 'f45', name: 'Boiled Egg (\u09B8\u09C7\u09A6\u09CD\u09A7 \u09A1\u09BF\u09AE)', category: 'Egg', caloriesPer100g: 155, servingSize: '1 egg', description: 'Hard or soft boiled egg' },
    { id: 'f67', name: 'Fried Egg (\u09A1\u09BF\u09AE \u09AD\u09BE\u099C\u09BE)', category: 'Egg', caloriesPer100g: 190, servingSize: '1 egg', description: 'Egg fried in oil' },
    { id: 'f68', name: 'Egg Curry (\u09A1\u09BF\u09AE\u09C7\u09B0 \u09A4\u09B0\u0995\u09BE\u09B0\u09BF)', category: 'Egg', caloriesPer100g: 180, servingSize: '1 egg with gravy', description: 'Spicy egg curry' },
    { id: 'f69', name: 'Poached Egg (\u09A1\u09BF\u09AE \u09AA\u09CB\u099A)', category: 'Egg', caloriesPer100g: 143, servingSize: '1 egg', description: 'Egg poached in water' },

    // 6. VEGETABLES
    { id: 'f10', name: 'Potato Fry (\u0986\u09B2\u09C1 \u09AD\u09BE\u099C\u09BF)', category: 'Veg', caloriesPer100g: 150, servingSize: '100g', description: 'Fried or saut\u00e9ed potato strips' },
    { id: 'f73', name: 'Mashed Potato (\u0986\u09B2\u09C1 \u09AD\u09B0\u09CD\u09A4\u09BE)', category: 'Veg', caloriesPer100g: 130, servingSize: '50g', description: 'Mashed potato with onion and chili' },
    { id: 'f11', name: 'Boiled Sweet Potato (\u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u0986\u09B2\u09C1 \u09B8\u09C7\u09A6\u09CD\u09A7)', category: 'Veg', caloriesPer100g: 86, servingSize: '1 medium', description: 'Boiled or baked sweet potato' },
    { id: 'f12', name: 'Bottle Gourd Curry (\u09B2\u09BE\u0989 \u09A4\u09B0\u0995\u09BE\u09B0\u09BF)', category: 'Veg', caloriesPer100g: 30, servingSize: '150g', description: 'Cooked bottle gourd curry' },
    { id: 'f86', name: 'Bottle Gourd with Shrimp (\u099A\u09BF\u0982\u09DC\u09BF \u09A6\u09BF\u09DF\u09C7 \u09B2\u09BE\u0989)', category: 'Veg', caloriesPer100g: 70, servingSize: '150g', description: 'Bottle gourd cooked with small shrimp' },
    { id: 'f13', name: 'Pointed Gourd Curry (\u09AA\u099F\u09B2 \u09A4\u09B0\u0995\u09BE\u09B0\u09BF)', category: 'Veg', caloriesPer100g: 50, servingSize: '100g', description: 'Pointed gourd cooked in spices' },
    { id: 'f87', name: 'Stuffed Pointed Gourd (\u09AA\u099F\u09B2 \u09A6\u09CB\u09B2\u09AE\u09BE)', category: 'Veg', caloriesPer100g: 110, servingSize: '100g', description: 'Pointed gourd stuffed with spices/mince' },
    { id: 'f14', name: 'Bitter Gourd Fry (\u0995\u09B0\u09B2\u09BE \u09AD\u09BE\u099C\u09BF)', category: 'Veg', caloriesPer100g: 90, servingSize: '100g', description: 'Pan-fried bitter gourd' },
    { id: 'f15', name: 'Eggplant Fry (\u09AC\u09C7\u0997\u09C1\u09A8 \u09AD\u09BE\u099C\u09BE)', category: 'Veg', caloriesPer100g: 180, servingSize: '2 slices', description: 'Pan-fried spiced eggplant slices' },
    { id: 'f88', name: 'Eggplant Curry (\u09AC\u09C7\u0997\u09C1\u09A8 \u09A4\u09B0\u0995\u09BE\u09B0\u09BF)', category: 'Veg', caloriesPer100g: 80, servingSize: '100g', description: 'Cooked eggplant in spiced gravy' },
    { id: 'f16', name: 'Ridge Gourd Curry (\u099D\u09BF\u0999\u09C7 \u09A4\u09B0\u0995\u09BE\u09B0\u09BF)', category: 'Veg', caloriesPer100g: 40, servingSize: '100g', description: 'Lightly spiced ridge gourd' },
    { id: 'f17', name: 'Sponge Gourd Curry (\u09A7\u09C1\u09A8\u09CD\u09A6\u09C1\u09B2 \u09A4\u09B0\u0995\u09BE\u09B0\u09BF)', category: 'Veg', caloriesPer100g: 40, servingSize: '100g', description: 'Lightly spiced sponge gourd' },
    { id: 'f18', name: 'Okra Fry (\u09A2\u09C7\u0981\u09DC\u09B8 \u09AD\u09BE\u099C\u09BF)', category: 'Veg', caloriesPer100g: 110, servingSize: '100g', description: 'Pan-fried okra' },
    { id: 'f19', name: 'Yardlong Bean Fry (\u09AC\u09B0\u09AC\u099F\u09BF \u09AD\u09BE\u099C\u09BF)', category: 'Veg', caloriesPer100g: 120, servingSize: '100g', description: 'Stir-fried long beans' },
    { id: 'f20', name: 'Green Bean Fry (\u09B8\u09AC\u09C1\u099C \u09B6\u09BF\u09AE \u09AD\u09BE\u099C\u09BF)', category: 'Veg', caloriesPer100g: 100, servingSize: '100g', description: 'Stir-fried green beans' },
    { id: 'f21', name: 'Pumpkin Curry (\u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u0995\u09C1\u09AE\u09DC\u09BE\u09B0 \u09A4\u09B0\u0995\u09BE\u09B0\u09BF)', category: 'Veg', caloriesPer100g: 60, servingSize: '100g', description: 'Spiced pumpkin curry' },
    { id: 'f22', name: 'Cauliflower Curry (\u09AB\u09C1\u09B2\u0995\u09AA\u09BF\u09B0 \u09A4\u09B0\u0995\u09BE\u09B0\u09BF)', category: 'Veg', caloriesPer100g: 70, servingSize: '100g', description: 'Cooked cauliflower in spices' },
    { id: 'f23', name: 'Cabbage Fry (\u09AC\u09BE\u0981\u09A7\u09BE\u0995\u09AA\u09BF \u09AD\u09BE\u099C\u09BF)', category: 'Veg', caloriesPer100g: 80, servingSize: '100g', description: 'Stir-fried cabbage' },
    { id: 'f24', name: 'Spinach Fry (\u09AA\u09BE\u09B2\u0982 \u09B6\u09BE\u0995 \u09AD\u09BE\u099C\u09BF)', category: 'Veg', caloriesPer100g: 70, servingSize: '100g', description: 'Stir-fried spinach' },
    { id: 'f25', name: 'Malabar Spinach Fry (\u09AA\u09C1\u0981\u0987 \u09B6\u09BE\u0995 \u09AD\u09BE\u099C\u09BF)', category: 'Veg', caloriesPer100g: 70, servingSize: '100g', description: 'Stir-fried Malabar spinach' },
    { id: 'f26', name: 'Red Amaranth Fry (\u09B2\u09BE\u09B2 \u09B6\u09BE\u0995 \u09AD\u09BE\u099C\u09BF)', category: 'Veg', caloriesPer100g: 70, servingSize: '100g', description: 'Stir-fried red amaranth' },
    { id: 'f27', name: 'Water Spinach Fry (\u0995\u09B2\u09AE\u09BF \u09B6\u09BE\u0995 \u09AD\u09BE\u099C\u09BF)', category: 'Veg', caloriesPer100g: 70, servingSize: '100g', description: 'Stir-fried water spinach' },
    { id: 'f74', name: 'Mixed Vegetable Curry (\u09B8\u09AC\u099C\u09BF \u09A4\u09B0\u0995\u09BE\u09B0\u09BF)', category: 'Veg', caloriesPer100g: 90, servingSize: '150g', description: 'Assorted vegetables cooked together' },
    { id: 'f28', name: 'Cucumber Salad (\u09B6\u09B8\u09BE \u09B8\u09BE\u09B2\u09BE\u09A6)', category: 'Veg', caloriesPer100g: 15, servingSize: '1 medium', description: 'Fresh cucumber slices' },
    { id: 'f29', name: 'Tomato Salad (\u099F\u09AE\u09C7\u099F\u09CB \u09B8\u09BE\u09B2\u09BE\u09A6)', category: 'Veg', caloriesPer100g: 18, servingSize: '1 medium', description: 'Fresh tomato slices' },
    { id: 'f30', name: 'Carrot Salad (\u0997\u09BE\u099C\u09B0 \u09B8\u09BE\u09B2\u09BE\u09A6)', category: 'Veg', caloriesPer100g: 41, servingSize: '1 medium', description: 'Fresh grated or sliced carrot' },

    // 7. FRUITS
    { id: 'f31', name: 'Guava (\u09AA\u09C7\u09AF\u09BC\u09BE\u09B0\u09BE)', category: 'Fruit', caloriesPer100g: 68, servingSize: '1 medium fruit', description: 'Fresh fruit' },
    { id: 'f32', name: 'Papaya (\u09AA\u09C7\u0981\u09AA\u09C7)', category: 'Fruit', caloriesPer100g: 43, servingSize: '1 small bowl', description: 'Fresh ripe papaya' },
    { id: 'f33', name: 'Banana (\u0995\u09B2\u09BE)', category: 'Fruit', caloriesPer100g: 89, servingSize: '1 medium fruit', description: 'Fresh fruit' },
    { id: 'f34', name: 'Orange (\u0995\u09AE\u09B2\u09BE)', category: 'Fruit', caloriesPer100g: 47, servingSize: '1 medium fruit', description: 'Fresh fruit' },
    { id: 'f35', name: 'Mango (\u0986\u09AE)', category: 'Fruit', caloriesPer100g: 60, servingSize: '1 medium fruit', description: 'Fresh ripe mango' },
    { id: 'f36', name: 'Apple (\u0986\u09AA\u09C7\u09B2)', category: 'Fruit', caloriesPer100g: 52, servingSize: '1 medium fruit', description: 'Fresh fruit' },
    { id: 'f50', name: 'Coconut Water (\u09A1\u09BE\u09AC\u09C7\u09B0 \u09AA\u09BE\u09A8\u09BF)', category: 'Fruit', caloriesPer100g: 19, servingSize: '1 cup', description: 'Fresh coconut water' },
    { id: 'f49', name: 'Lemon Juice (\u09B2\u09C7\u09AC\u09C1\u09B0 \u09B0\u09B8)', category: 'Fruit', caloriesPer100g: 29, servingSize: '1 medium', description: 'Fresh lemon juice' },

    // 8. DAIRY
    { id: 'f47', name: 'Cow Milk (\u0997\u09B0\u09C1\u09B0 \u09A6\u09C1\u09A7)', category: 'Dairy', caloriesPer100g: 61, servingSize: '1 cup (250ml)', description: 'Full fat cow milk' },
    { id: 'f70', name: 'Low-Fat Milk (\u09A8\u09A8\u09C0\u09AE\u09C1\u0995\u09CD\u09A4 \u09A6\u09C1\u09A7)', category: 'Dairy', caloriesPer100g: 42, servingSize: '1 cup (250ml)', description: 'Dairy milk, reduced fat' },
    { id: 'f72', name: 'Milk Powder (\u0997\u09C1\u0981\u09DC\u09CB \u09A6\u09C1\u09A7)', category: 'Dairy', caloriesPer100g: 496, servingSize: '2 tbsp (15g)', description: 'Dried milk powder' },
    { id: 'f46', name: 'Plain Yogurt (\u099F\u0995 \u09A6\u0987)', category: 'Dairy', caloriesPer100g: 63, servingSize: '100-150g', description: 'Unsweetened plain yogurt' },
    { id: 'f71', name: 'Sweet Yogurt (\u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u09A6\u0987)', category: 'Dairy', caloriesPer100g: 150, servingSize: '100g', description: 'Sweetened set yogurt' },

    // 9. OTHER
    { id: 'f48', name: 'Peanuts (\u099A\u09BF\u09A8\u09BE\u09AC\u09BE\u09A6\u09BE\u09AE)', category: 'Snacks', caloriesPer100g: 567, servingSize: '30g', description: 'Roasted unsalted nuts' },

    // 10. SNACKS & FAST FOOD
    { id: 'f100', name: 'Instant Noodles (\u0987\u09A8\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u099F \u09A8\u09C1\u09A1\u09B2\u09B8)', category: 'Snacks', caloriesPer100g: 380, servingSize: '100g', description: 'Packaged instant noodles', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f101', name: 'Egg Noodles (\u09A1\u09BF\u09AE \u09A8\u09C1\u09A1\u09B2\u09B8)', category: 'Snacks', caloriesPer100g: 138, servingSize: '150g', description: 'Cooked egg noodles', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f102', name: 'Vegetable Noodles (\u09B8\u09AC\u099C\u09BF \u09A8\u09C1\u09A1\u09B2\u09B8)', category: 'Snacks', caloriesPer100g: 110, servingSize: '150g', description: 'Stir-fried noodles with vegetables', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f103', name: 'Pasta (\u09AA\u09BE\u09B8\u09CD\u09A4\u09BE)', category: 'Snacks', caloriesPer100g: 131, servingSize: '150g', description: 'Cooked pasta', cuisine: 'Italian & Mediterranean' },
    { id: 'f104', name: 'Chicken Pasta (\u099A\u09BF\u0995\u09C7\u09A8 \u09AA\u09BE\u09B8\u09CD\u09A4\u09BE)', category: 'Snacks', caloriesPer100g: 160, servingSize: '150g', description: 'Pasta with chicken and sauce', cuisine: 'Italian & Mediterranean' },
    { id: 'f105', name: 'French Fries (\u09AB\u09CD\u09B0\u09C7\u099E\u09CD\u099A \u09AB\u09CD\u09B0\u09BE\u0987)', category: 'Snacks', caloriesPer100g: 312, servingSize: '100g', description: 'Deep-fried potato sticks', cuisine: 'American & Fast Food' },
    { id: 'f106', name: 'Potato Wedges (\u09AA\u099F\u09C7\u099F\u09CB \u0993\u09DF\u09C7\u099C\u09C7\u09B8)', category: 'Snacks', caloriesPer100g: 165, servingSize: '100g', description: 'Baked or fried potato wedges', cuisine: 'American & Fast Food' },
    { id: 'f107', name: 'Chicken Nuggets (\u099A\u09BF\u0995\u09C7\u09A8 \u09A8\u09BE\u0997\u09C7\u099F\u09B8)', category: 'Snacks', caloriesPer100g: 296, servingSize: '100g', description: 'Fried breaded chicken pieces', cuisine: 'American & Fast Food' },
    { id: 'f108', name: 'Sandwich (\u09B8\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u0989\u0987\u099A)', category: 'Snacks', caloriesPer100g: 250, servingSize: '1 piece', description: 'Standard vegetable or egg sandwich', cuisine: 'American & Fast Food' },
    { id: 'f109', name: 'Chicken Sandwich (\u099A\u09BF\u0995\u09C7\u09A8 \u09B8\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u0989\u0987\u099A)', category: 'Snacks', caloriesPer100g: 270, servingSize: '1 piece', description: 'Sandwich with chicken filling', cuisine: 'American & Fast Food' },
    { id: 'f110', name: 'Burger (\u09AC\u09BE\u09B0\u09CD\u0997\u09BE\u09B0)', category: 'Snacks', caloriesPer100g: 295, servingSize: '1 burger', description: 'Standard beef or veg burger', cuisine: 'American & Fast Food' },
    { id: 'f111', name: 'Chicken Burger (\u099A\u09BF\u0995\u09C7\u09A8 \u09AC\u09BE\u09B0\u09CD\u0997\u09BE\u09B0)', category: 'Snacks', caloriesPer100g: 285, servingSize: '1 burger', description: 'Burger with chicken patty', cuisine: 'American & Fast Food' },
    { id: 'f112', name: 'Pizza (\u09AA\u09BF\u099C\u09CD\u099C\u09BE)', category: 'Snacks', caloriesPer100g: 266, servingSize: '1 slice (100g)', description: 'Standard cheese/chicken pizza slice', cuisine: 'Italian & Mediterranean' },
    { id: 'f113', name: 'Alur Chop (\u0986\u09B2\u09C1\u09B0 \u099A\u09AA)', category: 'Snacks', caloriesPer100g: 220, servingSize: '1 piece (50g)', description: 'Fried mashed potato snack' },
    { id: 'f114', name: 'Beguni (\u09AC\u09C7\u0997\u09C1\u09A8\u09BF)', category: 'Snacks', caloriesPer100g: 240, servingSize: '1 piece (40g)', description: 'Fried battered eggplant' },
    { id: 'f115', name: 'Peyaju (\u09AA\u09C7\u0981\u09DF\u09BE\u099C\u09C1)', category: 'Snacks', caloriesPer100g: 280, servingSize: '1 piece (30g)', description: 'Fried lentil and onion fritter' },
    { id: 'f116', name: 'Dal Puri (\u09A1\u09BE\u09B2\u09AA\u09C1\u09B0\u09BF)', category: 'Snacks', caloriesPer100g: 330, servingSize: '1 piece', description: 'Fried flatbread stuffed with lentils' },
    { id: 'f117', name: 'Vegetable Pakora (\u09B8\u09AC\u099C\u09BF \u09AA\u09BE\u0995\u09CB\u09DC\u09BE)', category: 'Snacks', caloriesPer100g: 250, servingSize: '1 piece', description: 'Fried vegetable fritter' },
    { id: 'f118', name: 'Chicken Pakora (\u099A\u09BF\u0995\u09C7\u09A8 \u09AA\u09BE\u0995\u09CB\u09DC\u09BE)', category: 'Snacks', caloriesPer100g: 270, servingSize: '1 piece', description: 'Fried chicken fritter' },
    { id: 'f119', name: 'Singara (\u09B8\u09BF\u0999\u09CD\u0997\u09BE\u09B0\u09BE)', category: 'Snacks', caloriesPer100g: 210, servingSize: '1 piece (50g)', description: 'Potato and spice stuffed pastry' },
    { id: 'f120', name: 'Samosa (\u09B8\u09AE\u09C1\u099A\u09BE)', category: 'Snacks', caloriesPer100g: 260, servingSize: '1 piece', description: 'Fried pastry with savory filling' },
    { id: 'f121', name: 'Puri (\u09AA\u09C1\u09B0\u09BF)', category: 'Snacks', caloriesPer100g: 310, servingSize: '1 piece', description: 'Deep-fried bread' },
    { id: 'f122', name: 'Mughlai Paratha (\u09AE\u09CB\u0997\u09B2\u09BE\u0987 \u09AA\u09B0\u09CB\u099F\u09BE)', category: 'Snacks', caloriesPer100g: 340, servingSize: '100g', description: 'Egg and meat stuffed fried bread' },
    { id: 'f123', name: 'Jhalmuri (\u099D\u09BE\u09B2\u09AE\u09C1\u09DC\u09BF)', category: 'Snacks', caloriesPer100g: 380, servingSize: '1 cup', description: 'Spiced puffed rice snack' },
    { id: 'f124', name: 'Fuchka (\u09AB\u09C1\u099A\u0995\u09BE)', category: 'Snacks', caloriesPer100g: 220, servingSize: '1 plate (6-8 pieces)', description: 'Crispy shells with potato filling and tamarind water' },
    { id: 'f125', name: 'Chotpoti (\u099A\u099F\u09AA\u099F\u09BF)', category: 'Snacks', caloriesPer100g: 130, servingSize: '1 plate (150g)', description: 'Spicy chickpea and potato snack' },

    // 12. DRINKS
    { id: 'f126', name: 'Water (\u09AA\u09BE\u09A8\u09BF)', category: 'Drinks', caloriesPer100g: 0, servingSize: '1 glass (250ml)', description: 'Drinking water' },
    { id: 'f127', name: 'Coca-Cola (\u0995\u09CB\u0995\u09BE\u0995\u09CB\u09B2\u09BE)', category: 'Drinks', caloriesPer100g: 42, servingSize: '1 can (330ml)', description: 'Carbonated soft drink' , foodGroup: 'global_general' },
    { id: 'f128', name: 'Pepsi (\u09AA\u09C7\u09AA\u09B8\u09BF)', category: 'Drinks', caloriesPer100g: 41, servingSize: '1 can (330ml)', description: 'Carbonated soft drink' , foodGroup: 'global_general' },
    { id: 'f129', name: 'Mojo (\u09AE\u09CB\u099C\u09CB)', category: 'Drinks', caloriesPer100g: 42, servingSize: '1 can (330ml)', description: 'Local carbonated soft drink' },
    { id: 'f130', name: 'RC Cola (\u0986\u09B0\u09B8\u09BF \u0995\u09CB\u09B2\u09BE)', category: 'Drinks', caloriesPer100g: 43, servingSize: '1 can (330ml)', description: 'Carbonated soft drink' , foodGroup: 'global_general' },
    { id: 'f131', name: '7UP (\u09B8\u09C7\u09AD\u09C7\u09A8 \u0986\u09AA)', category: 'Drinks', caloriesPer100g: 39, servingSize: '1 can (330ml)', description: 'Lemon-lime soda' , foodGroup: 'global_general' },
    { id: 'f132', name: 'Sprite (\u09B8\u09CD\u09AA\u09CD\u09B0\u09BE\u0987\u099F)', category: 'Drinks', caloriesPer100g: 39, servingSize: '1 can (330ml)', description: 'Lemon-lime soda' , foodGroup: 'global_general' },
    { id: 'f133', name: 'Fanta (\u09AB\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BE)', category: 'Drinks', caloriesPer100g: 48, servingSize: '1 can (330ml)', description: 'Orange flavored soda' , foodGroup: 'global_general' },
    { id: 'f134', name: 'Raw Tea / Black Tea (\u09B2\u09BE\u09B2 \u099A\u09BE)', category: 'Drinks', caloriesPer100g: 1, servingSize: '1 cup', description: 'Black tea without sugar or milk' },
    { id: 'f135', name: 'Milk Tea (\u09A6\u09C1\u09A7 \u099A\u09BE)', category: 'Drinks', caloriesPer100g: 65, servingSize: '1 cup', description: 'Tea brewed with milk and sugar' },
    { id: 'f136', name: 'Malai Tea (\u09AE\u09BE\u09B2\u09BE\u0987 \u099A\u09BE)', category: 'Drinks', caloriesPer100g: 80, servingSize: '1 cup', description: 'Rich milk tea with cream' },
    { id: 'f137', name: 'Green Tea (\u0997\u09CD\u09B0\u09BF\u09A8 \u099F\u09BF)', category: 'Drinks', caloriesPer100g: 1, servingSize: '1 cup', description: 'Brewed green tea without sugar' },
    { id: 'f138', name: 'Lemon Tea (\u09B2\u09C7\u09AC\u09C1 \u099A\u09BE)', category: 'Drinks', caloriesPer100g: 2, servingSize: '1 cup', description: 'Tea with lemon juice' },
    { id: 'f139', name: 'Fresh Orange Juice (\u09A4\u09BE\u099C\u09BE \u0995\u09AE\u09B2\u09BE\u09B0 \u099C\u09C1\u09B8)', category: 'Drinks', caloriesPer100g: 45, servingSize: '1 glass (250ml)', description: 'Freshly squeezed orange juice' },
    { id: 'f140', name: 'Fresh Mango Juice (\u09A4\u09BE\u099C\u09BE \u0986\u09AE\u09C7\u09B0 \u099C\u09C1\u09B8)', category: 'Drinks', caloriesPer100g: 60, servingSize: '1 glass (250ml)', description: 'Freshly blended mango juice' },
    { id: 'f141', name: 'Fresh Pineapple Juice (\u09A4\u09BE\u099C\u09BE \u0986\u09A8\u09BE\u09B0\u09B8\u09C7\u09B0 \u099C\u09C1\u09B8)', category: 'Drinks', caloriesPer100g: 53, servingSize: '1 glass (250ml)', description: 'Fresh pineapple juice' },
    { id: 'f142', name: 'Fresh Papaya Juice (\u09A4\u09BE\u099C\u09BE \u09AA\u09C7\u0981\u09AA\u09C7\u09B0 \u099C\u09C1\u09B8)', category: 'Drinks', caloriesPer100g: 43, servingSize: '1 glass (250ml)', description: 'Fresh papaya juice' },
    { id: 'f143', name: 'Mixed Fruit Juice (\u09AE\u09BF\u0995\u09CD\u09B8\u09A1 \u09AB\u09CD\u09B0\u09C1\u099F \u099C\u09C1\u09B8)', category: 'Drinks', caloriesPer100g: 50, servingSize: '1 glass (250ml)', description: 'Juice from mixed fresh fruits' },
    { id: 'f144', name: 'Lemonade (\u09B2\u09C7\u09AC\u09C1\u09B0 \u09B6\u09B0\u09AC\u09A4)', category: 'Drinks', caloriesPer100g: 40, servingSize: '1 glass (250ml)', description: 'Lemon water with sugar' },
    { id: 'f145', name: 'Rose Sharbat (\u0997\u09CB\u09B2\u09BE\u09AA \u09B6\u09B0\u09AC\u09A4)', category: 'Drinks', caloriesPer100g: 55, servingSize: '1 glass (250ml)', description: 'Sweet rose flavored drink' },
    { id: 'f146', name: 'Lassi (\u09B2\u09BE\u099A\u09CD\u099B\u09BF)', category: 'Drinks', caloriesPer100g: 75, servingSize: '1 glass (250ml)', description: 'Yogurt based sweet drink' },
    { id: 'f147', name: 'Borhani (\u09AC\u09CB\u09B0\u09B9\u09BE\u09A8\u09BF)', category: 'Drinks', caloriesPer100g: 65, servingSize: '1 glass (250ml)', description: 'Spiced yogurt drink' },
    { id: 'f148', name: 'Milkshake (\u09AE\u09BF\u09B2\u09CD\u0995\u09B6\u09C7\u0995)', category: 'Drinks', caloriesPer100g: 112, servingSize: '1 glass (250ml)', description: 'Standard vanilla milkshake' , foodGroup: 'global_general' },
    { id: 'f149', name: 'Chocolate Milkshake (\u099A\u0995\u09B2\u09C7\u099F \u09AE\u09BF\u09B2\u09CD\u0995\u09B6\u09C7\u0995)', category: 'Drinks', caloriesPer100g: 130, servingSize: '1 glass (250ml)', description: 'Rich chocolate milkshake' , foodGroup: 'global_general' },
    { id: 'f150', name: 'Mango Milkshake (\u0986\u09AE\u09C7\u09B0 \u09AE\u09BF\u09B2\u09CD\u0995\u09B6\u09C7\u0995)', category: 'Drinks', caloriesPer100g: 120, servingSize: '1 glass (250ml)', description: 'Mango flavored milkshake' , foodGroup: 'global_general' },
    // --- 1. Bangladeshi Traditional Foods (f151-f175) ---
    { id: 'f151', name: 'Shorshe Ilish (\u09B8\u09B0\u09CD\u09B7\u09C7 \u0987\u09B2\u09BF\u09B6)', category: 'Fish', caloriesPer100g: 290, protein: 16.0, type: 'Est', servingSize: '1 pc w/ gravy (120g)', description: 'Hilsa fish simmered in pungent ground yellow mustard and green chili gravy' },
    { id: 'f152', name: 'Chingri Malai Curry (\u099A\u09BF\u0982\u09A1\u09BC\u09BF \u09AE\u09BE\u09B2\u09BE\u0987 \u0995\u09BE\u09B0\u09BF)', category: 'Fish', caloriesPer100g: 215, protein: 14.0, type: 'Est', servingSize: '150g (3-4 prawns)', description: 'Tiger prawns cooked in creamy coconut milk and mild aromatic spices' },
    { id: 'f153', name: 'Chitol Macher Muitha (\u099A\u09BF\u09A4\u09B2 \u09AE\u09BE\u099B\u09C7\u09B0 \u09AE\u09C1\u0987\u09A0\u09CD\u09AF\u09BE)', category: 'Fish', caloriesPer100g: 185, protein: 17.0, type: 'Est', servingSize: '150g (4-5 dumplings)', description: 'Spiced clown knifefish dumplings simmered in rich onion and tomato gravy' },
    { id: 'f154', name: 'Shing Macher Jhol (\u09B6\u09BF\u0982 \u09AE\u09BE\u099B\u09C7\u09B0 \u09AA\u09BE\u09A4\u09B2\u09BE \u099D\u09CB\u09B2)', category: 'Fish', caloriesPer100g: 110, protein: 13.0, type: 'Est', servingSize: '1 bowl (180g)', description: 'Light digestive stew made with stinging catfish, green papaya, and cumin' },
    { id: 'f155', name: 'Boal Macher Bhuna (\u09AC\u09CB\u09DF\u09BE\u09B2 \u09AE\u09BE\u099B \u09AD\u09C1\u09A8\u09BE)', category: 'Fish', caloriesPer100g: 195, protein: 15.0, type: 'Est', servingSize: '1 pc (110g)', description: 'Freshwater helicopter catfish steaks braised with sliced onions and garlic' },
    { id: 'f156', name: 'Rui Macher Dopeyaza (\u09B0\u09C1\u0987 \u09AE\u09BE\u099B\u09C7\u09B0 \u09A6\u09CB-\u09AA\u09C7\u0981\u09DF\u09BE\u099C\u09BE)', category: 'Fish', caloriesPer100g: 165, protein: 15.0, type: 'Est', servingSize: '1 pc (120g)', description: 'Rohu carp steaks smothered with twice-cooked braised onions and chilies' },
    { id: 'f157', name: 'Beef Kala Bhuna (\u0997\u09B0\u09C1\u09B0 \u09AE\u09BE\u0982\u09B8\u09C7\u09B0 \u0995\u09BE\u09B2\u09BE \u09AD\u09C1\u09A8\u09BE)', category: 'Meat', caloriesPer100g: 340, protein: 22.0, type: 'Est', servingSize: '100g (3-4 chunks)', description: 'Traditional Chittagong slow-braised caramelized tender black beef' },
    { id: 'f158', name: 'Beef Mezbeni Gosht (\u09AE\u09C7\u099C\u09AC\u09BE\u09A8\u09BF \u0997\u09B0\u09C1\u09B0 \u09AE\u09BE\u0982\u09B8)', category: 'Meat', caloriesPer100g: 310, protein: 20.0, type: 'Est', servingSize: '120g', description: 'Traditional festive beef stew prepared with white mustard and garam masala' },
    { id: 'f159', name: 'Beef Tehari (\u09AC\u09BF\u09AB \u09A4\u09C7\u09B9\u09BE\u09B0\u09BF)', category: 'Rice', caloriesPer100g: 225, protein: 9.0, type: 'Est', servingSize: '1 plate (200g)', description: 'Aromatic chinigura rice cooked in mustard oil with tender diced bone-in beef' },
    { id: 'f160', name: 'Morog Polao (\u09AE\u09CB\u09B0\u0997 \u09AA\u09CB\u09B2\u09BE\u0993)', category: 'Rice', caloriesPer100g: 225, protein: 11.0, type: 'Est', servingSize: '1 plate (200g)', description: 'Traditional Dhaka-style spiced chicken simmered in fragrant ghee rice' },
    { id: 'f161', name: 'Shahi Haleem (\u09B6\u09BE\u09B9\u09C0 \u09B9\u09BE\u09B2\u09BF\u09AE)', category: 'Lentils', caloriesPer100g: 175, protein: 11.0, type: 'Est', servingSize: '1 bowl (200g)', description: 'Slow-cooked stew of mixed lentils, cracked wheat, and tender shredded beef' },
    { id: 'f162', name: 'Basmati Ghee Rice (\u0998\u09BF \u09AD\u09BE\u09A4)', category: 'Rice', caloriesPer100g: 190, protein: 3.5, type: 'Est', servingSize: '1 plate (150g)', description: 'Aged fragrant basmati rice tossed with pure clarified butter and spices' },
    { id: 'f163', name: 'Shutki Bhuna (\u09B6\u09C1\u099F\u0995\u09BF \u09AD\u09C1\u09A8\u09BE)', category: 'Fish', caloriesPer100g: 230, protein: 28.0, type: 'Est', servingSize: '50g', description: 'Sun-dried sea fish intensely braised with crushed garlic, onions, and chili' },
    { id: 'f164', name: 'Dim Bhuna (\u09A1\u09BF\u09AE \u09AD\u09C1\u09A8\u09BE)', category: 'Egg', caloriesPer100g: 195, protein: 11.0, type: 'Est', servingSize: '1 egg w/ gravy (80g)', description: 'Hard-boiled eggs blistered in oil and simmered in thick onion-tomato gravy' },
    { id: 'f165', name: 'Chepa Shutki Shiddo (\u099A\u09CD\u09AF\u09BE\u09AA\u09BE \u09B6\u09C1\u099F\u0995\u09BF \u09AD\u09B0\u09CD\u09A4\u09BE)', category: 'Fish', caloriesPer100g: 180, protein: 26.0, type: 'Est', servingSize: '40g', description: 'Fermented semi-dried barb fish pounded with charred red chilies and garlic' },
    { id: 'f166', name: 'Tomato Bhorta (\u099F\u09AE\u09C7\u099F\u09CB \u09AD\u09B0\u09CD\u09A4\u09BE)', category: 'Veg', caloriesPer100g: 65, protein: 1.2, type: 'Est', servingSize: '50g', description: 'Fire-roasted whole tomatoes mashed with raw mustard oil, onions, and cilantro' },
    { id: 'f167', name: 'Shim Bhorta (\u09B6\u09BF\u09AE \u09AD\u09B0\u09CD\u09A4\u09BE)', category: 'Veg', caloriesPer100g: 85, protein: 3.0, type: 'Est', servingSize: '50g', description: 'Flat hyacinth green beans boiled and mashed with roasted red chili and mustard oil' },
    { id: 'f168', name: 'Kacha Kola Bhorta (\u0995\u09BE\u0981\u099A\u0995\u09B2\u09BE \u09AD\u09B0\u09CD\u09A4\u09BE)', category: 'Veg', caloriesPer100g: 95, protein: 1.5, type: 'Est', servingSize: '50g', description: 'Green cooking plantain boiled and mashed with mustard oil and charred red chili' },
    { id: 'f169', name: 'Potol Bhorta (\u09AA\u099F\u09B2 \u09AD\u09B0\u09CD\u09A4\u09BE)', category: 'Veg', caloriesPer100g: 75, protein: 1.8, type: 'Est', servingSize: '50g', description: 'Steamed pointed gourd mashed with mustard seeds, green chilies, and onion' },
    { id: 'f170', name: 'Shak Vaji with Garlic (\u09B0\u09B8\u09C1\u09A8 \u09A6\u09BF\u09DF\u09C7 \u09B6\u09BE\u0995 \u09AD\u09BE\u099C\u09BF)', category: 'Veg', caloriesPer100g: 60, protein: 2.5, type: 'Est', servingSize: '80g', description: 'Fresh garden leafy greens saut\u00E9ed with golden crisp sliced garlic cloves' },
    { id: 'f171', name: 'Chitoi Pitha (\u099A\u09BF\u09A4\u0987 \u09AA\u09BF\u09A0\u09BE)', category: 'Bread', caloriesPer100g: 160, protein: 3.0, type: 'Est', servingSize: '1 pc (60g)', description: 'Traditional steamed earthen-baked rice cake served warm with savory bhortas' },
    { id: 'f172', name: 'Bhapa Pitha (\u09AD\u09BE\u09AA\u09BE \u09AA\u09BF\u09A0\u09BE)', category: 'Snacks', caloriesPer100g: 210, protein: 3.5, type: 'Est', servingSize: '1 pc (80g)', description: 'Steamed rice flour cake filled with date palm jaggery and fresh coconut' },
    { id: 'f173', name: 'Patishapta Pitha (\u09AA\u09BE\u099F\u09BF\u09B8\u09BE\u09AA\u099F\u09BE \u09AA\u09BF\u09A0\u09BE)', category: 'Snacks', caloriesPer100g: 240, protein: 4.5, type: 'Est', servingSize: '1 roll (65g)', description: 'Thin rice-crepe rolled around sweet thickened milk kheer (khoya) filling' },
    { id: 'f174', name: 'Shemai / Vermicelli Kheer (\u09A6\u09C1\u09A7 \u09B8\u09C7\u09AE\u09BE\u0987)', category: 'Dairy', caloriesPer100g: 185, protein: 4.0, type: 'Est', servingSize: '1 bowl (150g)', description: 'Fine roasted vermicelli slow-cooked in sweetened whole cardamom milk' },
    { id: 'f175', name: 'Mishti Paan (\u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u09AA\u09BE\u09A8)', category: 'Snacks', caloriesPer100g: 140, protein: 1.5, type: 'Est', servingSize: '1 roll (25g)', description: 'Betel leaf parcel folded with candied fruits, sweet fennel, and aromatic spices' },

    // --- 2. Indian Cuisine (f176-f200) ---
    { id: 'f176', name: 'Butter Chicken (\u09AC\u09BE\u099F\u09BE\u09B0 \u099A\u09BF\u0995\u09C7\u09A8)', category: 'Meat', caloriesPer100g: 220, protein: 15.0, type: 'Est', servingSize: '150g', description: 'Tandoori chicken chunks simmered in a velvety butter, tomato, and cashew gravy', cuisine: 'Indian' },
    { id: 'f177', name: 'Chicken Tikka Masala (\u099A\u09BF\u0995\u09C7\u09A8 \u099F\u09BF\u0995\u09CD\u0995\u09BE \u09AE\u09B8\u09B2\u09BE)', category: 'Meat', caloriesPer100g: 205, protein: 16.0, type: 'Est', servingSize: '150g', description: 'Char-grilled spiced chicken skewers simmered in onion and bell pepper gravy', cuisine: 'Indian' },
    { id: 'f178', name: 'Tandoori Chicken (\u09A4\u09A8\u09CD\u09A6\u09C1\u09B0\u09BF \u099A\u09BF\u0995\u09C7\u09A8)', category: 'Meat', caloriesPer100g: 175, protein: 24.0, type: 'Est', servingSize: '1 pc (150g)', description: 'Yogurt and tandoori-spice marinated chicken roasted dry in a clay oven', cuisine: 'Indian' },
    { id: 'f179', name: 'Rogan Josh (\u09B0\u09CB\u0997\u09BE\u09A8 \u099C\u09CB\u09B6)', category: 'Meat', caloriesPer100g: 235, protein: 18.0, type: 'Est', servingSize: '150g', description: 'Kashmiri slow-braised lamb stew infused with cloves, fennel, and Kashmiri chilies', cuisine: 'Indian' },
    { id: 'f180', name: 'Paneer Butter Masala (\u09AA\u09A8\u09BF\u09B0 \u09AC\u09BE\u099F\u09BE\u09B0 \u09AE\u09B8\u09B2\u09BE)', category: 'Dairy', caloriesPer100g: 260, protein: 8.5, type: 'Est', servingSize: '150g', description: 'Fresh cottage cheese cubes simmered in a spiced tomato-cashew butter sauce', cuisine: 'Indian' },
    { id: 'f181', name: 'Palak Paneer (\u09AA\u09BE\u09B2\u0995 \u09AA\u09A8\u09BF\u09B0)', category: 'Veg', caloriesPer100g: 190, protein: 7.5, type: 'Est', servingSize: '150g', description: 'Fresh cottage cheese cubes simmered in seasoned pureed spinach gravy', cuisine: 'Indian' },
    { id: 'f182', name: 'Dal Makhani (\u09A1\u09BE\u09B2 \u09AE\u09BE\u0996\u09BE\u09A8\u09BF)', category: 'Lentils', caloriesPer100g: 165, protein: 6.0, type: 'Est', servingSize: '150g', description: 'Slow-cooked whole black lentils and kidney beans with butter and cream', cuisine: 'Indian' },
    { id: 'f183', name: 'Dal Tadka (\u09A1\u09BE\u09B2 \u09A4\u09A1\u09BC\u0995\u09BE)', category: 'Lentils', caloriesPer100g: 120, protein: 5.5, type: 'Est', servingSize: '150g', description: 'Yellow split pigeon peas tempered with sizzling ghee, cumin, garlic, and dried chilies', cuisine: 'Indian' },
    { id: 'f184', name: 'Chana Masala (\u099A\u09BE\u09A8\u09BE \u09AE\u09B8\u09B2\u09BE)', category: 'Lentils', caloriesPer100g: 155, protein: 6.5, type: 'Est', servingSize: '150g', description: 'White chickpeas simmered in a tangy dried-mango, onion, and garam masala gravy', cuisine: 'Indian' },
    { id: 'f185', name: 'Aloo Gobi (\u0986\u09B2\u09C1 \u0997\u09CB\u09AC\u09BF)', category: 'Veg', caloriesPer100g: 115, protein: 2.5, type: 'Est', servingSize: '150g', description: 'Dry-spiced potato cubes and cauliflower florets saut\u00E9ed with turmeric and cumin', cuisine: 'Indian' },
    { id: 'f186', name: 'Baingan Bharta (\u09AC\u09C7\u0997\u09C1\u09A8 \u09AD\u09B0\u09CD\u09A4\u09BE - \u09AD\u09BE\u09B0\u09A4\u09C0\u09DF \u09B8\u09CD\u099F\u09BE\u0987\u09B2)', category: 'Veg', caloriesPer100g: 105, protein: 2.0, type: 'Est', servingSize: '120g', description: 'Smoky clay-roasted eggplant pulp mashed with green peas, onions, and spices', cuisine: 'Indian' },
    { id: 'f187', name: 'Masala Dosa (\u09AE\u09B8\u09B2\u09BE \u09A6\u09CB\u09B8\u09BE)', category: 'Bread', caloriesPer100g: 185, protein: 4.0, type: 'Est', servingSize: '1 roll (150g)', description: 'Crispy fermented rice and lentil crepe stuffed with spiced mashed potato', cuisine: 'Indian' },
    { id: 'f188', name: 'Plain Dosa (\u09AA\u09CD\u09B2\u09C7\u09A8 \u09A6\u09CB\u09B8\u09BE)', category: 'Bread', caloriesPer100g: 160, protein: 3.5, type: 'Est', servingSize: '1 pc (100g)', description: 'Golden thin South Indian fermented rice-lentil crepe', cuisine: 'Indian' },
    { id: 'f189', name: 'Idli with Sambar (\u0987\u09A1\u09B2\u09BF \u0993 \u09B8\u09AE\u09CD\u09AC\u09B0)', category: 'Bread', caloriesPer100g: 130, protein: 4.5, type: 'Est', servingSize: '2 pcs w/ sambar', description: 'Steamed fluffy fermented rice cakes served with aromatic vegetable-lentil broth', cuisine: 'Indian' },
    { id: 'f190', name: 'Medu Vada (\u09AE\u09C7\u09A6\u09C1 \u09AC\u09A1\u09BC\u09BE)', category: 'Snacks', caloriesPer100g: 275, protein: 8.0, type: 'Est', servingSize: '2 pcs (90g)', description: 'Crisp savory lentil fritters spiced with black peppercorns and curry leaves', cuisine: 'Indian' },
    { id: 'f191', name: 'Vegetable Upma (\u09B8\u09AC\u099C\u09BF \u0989\u09AA\u09AE\u09BE)', category: 'Rice', caloriesPer100g: 145, protein: 3.5, type: 'Est', servingSize: '150g', description: 'Roasted semolina cooked with diced vegetables, mustard seeds, and cashews', cuisine: 'Indian' },
    { id: 'f192', name: 'Garlic Naan (\u0997\u09BE\u09B0\u09CD\u09B2\u09BF\u0995 \u09A8\u09BE\u09A8)', category: 'Bread', caloriesPer100g: 310, protein: 8.5, type: 'Est', servingSize: '1 pc (90g)', description: 'Clay oven flatbread brushed with crushed roasted garlic butter and cilantro', cuisine: 'Indian' },
    { id: 'f193', name: 'Bhatura (\u09AD\u09BE\u099F\u09C1\u09B0\u09C7 / \u09AD\u09BE\u099F\u09C1\u09B0\u09BE)', category: 'Bread', caloriesPer100g: 345, protein: 7.5, type: 'Est', servingSize: '1 pc (100g)', description: 'Fluffy deep-fried leavened sourdough bread typically paired with chole', cuisine: 'Indian' },
    { id: 'f194', name: 'Lemon Rice (\u09B2\u09C7\u09AE\u09A8 \u09B0\u09BE\u0987\u09B8)', category: 'Rice', caloriesPer100g: 160, protein: 3.0, type: 'Est', servingSize: '1 plate (150g)', description: 'South Indian tempered rice tossed with fresh lemon juice, chana dal, and curry leaves', cuisine: 'Indian' },
    { id: 'f195', name: 'Pav Bhaji (\u09AA\u09BE\u09AD \u09AD\u09BE\u099C\u09BF)', category: 'Snacks', caloriesPer100g: 210, protein: 4.0, type: 'Est', servingSize: '1 plate (200g)', description: 'Spiced mashed mixed vegetable butter gravy served with toasted buttered pav rolls', cuisine: 'Indian' },
    { id: 'f196', name: 'Aloo Tikki Chaat (\u0986\u09B2\u09C1 \u099F\u09BF\u0995\u09CD\u0995\u09BF \u099A\u09BE\u099F)', category: 'Snacks', caloriesPer100g: 185, protein: 3.5, type: 'Est', servingSize: '1 plate (150g)', description: 'Pan-griddled spiced potato patties with sweetened yogurt, tamarind chutney, and sev', cuisine: 'Indian' },
    { id: 'f197', name: 'Gulab Jamun (\u0997\u09C1\u09B2\u09BE\u09AC \u099C\u09BE\u09AE\u09C1\u09A8)', category: 'Snacks', caloriesPer100g: 380, protein: 4.5, type: 'Est', servingSize: '2 pcs (70g)', description: 'Deep-fried milk-solid dumplings soaked in rose-cardamom sugar syrup', cuisine: 'Indian' },
    { id: 'f198', name: 'Rasgulla (\u09B0\u09B8\u0997\u09CB\u09B2\u09CD\u09B2\u09BE)', category: 'Dairy', caloriesPer100g: 185, protein: 4.0, type: 'Est', servingSize: '2 pcs (80g)', description: 'Spongy fresh cottage cheese chenna balls simmered in light sugar syrup', cuisine: 'Indian' },
    { id: 'f199', name: 'Rasmalai (\u09B0\u09B8\u09AE\u09BE\u09B2\u09BE\u0987)', category: 'Dairy', caloriesPer100g: 210, protein: 6.0, type: 'Est', servingSize: '2 pcs (100g)', description: 'Soft cottage cheese patties soaked in chilled saffron-cardamom clotted milk', cuisine: 'Indian' },
    { id: 'f200', name: 'Masala Chaas (\u09AE\u09B6\u09B2\u09BE \u099B\u09BE\u0981\u099A)', category: 'Drinks', caloriesPer100g: 32, protein: 1.5, type: 'Est', servingSize: '1 glass (250ml)', description: 'Savory churned yogurt beverage seasoned with roasted cumin, mint, and black salt', cuisine: 'Indian' },

    // --- 3. Chinese & Pan-Asian Cuisine (f201-f220) ---
    { id: 'f201', name: 'Egg Fried Rice (\u098F\u0997 \u09AB\u09CD\u09B0\u09BE\u0987\u09A1 \u09B0\u09BE\u0987\u09B8)', category: 'Rice', caloriesPer100g: 175, protein: 5.5, type: 'Est', servingSize: '1 plate (180g)', description: 'Wok-tossed jasmine rice with scrambled egg, scallions, and light soy sauce', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f202', name: 'Chicken Fried Rice (\u099A\u09BF\u0995\u09C7\u09A8 \u09AB\u09CD\u09B0\u09BE\u0987\u09A1 \u09B0\u09BE\u0987\u09B8)', category: 'Rice', caloriesPer100g: 190, protein: 8.5, type: 'Est', servingSize: '1 plate (180g)', description: 'Wok-tossed rice with tender diced chicken breast, carrots, peas, and soy sauce', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f203', name: 'Chicken Chow Mein (\u099A\u09BF\u0995\u09C7\u09A8 \u099A\u09BE\u0989\u09AE\u09BF\u09A8)', category: 'Meat', caloriesPer100g: 185, protein: 9.0, type: 'Est', servingSize: '1 plate (180g)', description: 'Stir-fried egg noodles with shredded chicken, julienned cabbage, and bean sprouts', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f204', name: 'Kung Pao Chicken (\u0995\u09C1\u0982 \u09AA\u09BE\u0993 \u099A\u09BF\u0995\u09C7\u09A8)', category: 'Meat', caloriesPer100g: 195, protein: 14.5, type: 'Est', servingSize: '180g', description: 'Szechuan diced chicken stir-fried with roasted peanuts, dried chilies, and scallions', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f205', name: 'Sweet and Sour Chicken (\u09B8\u09C1\u0987\u099F \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1 \u09B8\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 \u099A\u09BF\u0995\u09C7\u09A8)', category: 'Meat', caloriesPer100g: 230, protein: 12.0, type: 'Est', servingSize: '180g', description: 'Crispy battered chicken bites tossed in pineapple and bell pepper sweet glaze', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f206', name: 'Szechuan Beef (\u09B8\u09BF\u099A\u09C1\u09AF\u09BC\u09BE\u09A8 \u09AC\u09BF\u09AB)', category: 'Meat', caloriesPer100g: 240, protein: 16.0, type: 'Est', servingSize: '180g', description: 'Flank steak strips stir-fried with fiery Szechuan peppercorns, garlic, and chilies', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f207', name: 'Beef and Broccoli (\u09AC\u09BF\u09AB \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1 \u09AC\u09CD\u09B0\u0995\u09B2\u09BF)', category: 'Meat', caloriesPer100g: 170, protein: 14.0, type: 'Est', servingSize: '200g', description: 'Marinated beef slices flash-seared with fresh broccoli florets in ginger-garlic sauce', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f208', name: 'Crispy Chilli Chicken (\u099A\u09BF\u09B2\u09BF \u099A\u09BF\u0995\u09C7\u09A8)', category: 'Meat', caloriesPer100g: 225, protein: 15.0, type: 'Est', servingSize: '180g', description: 'Indo-Chinese golden fried chicken tossed with slit green chilies, onions, and capsicum', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f209', name: 'Dim Sum / Steamed Dumplings (\u09A1\u09BF\u09AE \u09B8\u09BE\u09AE / \u09AE\u09CB\u09AE\u09CB)', category: 'Snacks', caloriesPer100g: 175, protein: 9.0, type: 'Est', servingSize: '4 pcs (120g)', description: 'Steamed thin wheat-starch wrappers packed with seasoned minced chicken and scallions', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f210', name: 'Fried Spring Rolls (\u09B8\u09CD\u09AA\u09CD\u09B0\u09BF\u0982 \u09B0\u09CB\u09B2)', category: 'Snacks', caloriesPer100g: 250, protein: 4.5, type: 'Est', servingSize: '2 pcs (80g)', description: 'Golden crispy fried rolls stuffed with shredded cabbage, carrots, and glass noodles', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f211', name: 'Hot and Sour Soup (\u09B9\u099F \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1 \u09B8\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 \u09B8\u09CD\u09AF\u09C1\u09AA)', category: 'Meat', caloriesPer100g: 65, protein: 4.5, type: 'Est', servingSize: '1 bowl (200ml)', description: 'Spicy and tangy broth with tofu strips, shredded chicken, mushrooms, and egg ribbons', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f212', name: 'Chicken Corn Soup (\u099A\u09BF\u0995\u09C7\u09A8 \u0995\u09B0\u09CD\u09A8 \u09B8\u09CD\u09AF\u09C1\u09AA)', category: 'Meat', caloriesPer100g: 75, protein: 4.0, type: 'Est', servingSize: '1 bowl (200ml)', description: 'Velvety chicken broth with sweet cream-style sweetcorn and whisked egg threads', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f213', name: 'Wonton Soup (\u0993\u09AF\u09BC\u09BE\u09A8\u09A4\u09BE\u09A8 \u09B8\u09CD\u09AF\u09C1\u09AA)', category: 'Meat', caloriesPer100g: 70, protein: 5.0, type: 'Est', servingSize: '1 bowl (250ml)', description: 'Clear savory chicken broth with boiled meat-filled wonton dumplings and bok choy', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f214', name: 'Steamed Bao Buns (\u09B8\u09CD\u099F\u09BF\u09AE\u09A1 \u09AC\u09BE\u0993 \u09AC\u09BE\u09A8)', category: 'Bread', caloriesPer100g: 240, protein: 7.0, type: 'Est', servingSize: '1 bun (80g)', description: 'Fluffy steamed yeast buns filled with braised chicken or savory vegetables', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f215', name: 'Mapo Tofu (\u09AE\u09CD\u09AF\u09BE\u09AA\u09CB \u099F\u09CB\u09AB\u09C1)', category: 'Veg', caloriesPer100g: 135, protein: 8.0, type: 'Est', servingSize: '180g', description: 'Silken tofu cubes braised in fermented chili bean paste and Szechuan pepper sauce', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f216', name: 'Stir-Fried Bok Choy (\u09AC\u09CB\u0995 \u099A\u09AF\u09BC \u09AD\u09BE\u099C\u09BF)', category: 'Veg', caloriesPer100g: 45, protein: 1.8, type: 'Est', servingSize: '120g', description: 'Fresh baby bok choy flash-fried with minced garlic and a dash of sesame oil', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f217', name: 'Honey Glazed Chicken Wings (\u09B9\u09BE\u09A8\u09BF \u099A\u09BF\u0995\u09C7\u09A8 \u0989\u0987\u0982\u09B8)', category: 'Meat', caloriesPer100g: 270, protein: 18.0, type: 'Est', servingSize: '4 pcs (150g)', description: 'Oven-baked wings glazed with pure honey, garlic, ginger, and soy sauce', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f218', name: 'Egg Foo Young (\u099A\u09C0\u09A8\u09BE \u098F\u0997 \u09AB\u09C1 \u0987\u09AF\u09BC\u0982 \u0985\u09AE\u09B2\u09C7\u099F)', category: 'Egg', caloriesPer100g: 165, protein: 9.5, type: 'Est', servingSize: '1 portion (150g)', description: 'Chinese-style vegetable and bean sprout egg pancake topped with savory brown gravy', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f219', name: 'Shrimp Toast (\u09AA\u09CD\u09B0\u09A8 \u099F\u09CB\u09B8\u09CD\u099F)', category: 'Snacks', caloriesPer100g: 315, protein: 9.0, type: 'Est', servingSize: '2 pcs (70g)', description: 'Triangular bread topped with seasoned minced shrimp paste and sesame seeds', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f220', name: 'Oolong Tea (\u0989\u09B2\u0982 \u099A\u09BE)', category: 'Drinks', caloriesPer100g: 1, protein: 0.0, type: 'Ref', servingSize: '1 cup (200ml)', description: 'Traditional semi-fermented loose leaf Chinese tea brewed hot with floral aroma', cuisine: 'Chinese & Pan-Asian' },

    // --- 4. Italian Cuisine & Mediterranean Staples (f221-f240) ---
    { id: 'f221', name: 'Spaghetti Bolognese (\u09B8\u09CD\u09AA\u09CD\u09AF\u09BE\u0997\u09C7\u099F\u09BF \u09AC\u09CB\u09B2\u09CB\u09A8\u09BF\u099C)', category: 'Meat', caloriesPer100g: 155, protein: 8.5, type: 'Est', servingSize: '1 plate (180g)', description: 'Al dente spaghetti topped with slow-simmered minced beef, herb, and tomato ragu', cuisine: 'Italian & Mediterranean' },
    { id: 'f222', name: 'Fettuccine Alfredo (\u09AB\u09C7\u09A4\u09C1\u099A\u09BF\u09A8\u09BF \u0986\u09B2\u09AB\u09CD\u09B0\u09C7\u09A1\u09CB)', category: 'Bread', caloriesPer100g: 215, protein: 6.5, type: 'Est', servingSize: '1 plate (180g)', description: 'Ribbons of pasta tossed in rich heavy cream, pure butter, and parmesan cheese sauce', cuisine: 'Italian & Mediterranean' },
    { id: 'f223', name: 'Penne Arrabbiata (\u09AA\u09C7\u09A8\u09C7 \u0985\u09CD\u09AF\u09BE\u09B0\u09BE\u09AC\u09BF\u09AF\u09BC\u09BE\u099F\u09BE)', category: 'Bread', caloriesPer100g: 135, protein: 4.5, type: 'Est', servingSize: '1 plate (180g)', description: 'Penne pasta coated with spicy crushed tomato, garlic, olive oil, and red chili sauce', cuisine: 'Italian & Mediterranean' },
    { id: 'f224', name: 'Lasagna Bolognese (\u09B2\u09BE\u099C\u09BE\u09A8\u09BF\u09AF\u09BC\u09BE \u09AC\u09CB\u09B2\u09CB\u09A8\u09BF\u099C)', category: 'Meat', caloriesPer100g: 195, protein: 11.0, type: 'Est', servingSize: '1 slice (180g)', description: 'Baked pasta sheets layered with minced beef sauce, bechamel, and melted mozzarella', cuisine: 'Italian & Mediterranean' },
    { id: 'f225', name: 'Spaghetti Carbonara (\u09B8\u09CD\u09AA\u09CD\u09AF\u09BE\u0997\u09C7\u099F\u09BF \u0995\u09BE\u09B0\u09CD\u09AC\u09CB\u09A8\u09BE\u09B0\u09BE)', category: 'Meat', caloriesPer100g: 230, protein: 10.5, type: 'Est', servingSize: '1 plate (180g)', description: 'Spaghetti tossed with egg yolks, aged pecorino cheese, and cracked black pepper', cuisine: 'Italian & Mediterranean' },
    { id: 'f226', name: 'Margherita Pizza (\u09AE\u09BE\u09B0\u09CD\u0997\u09BE\u09B0\u09BF\u099F\u09BE \u09AA\u09BF\u099C\u09CD\u099C\u09BE)', category: 'Snacks', caloriesPer100g: 250, protein: 9.5, type: 'Est', servingSize: '1 slice (100g)', description: 'Thin-crust pizza topped with San Marzano tomatoes, fresh mozzarella, and sweet basil', cuisine: 'Italian & Mediterranean' },
    { id: 'f227', name: 'Pepperoni Pizza (\u09AA\u09C7\u09AA\u09BE\u09B0\u09CB\u09A8\u09BF \u09AA\u09BF\u099C\u09CD\u099C\u09BE)', category: 'Snacks', caloriesPer100g: 290, protein: 12.0, type: 'Est', servingSize: '1 slice (110g)', description: 'Crispy pizza crust topped with rich tomato sauce, mozzarella, and cured beef pepperoni', cuisine: 'Italian & Mediterranean' },
    { id: 'f228', name: 'Mushroom Risotto (\u09AE\u09BE\u09B6\u09B0\u09C1\u09AE \u09B0\u09BF\u09B8\u09CB\u09A4\u09CD\u09A4\u09CB)', category: 'Rice', caloriesPer100g: 160, protein: 4.0, type: 'Est', servingSize: '1 plate (180g)', description: 'Creamy Arborio rice simmered with wild mushrooms, garlic, and parmesan', cuisine: 'Italian & Mediterranean' },
    { id: 'f229', name: 'Minestrone Soup (\u09AE\u09BF\u09A8\u09C7\u09B8\u09CD\u099F\u09CD\u09B0\u09CB\u09A8 \u09B8\u09CD\u09AF\u09C1\u09AA)', category: 'Veg', caloriesPer100g: 55, protein: 2.5, type: 'Est', servingSize: '1 bowl (250ml)', description: 'Hearty vegetable broth loaded with beans, carrots, zucchini, tomatoes, and pasta shells', cuisine: 'Italian & Mediterranean' },
    { id: 'f230', name: 'Caprese Salad (\u0995\u09BE\u09AA\u09CD\u09B0\u09C7\u09B8\u09C7 \u09B8\u09BE\u09B2\u09BE\u09A6)', category: 'Dairy', caloriesPer100g: 175, protein: 8.0, type: 'Est', servingSize: '150g', description: 'Fresh mozzarella slices paired with ripe tomatoes, sweet basil, and extra virgin olive oil', cuisine: 'Italian & Mediterranean' },
    { id: 'f231', name: 'Garlic Bread with Cheese (\u099A\u09BF\u099C\u09BF \u0997\u09BE\u09B0\u09CD\u09B2\u09BF\u0995 \u09AC\u09CD\u09B0\u09C7\u09A1)', category: 'Bread', caloriesPer100g: 350, protein: 10.0, type: 'Est', servingSize: '2 slices (80g)', description: 'Crusty baguette slices topped with crushed garlic parsley butter and melted mozzarella', cuisine: 'Italian & Mediterranean' },
    { id: 'f232', name: 'Bruschetta al Pomodoro (\u09AC\u09CD\u09B0\u09C1\u09B8\u09CD\u0995\u09C7\u099F\u09BE)', category: 'Bread', caloriesPer100g: 180, protein: 4.0, type: 'Est', servingSize: '2 pcs (90g)', description: 'Toasted rustic bread rubbed with garlic and topped with diced balsamic tomatoes and basil', cuisine: 'Italian & Mediterranean' },
    { id: 'f233', name: 'Spinach and Ricotta Ravioli (\u09B0\u09BE\u09AD\u09BF\u0993\u09B2\u09BF)', category: 'Bread', caloriesPer100g: 165, protein: 6.5, type: 'Est', servingSize: '1 plate (180g)', description: 'Stuffed pasta pillows filled with ricotta cheese and spinach in butter sage sauce', cuisine: 'Italian & Mediterranean' },
    { id: 'f234', name: 'Chicken Parmigiana (\u099A\u09BF\u0995\u09C7\u09A8 \u09AA\u09BE\u09B0\u09AE\u09BF\u099C\u09BF\u09AF\u09BC\u09BE\u09A8\u09BE)', category: 'Meat', caloriesPer100g: 210, protein: 18.0, type: 'Est', servingSize: '1 cutlet (160g)', description: 'Breaded chicken breast baked with marinara sauce and bubbly melted cheese', cuisine: 'Italian & Mediterranean' },
    { id: 'f235', name: 'Tiramisu (\u09A4\u09BF\u09B0\u09BE\u09AE\u09BF\u09B8\u09C1)', category: 'Snacks', caloriesPer100g: 290, protein: 4.5, type: 'Est', servingSize: '1 slice (100g)', description: 'Espresso-soaked ladyfingers layered with whipped mascarpone cream and cocoa powder', cuisine: 'Italian & Mediterranean' },
    { id: 'f236', name: 'Panna Cotta (\u09AA\u09CD\u09AF\u09BE\u09A8\u09BE \u0995\u09CB\u099F\u09BE)', category: 'Dairy', caloriesPer100g: 220, protein: 3.5, type: 'Est', servingSize: '1 cup (120g)', description: 'Chilled sweetened cream custard set with gelatin and topped with berry puree', cuisine: 'Italian & Mediterranean' },
    { id: 'f237', name: 'Cannoli (\u09B8\u09BF\u09B8\u09BF\u09B2\u09BF\u09AF\u09BC\u09BE\u09A8 \u0995\u09CD\u09AF\u09BE\u09A8\u09CB\u09B2\u09BF)', category: 'Snacks', caloriesPer100g: 320, protein: 6.0, type: 'Est', servingSize: '1 pc (45g)', description: 'Crispy fried Sicilian pastry tubes filled with sweet ricotta cream and chocolate chips', cuisine: 'Italian & Mediterranean' },
    { id: 'f238', name: 'Espresso (\u098F\u09B8\u09AA\u09CD\u09B0\u09C7\u09B8\u09CB \u0995\u09AB\u09BF)', category: 'Drinks', caloriesPer100g: 9, protein: 0.1, type: 'Ref', servingSize: '1 shot (30ml) (~3 kcal)', description: 'Concentrated rich black coffee brewed under high water pressure (USDA FDC #171891)', cuisine: 'Italian & Mediterranean' },
    { id: 'f239', name: 'Cappuccino (\u0995\u09CD\u09AF\u09BE\u09AA\u09C1\u099A\u09BF\u09A8\u09CB)', category: 'Drinks', caloriesPer100g: 45, protein: 3.0, type: 'Est', servingSize: '1 cup (180ml)', description: 'Espresso topped with equal parts steamed milk and velvety milk microfoam', cuisine: 'Italian & Mediterranean' },
    { id: 'f240', name: 'Focaccia Bread (\u09AB\u09CB\u0995\u09BE\u09B8\u09BF\u09AF\u09BC\u09BE \u09B0\u09C1\u099F\u09BF)', category: 'Bread', caloriesPer100g: 280, protein: 7.5, type: 'Est', servingSize: '1 slice (70g)', description: 'Oven-baked flat bread dimpled and infused with olive oil, rosemary, and sea salt', cuisine: 'Italian & Mediterranean' },

    // --- 5. Japanese Cuisine (f241-f260) ---
    { id: 'f241', name: 'Salmon Nigiri Sushi (\u09B8\u09CD\u09AF\u09BE\u09AE\u09A8 \u09A8\u09BF\u0997\u09BF\u09B0\u09BF \u09B8\u09C1\u09B6\u09BF)', category: 'Fish', caloriesPer100g: 170, protein: 7.0, type: 'Est', servingSize: '2 pcs (70g)', description: 'Thinly sliced fresh raw salmon hand-pressed over seasoned sushi rice', cuisine: 'Japanese' },
    { id: 'f242', name: 'Tuna Nigiri Sushi (\u099F\u09C1\u09A8\u09BE \u09A8\u09BF\u0997\u09BF\u09B0\u09BF \u09B8\u09C1\u09B6\u09BF)', category: 'Fish', caloriesPer100g: 155, protein: 8.5, type: 'Est', servingSize: '2 pcs (70g)', description: 'Lean fresh yellowfin tuna loin served over seasoned vinegared rice', cuisine: 'Japanese' },
    { id: 'f243', name: 'California Roll (\u0995\u09CD\u09AF\u09BE\u09B2\u09BF\u09AB\u09CB\u09B0\u09CD\u09A8\u09BF\u09AF\u09BC\u09BE \u09B0\u09CB\u09B2)', category: 'Rice', caloriesPer100g: 165, protein: 4.5, type: 'Est', servingSize: '6 pcs (180g)', description: 'Inside-out sushi roll with imitation crab, ripe avocado, and crisp cucumber', cuisine: 'Japanese' },
    { id: 'f244', name: 'Salmon Avocado Roll (\u09B8\u09CD\u09AF\u09BE\u09AE\u09A8 \u0985\u09CD\u09AF\u09BE\u09AD\u09CB\u0995\u09BE\u09A1\u09CB \u09B0\u09CB\u09B2)', category: 'Rice', caloriesPer100g: 185, protein: 6.5, type: 'Est', servingSize: '6 pcs (180g)', description: 'Nori seaweed rolled with fresh salmon, creamy avocado, and seasoned sushi rice', cuisine: 'Japanese' },
    { id: 'f245', name: 'Chicken Ramen (\u099A\u09BF\u0995\u09C7\u09A8 \u09B0\u09BE\u09AE\u09C7\u09A8)', category: 'Meat', caloriesPer100g: 140, protein: 8.5, type: 'Est', servingSize: '1 bowl (300g)', description: 'Wheat noodles in rich chicken dashi broth with soft-boiled egg, nori, and scallions', cuisine: 'Japanese' },
    { id: 'f246', name: 'Miso Soup (\u09AE\u09BF\u09B8\u09CB \u09B8\u09CD\u09AF\u09C1\u09AA)', category: 'Veg', caloriesPer100g: 40, protein: 2.5, type: 'Est', servingSize: '1 bowl (180ml)', description: 'Traditional fermented soybean paste broth with silken tofu cubes and wakame seaweed', cuisine: 'Japanese' },
    { id: 'f247', name: 'Chicken Teriyaki (\u099A\u09BF\u0995\u09C7\u09A8 \u09A4\u09C7\u09B0\u09BF\u09AF\u09BC\u09BE\u0995\u09BF)', category: 'Meat', caloriesPer100g: 195, protein: 19.0, type: 'Est', servingSize: '160g', description: 'Pan-seared chicken thighs glazed in sweet mirin, soy sauce, and ginger', cuisine: 'Japanese' },
    { id: 'f248', name: 'Beef Teriyaki (\u09AC\u09BF\u09AB \u09A4\u09C7\u09B0\u09BF\u09AF\u09BC\u09BE\u0995\u09BF)', category: 'Meat', caloriesPer100g: 225, protein: 21.0, type: 'Est', servingSize: '160g', description: 'Seared sirloin beef strips glazed with caramelized teriyaki sauce', cuisine: 'Japanese' },
    { id: 'f249', name: 'Shrimp Tempura (\u09AA\u09CD\u09B0\u09A8 \u09A4\u09C7\u09AE\u09CD\u09AA\u09C1\u09B0\u09BE)', category: 'Fish', caloriesPer100g: 240, protein: 12.0, type: 'Est', servingSize: '3 pcs (100g)', description: 'Fresh tiger prawns dipped in light cold batter and deep-fried to golden crisp', cuisine: 'Japanese' },
    { id: 'f250', name: 'Vegetable Tempura (\u09B8\u09AC\u099C\u09BF \u09A4\u09C7\u09AE\u09CD\u09AA\u09C1\u09B0\u09BE)', category: 'Veg', caloriesPer100g: 210, protein: 3.5, type: 'Est', servingSize: '100g', description: 'Assorted sweet potato, eggplant, and lotus root in crispy tempura batter', cuisine: 'Japanese' },
    { id: 'f251', name: 'Chicken Katsu Curry (\u099A\u09BF\u0995\u09C7\u09A8 \u0995\u09BE\u09A4\u09B8\u09C1 \u0995\u09BE\u09B0\u09BF)', category: 'Meat', caloriesPer100g: 230, protein: 11.5, type: 'Est', servingSize: '1 plate (250g)', description: 'Panko-breaded crispy fried chicken cutlet served with thick Japanese curry sauce', cuisine: 'Japanese' },
    { id: 'f252', name: 'Gyoza / Pan-Fried Dumplings (\u0997\u09BF\u0993\u099C\u09BE)', category: 'Snacks', caloriesPer100g: 195, protein: 8.5, type: 'Est', servingSize: '5 pcs (120g)', description: 'Crescent-shaped chicken dumplings, pan-seared crispy on bottom and steamed', cuisine: 'Japanese' },
    { id: 'f253', name: 'Yakitori / Chicken Skewers (\u0987\u09AF\u09BC\u09BE\u0995\u09BF\u09A4\u09B0\u09BF)', category: 'Meat', caloriesPer100g: 180, protein: 20.0, type: 'Est', servingSize: '2 skewers (90g)', description: 'Bite-sized skewered chicken grilled over charcoal and brushed with tare sauce', cuisine: 'Japanese' },
    { id: 'f254', name: 'Edamame (\u09B8\u09AC\u09C1\u099C \u09B8\u09AF\u09BC\u09BE\u09AC\u09BF\u09A8 \u09B8\u09C7\u09A6\u09CD\u09A7)', category: 'Veg', caloriesPer100g: 121, protein: 11.9, type: 'Ref', servingSize: '1 bowl (100g)', description: 'Tender young green soybeans steamed in pods and sprinkled with coarse sea salt (edible portion)', cuisine: 'Japanese' },
    { id: 'f255', name: 'Chicken Udon Noodle Soup (\u099A\u09BF\u0995\u09C7\u09A8 \u0989\u09A6\u09A8)', category: 'Meat', caloriesPer100g: 125, protein: 7.5, type: 'Est', servingSize: '1 bowl (280g)', description: 'Thick chewy wheat flour noodles served in a savory dashi and mirin soy broth', cuisine: 'Japanese' },
    { id: 'f256', name: 'Chicken Katsu Sando (\u099C\u09BE\u09AA\u09BE\u09A8\u09BF\u099C \u099A\u09BF\u0995\u09C7\u09A8 \u0995\u09BE\u09A4\u09B8\u09C1 \u09B8\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u0989\u0987\u099A)', category: 'Snacks', caloriesPer100g: 245, protein: 12.0, type: 'Est', servingSize: '1 sandwich (150g)', description: 'Crispy panko chicken cutlet with tonkatsu sauce and shredded cabbage between soft Japanese milk bread', cuisine: 'Japanese' },
    { id: 'f257', name: 'Oyakodon (\u099A\u09BF\u0995\u09C7\u09A8 \u0993 \u09A1\u09BF\u09AE\u09C7\u09B0 \u09B0\u09BE\u0987\u09B8 \u09AC\u09CB\u09B2)', category: 'Rice', caloriesPer100g: 165, protein: 9.0, type: 'Est', servingSize: '1 bowl (250g)', description: 'Steamed white rice topped with simmered chicken and softly set egg in dashi', cuisine: 'Japanese' },
    { id: 'f258', name: 'Japanese Fried Chicken / Karaage (\u0995\u09BE\u09B0\u09BE\u0997\u09C7)', category: 'Meat', caloriesPer100g: 260, protein: 18.0, type: 'Est', servingSize: '120g', description: 'Crispy ginger and soy-marinated chicken bites fried with potato starch', cuisine: 'Japanese' },
    { id: 'f259', name: 'Matcha Latte (\u09AE\u09BE\u099A\u09BE \u09B2\u09BE\u09A4\u09C7)', category: 'Drinks', caloriesPer100g: 65, protein: 3.0, type: 'Est', servingSize: '1 cup (220ml)', description: 'Whisked Japanese ceremonial green tea powder blended with steamed milk', cuisine: 'Japanese' },
    { id: 'f260', name: 'Japanese Souffle Pancakes (\u099C\u09BE\u09AA\u09BE\u09A8\u09BF\u099C \u09B8\u09C1\u09AB\u09B2\u09C7 \u09AA\u09CD\u09AF\u09BE\u09A8\u0995\u09C7\u0995)', category: 'Snacks', caloriesPer100g: 210, protein: 6.0, type: 'Est', servingSize: '2 pancakes (120g)', description: 'Fluffy, airy souffle pancakes made with whipped meringue and served with light butter and syrup', cuisine: 'Japanese' },

    // --- 6. Thai Cuisine (f261-f275) ---
    { id: 'f261', name: 'Pad Thai with Shrimp (\u09AA\u09CD\u09AF\u09BE\u09A1 \u09A5\u09BE\u0987)', category: 'Fish', caloriesPer100g: 195, protein: 9.0, type: 'Est', servingSize: '1 plate (180g)', description: 'Stir-fried flat rice noodles with prawns, tofu, egg, bean sprouts, and crushed peanuts', cuisine: 'Thai' },
    { id: 'f262', name: 'Tom Yum Goong (\u099F\u09AE \u0987\u09AF\u09BC\u09BE\u09AE \u09B8\u09CD\u09AF\u09C1\u09AA)', category: 'Fish', caloriesPer100g: 65, protein: 5.5, type: 'Est', servingSize: '1 bowl (250ml)', description: 'Spicy and sour lemongrass broth infused with lime leaves, galangal, chilies, and shrimp', cuisine: 'Thai' },
    { id: 'f263', name: 'Tom Kha Gai (\u099F\u09AE \u0996\u09BE \u0995\u09BE\u0987 \u09B8\u09CD\u09AF\u09C1\u09AA)', category: 'Meat', caloriesPer100g: 110, protein: 6.5, type: 'Est', servingSize: '1 bowl (250ml)', description: 'Creamy coconut milk soup simmered with chicken breast, galangal, and mushrooms', cuisine: 'Thai' },
    { id: 'f264', name: 'Thai Green Chicken Curry (\u09A5\u09BE\u0987 \u0997\u09CD\u09B0\u09BF\u09A8 \u0995\u09BE\u09B0\u09BF)', category: 'Meat', caloriesPer100g: 175, protein: 12.0, type: 'Est', servingSize: '1 bowl (180g)', description: 'Tender chicken and Thai eggplants cooked in spicy coconut green curry paste', cuisine: 'Thai' },
    { id: 'f265', name: 'Thai Red Chicken Curry (\u09A5\u09BE\u0987 \u09B0\u09C7\u09A1 \u0995\u09BE\u09B0\u09BF)', category: 'Meat', caloriesPer100g: 185, protein: 12.0, type: 'Est', servingSize: '1 bowl (180g)', description: 'Sliced chicken simmered in dried red chili paste, bamboo shoots, and coconut cream', cuisine: 'Thai' },
    { id: 'f266', name: 'Massaman Beef Curry (\u09AE\u09BE\u09B8\u09BE\u09AE\u09BE\u09A8 \u09AC\u09BF\u09AB \u0995\u09BE\u09B0\u09BF)', category: 'Meat', caloriesPer100g: 215, protein: 14.0, type: 'Est', servingSize: '1 bowl (180g)', description: 'Mild Southern Thai beef curry with whole baby potatoes and roasted peanuts', cuisine: 'Thai' },
    { id: 'f267', name: 'Som Tum / Green Papaya Salad (\u09B8\u09CB\u09AE \u09A4\u09BE\u09AE \u09B8\u09BE\u09B2\u09BE\u09A6)', category: 'Veg', caloriesPer100g: 60, protein: 2.0, type: 'Est', servingSize: '150g', description: 'Shredded unripe green papaya pounded with garlic, bird eye chilies, lime, and peanuts', cuisine: 'Thai' },
    { id: 'f268', name: 'Pad Kra Pao / Basil Chicken (\u09A5\u09BE\u0987 \u09A4\u09C1\u09B2\u09B8\u09C0 \u099A\u09BF\u0995\u09C7\u09A8)', category: 'Meat', caloriesPer100g: 180, protein: 17.0, type: 'Est', servingSize: '160g', description: 'Minced chicken flash-fried with fresh holy basil, garlic, and chopped bird eye chilies', cuisine: 'Thai' },
    { id: 'f269', name: 'Thai Pineapple Fried Rice (\u09AA\u09BE\u0987\u09A8\u0985\u09CD\u09AF\u09BE\u09AA\u09C7\u09B2 \u09AB\u09CD\u09B0\u09BE\u0987\u09A1 \u09B0\u09BE\u0987\u09B8)', category: 'Rice', caloriesPer100g: 170, protein: 5.0, type: 'Est', servingSize: '1 plate (180g)', description: 'Jasmine rice stir-fried with sweet pineapple chunks, cashews, raisins, and curry', cuisine: 'Thai' },
    { id: 'f270', name: 'Chicken Satay (\u099A\u09BF\u0995\u09C7\u09A8 \u09B8\u09BE\u09A4\u09C7)', category: 'Meat', caloriesPer100g: 210, protein: 19.0, type: 'Est', servingSize: '3 skewers w/ sauce', description: 'Skewered turmeric-marinated chicken strips served with warm savory peanut dip', cuisine: 'Thai' },
    { id: 'f271', name: 'Thai Fish Cakes / Tod Mun Pla (\u09A5\u09BE\u0987 \u09AB\u09BF\u09B6 \u0995\u09C7\u0995)', category: 'Fish', caloriesPer100g: 200, protein: 14.0, type: 'Est', servingSize: '4 pcs (100g)', description: 'Fried spiced fish patties blended with red curry paste and thinly sliced snake beans', cuisine: 'Thai' },
    { id: 'f272', name: 'Mango Sticky Rice (\u09AE\u09CD\u09AF\u09BE\u0999\u09CD\u0997\u09CB \u09B8\u09CD\u099F\u09BF\u0995\u09BF \u09B0\u09BE\u0987\u09B8)', category: 'Rice', caloriesPer100g: 220, protein: 3.0, type: 'Est', servingSize: '1 portion (160g)', description: 'Sweet glutinous rice soaked in thick salted coconut cream with ripe mango slices', cuisine: 'Thai' },
    { id: 'f273', name: 'Thai Iced Tea (\u09A5\u09BE\u0987 \u0986\u0987\u09B8\u09A1 \u099F\u09BF)', category: 'Drinks', caloriesPer100g: 85, protein: 1.5, type: 'Est', servingSize: '1 glass (250ml)', description: 'Brewed black tea spiced with star anise and mixed with sweetened condensed milk', cuisine: 'Thai' },
    { id: 'f274', name: 'Sticky Rice with Coconut (\u09A8\u09BE\u09B0\u0995\u09C7\u09B2 \u09B8\u09CD\u099F\u09BF\u0995\u09BF \u09B0\u09BE\u0987\u09B8)', category: 'Rice', caloriesPer100g: 230, protein: 3.5, type: 'Est', servingSize: '140g', description: 'Steamed sticky sweet rice infused with pure coconut milk and toasted sesame', cuisine: 'Thai' },
    { id: 'f275', name: 'Thai Steamed Lemon Fish (\u09A5\u09BE\u0987 \u09B8\u09CD\u099F\u09BF\u09AE\u09A1 \u09B2\u09C7\u09AE\u09A8 \u09AB\u09BF\u09B6)', category: 'Fish', caloriesPer100g: 125, protein: 18.0, type: 'Est', servingSize: '1 portion (150g)', description: 'Tender white fish fillet steamed with fresh lime juice, crushed garlic, cilantro, and bird eye chilies', cuisine: 'Thai' },

    // --- 7. Mexican & Tex-Mex Cuisine (f276-f290) ---
    { id: 'f276', name: 'Beef Taco (\u09AC\u09BF\u09AB \u099F\u09CD\u09AF\u09BE\u0995\u09CB)', category: 'Meat', caloriesPer100g: 220, protein: 11.0, type: 'Est', servingSize: '2 tacos (140g)', description: 'Folded crispy corn tortilla shell packed with seasoned ground beef, lettuce, and cheddar', cuisine: 'Mexican & Tex-Mex' },
    { id: 'f277', name: 'Chicken Taco (\u099A\u09BF\u0995\u09C7\u09A8 \u099F\u09CD\u09AF\u09BE\u0995\u09CB)', category: 'Meat', caloriesPer100g: 195, protein: 13.0, type: 'Est', servingSize: '2 tacos (140g)', description: 'Warm soft corn tortilla filled with spiced shredded chicken breast and pico de gallo', cuisine: 'Mexican & Tex-Mex' },
    { id: 'f278', name: 'Chicken Burrito (\u099A\u09BF\u0995\u09C7\u09A8 \u09AC\u09C1\u09B0\u09BF\u09A4\u09CB)', category: 'Meat', caloriesPer100g: 210, protein: 11.5, type: 'Est', servingSize: '1 wrap (180g)', description: 'Large flour tortilla rolled with seasoned chicken, pinto beans, Mexican rice, and cheese', cuisine: 'Mexican & Tex-Mex' },
    { id: 'f279', name: 'Beef Burrito (\u09AC\u09BF\u09AB \u09AC\u09C1\u09B0\u09BF\u09A4\u09CB)', category: 'Meat', caloriesPer100g: 235, protein: 12.0, type: 'Est', servingSize: '1 wrap (180g)', description: 'Flour tortilla packed with spiced ground beef, black beans, cheddar, and salsa', cuisine: 'Mexican & Tex-Mex' },
    { id: 'f280', name: 'Cheese Quesadilla (\u099A\u09BF\u099C \u0995\u09C7\u09B8\u09BE\u09A1\u09BF\u09AF\u09BC\u09BE)', category: 'Bread', caloriesPer100g: 310, protein: 12.5, type: 'Est', servingSize: '1 pc (120g)', description: 'Toasted flour tortilla folded over a melted blend of Monterey Jack and cheddar', cuisine: 'Mexican & Tex-Mex' },
    { id: 'f281', name: 'Chicken Quesadilla (\u099A\u09BF\u0995\u09C7\u09A8 \u0995\u09C7\u09B8\u09BE\u09A1\u09BF\u09AF\u09BC\u09BE)', category: 'Meat', caloriesPer100g: 250, protein: 16.0, type: 'Est', servingSize: '1 pc (150g)', description: 'Griddled tortilla packed with fajita chicken slices, melted cheese, and bell peppers', cuisine: 'Mexican & Tex-Mex' },
    { id: 'f282', name: 'Chicken Fajitas (\u099A\u09BF\u0995\u09C7\u09A8 \u09AB\u09BE\u09B9\u09BF\u09A4\u09BE)', category: 'Meat', caloriesPer100g: 165, protein: 18.0, type: 'Est', servingSize: '160g', description: 'Sizzling skillet strips of grilled chicken breast with saut\u00E9ed onions and bell peppers', cuisine: 'Mexican & Tex-Mex' },
    { id: 'f283', name: 'Loaded Nachos with Cheese (\u09A8\u09BE\u099A\u09CB\u09B8)', category: 'Snacks', caloriesPer100g: 320, protein: 7.5, type: 'Est', servingSize: '1 plate (140g)', description: 'Crispy corn tortilla chips baked with melted cheddar sauce, jalapenos, and salsa', cuisine: 'Mexican & Tex-Mex' },
    { id: 'f284', name: 'Guacamole with Tortilla Chips (\u0997\u09C1\u09AF\u09BC\u09BE\u0995\u09BE\u09AE\u09CB\u09B2\u09C7)', category: 'Veg', caloriesPer100g: 240, protein: 3.5, type: 'Est', servingSize: '100g', description: 'Fresh crushed Hass avocado seasoned with lime juice, cilantro, tomato, and red onion', cuisine: 'Mexican & Tex-Mex' },
    { id: 'f285', name: 'Pico de Gallo / Fresh Salsa (\u09AA\u09BF\u0995\u09CB \u09A6\u09C7 \u0997\u09BE\u0987\u09AF\u09BC\u09CB)', category: 'Veg', caloriesPer100g: 25, protein: 1.0, type: 'Est', servingSize: '80g', description: 'Chopped fresh vine tomatoes, white onions, serrano peppers, and fresh lime juice', cuisine: 'Mexican & Tex-Mex' },
    { id: 'f286', name: 'Enchiladas with Red Sauce (\u098F\u09A8\u099A\u09BF\u09B2\u09BE\u09A6\u09BE)', category: 'Meat', caloriesPer100g: 190, protein: 10.5, type: 'Est', servingSize: '2 pcs (180g)', description: 'Corn tortillas rolled with shredded meat, smothered in red chili sauce and baked cheese', cuisine: 'Mexican & Tex-Mex' },
    { id: 'f287', name: 'Mexican Rice (\u09AE\u09C7\u0995\u09CD\u09B8\u09BF\u0995\u09BE\u09A8 \u09B0\u09BE\u0987\u09B8)', category: 'Rice', caloriesPer100g: 145, protein: 3.0, type: 'Est', servingSize: '1 plate (150g)', description: 'Long-grain rice simmered with tomato puree, garlic, onions, and chicken broth', cuisine: 'Mexican & Tex-Mex' },
    { id: 'f288', name: 'Mexican Street Corn / Elote (\u09AE\u09C7\u0995\u09CD\u09B8\u09BF\u0995\u09BE\u09A8 \u0997\u09CD\u09B0\u09BF\u09B2\u09CD\u09A1 \u0995\u09B0\u09CD\u09A8 - \u098F\u09B2\u09CB\u09A4\u09C7)', category: 'Veg', caloriesPer100g: 140, protein: 3.5, type: 'Est', servingSize: '1 cob (130g)', description: 'Char-grilled sweet corn cob brushed with lime mayo-crema, cotija cheese, and mild chili powder', cuisine: 'Mexican & Tex-Mex' },
    { id: 'f289', name: 'Churros with Chocolate (\u099A\u09C1\u09B0\u09CB\u09B8)', category: 'Snacks', caloriesPer100g: 380, protein: 4.5, type: 'Est', servingSize: '3 sticks (90g)', description: 'Fried ridged choux pastry piped into golden sticks, dusted with cinnamon sugar', cuisine: 'Mexican & Tex-Mex' },
    { id: 'f290', name: 'Mexican Hibiscus Iced Tea / Agua de Jamaica (\u09AE\u09C7\u0995\u09CD\u09B8\u09BF\u0995\u09BE\u09A8 \u09B9\u09BF\u09AC\u09BF\u09B8\u09CD\u0995\u09BE\u09B8 \u0986\u0987\u09B8\u09A1 \u099F\u09BF)', category: 'Drinks', caloriesPer100g: 35, protein: 0.1, type: 'Est', servingSize: '1 glass (250ml)', description: 'Traditional Mexican cold tea brewed from dried hibiscus flowers, lightly sweetened and chilled over ice', cuisine: 'Mexican & Tex-Mex' },

    // --- 8. Middle Eastern, Turkish & Mediterranean Cuisine (f291-f310) ---
    { id: 'f291', name: 'Chicken Shawarma Wrap (\u099A\u09BF\u0995\u09C7\u09A8 \u09B6\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09AE\u09BE)', category: 'Meat', caloriesPer100g: 225, protein: 13.5, type: 'Est', servingSize: '1 wrap (180g)', description: 'Spiced rotisserie-shaved chicken wrapped in pita bread with garlic toum sauce', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f292', name: 'Beef Shawarma Wrap (\u09AC\u09BF\u09AB \u09B6\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09AE\u09BE)', category: 'Meat', caloriesPer100g: 255, protein: 14.5, type: 'Est', servingSize: '1 wrap (180g)', description: 'Marinated shaved roasted beef wrapped in flatbread with tahini, pickles, and sumac', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f293', name: 'Falafel (\u09AB\u09BE\u09B2\u09BE\u09AB\u09C7\u09B2)', category: 'Lentils', caloriesPer100g: 315, protein: 13.0, type: 'Est', servingSize: '4 patties (100g)', description: 'Deep-fried golden patties of ground chickpeas, parsley, coriander, and cumin', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f294', name: 'Classic Hummus (\u09B9\u09C1\u09AE\u09C1\u09B8)', category: 'Lentils', caloriesPer100g: 165, protein: 7.5, type: 'Est', servingSize: '100g', description: 'Silky pureed chickpea spread blended with sesame tahini, olive oil, and lemon', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f295', name: 'Baba Ganoush (\u09AC\u09BE\u09AC\u09BE \u0997\u09BE\u09A8\u09C1\u09B6)', category: 'Veg', caloriesPer100g: 110, protein: 2.5, type: 'Est', servingSize: '100g', description: 'Smoky char-grilled eggplant mashed with tahini paste, garlic, and extra virgin olive oil', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f296', name: 'Pita Bread (\u09AA\u09BF\u099F\u09BE \u09B0\u09C1\u099F\u09BF)', category: 'Bread', caloriesPer100g: 275, protein: 9.0, type: 'Est', servingSize: '1 pc (60g)', description: 'Traditional Mediterranean yeast-leavened round pocket flatbread', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f297', name: 'Shish Tawook (\u09B6\u09BF\u09B6 \u09A4\u09BE\u0989\u0995)', category: 'Meat', caloriesPer100g: 180, protein: 22.0, type: 'Est', servingSize: '2 skewers (150g)', description: 'Char-grilled cubes of yogurt and garlic-marinated tender chicken breast', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f298', name: 'Lamb Kofta Kebab (\u09B2\u09CD\u09AF\u09BE\u09AE\u09CD\u09AC \u0995\u09CB\u09AB\u09A4\u09BE \u0995\u09BE\u09AC\u09BE\u09AC)', category: 'Meat', caloriesPer100g: 260, protein: 17.5, type: 'Est', servingSize: '2 skewers (140g)', description: 'Ground minced lamb mixed with fresh parsley, mint, and Middle Eastern spices', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f299', name: 'Adana Kebab (\u0986\u09A6\u09BE\u09A8\u09BE \u0995\u09BE\u09AC\u09BE\u09AC)', category: 'Meat', caloriesPer100g: 275, protein: 17.0, type: 'Est', servingSize: '1 skewer (150g)', description: 'Hand-minced spicy lamb kebab mounted on wide skewers and flame-grilled', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f300', name: 'Fattoush Salad (\u09AB\u09BE\u09A4\u09CD\u09A4\u09C1\u09B6 \u09B8\u09BE\u09B2\u09BE\u09A6)', category: 'Veg', caloriesPer100g: 85, protein: 2.0, type: 'Est', servingSize: '150g', description: 'Garden salad with cucumbers, radishes, sumac pita chips, and pomegranate molasses', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f301', name: 'Chicken Al Faham (\u099A\u09BF\u0995\u09C7\u09A8 \u0986\u09B2 \u09AB\u09BE\u09B9\u09BE\u09AE)', category: 'Meat', caloriesPer100g: 190, protein: 21.0, type: 'Est', servingSize: '1 quarter (160g)', description: 'Arabian char-grilled quarter chicken marinated in dried black lime, garlic, green chilies, and baharat spices', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f302', name: 'Shakshuka (\u09B6\u09BE\u0995\u09B6\u09C1\u0995\u09BE)', category: 'Egg', caloriesPer100g: 115, protein: 6.5, type: 'Est', servingSize: '1 bowl (200g)', description: 'Poached whole eggs gently simmered in a spiced tomato, chili pepper, and onion sauce', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f303', name: 'Arabic Mandi Rice with Chicken (\u099A\u09BF\u0995\u09C7\u09A8 \u09AE\u09BE\u09A8\u09CD\u09A6\u09BF)', category: 'Rice', caloriesPer100g: 195, protein: 11.0, type: 'Est', servingSize: '1 plate (220g)', description: 'Fragrant smoked basmati rice served with fall-off-the-bone tandoor spiced chicken', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f304', name: 'Lamb Kabsa (\u09B2\u09CD\u09AF\u09BE\u09AE\u09CD\u09AC \u0995\u09BE\u09AC\u09B8\u09BE)', category: 'Rice', caloriesPer100g: 215, protein: 13.0, type: 'Est', servingSize: '1 plate (220g)', description: 'Spiced rice dish simmered with tender lamb, dried black lime, and toasted almonds', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f305', name: 'Lahmacun / Turkish Pizza (\u09B2\u09BE\u09B9\u09AE\u09BE\u099C\u09C1\u09A8)', category: 'Bread', caloriesPer100g: 240, protein: 10.0, type: 'Est', servingSize: '1 pc (140g)', description: 'Ultra-thin crispy dough topped with minced spiced lamb, bell peppers, and herbs', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f306', name: 'Baklava (\u09AC\u09BE\u0995\u09B2\u09BE\u09AD\u09BE)', category: 'Snacks', caloriesPer100g: 430, protein: 6.5, type: 'Est', servingSize: '2 pcs (60g)', description: 'Rich, layered crisp filo pastry filled with crushed pistachios and honey syrup', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f307', name: 'Kunafa (\u0995\u09C1\u09A8\u09BE\u09AB\u09BE)', category: 'Dairy', caloriesPer100g: 360, protein: 8.0, type: 'Est', servingSize: '1 portion (120g)', description: 'Shredded phyllo dough pastry filled with sweet stretchy cheese and rose sugar syrup', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f308', name: 'Basbousa / Semolina Cake (\u09AC\u09BE\u09B8\u09AC\u09C1\u09B8\u09BE \u0995\u09C7\u0995)', category: 'Snacks', caloriesPer100g: 330, protein: 4.5, type: 'Est', servingSize: '1 square (70g)', description: 'Middle Eastern sweet semolina cake soaked in orange blossom rose syrup and garnished with almonds', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f309', name: 'Turkish Coffee (\u09A4\u09C1\u09B0\u09CD\u0995\u09BF \u0995\u09AB\u09BF)', category: 'Drinks', caloriesPer100g: 5, protein: 0.3, type: 'Est', servingSize: '1 small cup (60ml)', description: 'Unfiltered finely powdered coffee simmered with cardamom in an ibrik pot', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f310', name: 'Ayran / Salty Yogurt Drink (\u0986\u0987\u09B0\u09BE\u09A8)', category: 'Drinks', caloriesPer100g: 35, protein: 1.8, type: 'Est', servingSize: '1 glass (200ml)', description: 'Frothy cold yogurt beverage mixed with ice water and a pinch of salt', cuisine: 'Middle Eastern & Turkish' },

    // --- 9. American & Fast Food Classics (f311-f330) ---
    { id: 'f311', name: 'American Beef Chili (\u0986\u09AE\u09C7\u09B0\u09BF\u0995\u09BE\u09A8 \u09AC\u09BF\u09AB \u099A\u09BF\u09B2\u09BF)', category: 'Meat', caloriesPer100g: 150, protein: 12.5, type: 'Est', servingSize: '1 bowl (200g)', description: 'Slow-cooked seasoned ground beef stew with red kidney beans, tomatoes, onions, and smoky chili spices', cuisine: 'American & Fast Food' },
    { id: 'f312', name: 'Philly Cheesesteak (\u09AB\u09BF\u09B2\u09BF \u099A\u09BF\u099C\u09B8\u09CD\u099F\u09C7\u0995)', category: 'Meat', caloriesPer100g: 265, protein: 15.0, type: 'Est', servingSize: '1 hoagie (180g)', description: 'Sliced beef ribeye griddled with onions and melted provolone on an artisan hoagie roll', cuisine: 'American & Fast Food' },
    { id: 'f313', name: 'Fish and Chips (\u09AB\u09BF\u09B6 \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1 \u099A\u09BF\u09AA\u09B8)', category: 'Fish', caloriesPer100g: 240, protein: 11.0, type: 'Est', servingSize: '1 plate (220g)', description: 'Crispy beer-battered white fish fillet served with thick potato chips and tartar sauce', cuisine: 'American & Fast Food' },
    { id: 'f314', name: 'Hot Dog (\u09B9\u099F \u09A1\u0997)', category: 'Meat', caloriesPer100g: 290, protein: 10.0, type: 'Est', servingSize: '1 pc (110g)', description: 'Grilled smoked sausage served in a sliced soft bun with mustard and ketchup', cuisine: 'American & Fast Food' },
    { id: 'f315', name: 'Crispy Fried Chicken Wings (\u09AB\u09CD\u09B0\u09BE\u0987\u09A1 \u099A\u09BF\u0995\u09C7\u09A8 \u0989\u0987\u0982\u09B8)', category: 'Meat', caloriesPer100g: 295, protein: 18.0, type: 'Est', servingSize: '3 wings (140g)', description: 'Seasoned buttermilk-marinated chicken wings fried to a crunchy golden crust', cuisine: 'American & Fast Food' },
    { id: 'f316', name: 'Chicken Tenders / Strips (\u099A\u09BF\u0995\u09C7\u09A8 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u09AA\u09B8)', category: 'Meat', caloriesPer100g: 265, protein: 19.0, type: 'Est', servingSize: '3 strips (120g)', description: 'Boneless chicken tenderloin strips coated in seasoned breading and fried', cuisine: 'American & Fast Food' },
    { id: 'f317', name: 'Onion Rings (\u0985\u09A8\u09BF\u09AF\u09BC\u09A8 \u09B0\u09BF\u0982\u09B8)', category: 'Snacks', caloriesPer100g: 330, protein: 3.5, type: 'Est', servingSize: '6 rings (90g)', description: 'Sweet white onion slices dipped in batter and deep-fried to a golden crunch', cuisine: 'American & Fast Food' },
    { id: 'f318', name: 'Mozzarella Sticks (\u09AE\u09CB\u099C\u09BE\u09B0\u09C7\u09B2\u09BE \u099A\u09BF\u099C \u09B8\u09CD\u099F\u09BF\u0995\u09B8)', category: 'Dairy', caloriesPer100g: 340, protein: 14.0, type: 'Est', servingSize: '4 sticks (100g)', description: 'Breaded mozzarella cheese batons fried until golden with melted center', cuisine: 'American & Fast Food' },
    { id: 'f319', name: 'Macaroni and Cheese (\u09AE\u09CD\u09AF\u09BE\u0995\u09BE\u09B0\u09A8\u09BF \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1 \u099A\u09BF\u099C)', category: 'Bread', caloriesPer100g: 215, protein: 7.5, type: 'Est', servingSize: '1 bowl (180g)', description: 'Elbow pasta smothered in a rich baked sharp cheddar and cream cheese sauce', cuisine: 'American & Fast Food' },
    { id: 'f320', name: 'BBQ Chicken Wings (\u09AC\u09BE\u09B0\u09AC\u09BF\u0995\u09BF\u0989 \u099A\u09BF\u0995\u09C7\u09A8 \u0989\u0987\u0982\u09B8)', category: 'Meat', caloriesPer100g: 235, protein: 19.5, type: 'Est', servingSize: '4 wings (150g)', description: 'Roasted chicken wings coated in a smoky sweet barbecue glaze', cuisine: 'American & Fast Food' },
    { id: 'f321', name: 'Grilled Cheese Sandwich (\u0997\u09CD\u09B0\u09BF\u09B2\u09CD\u09A1 \u099A\u09BF\u099C \u09B8\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u0989\u0987\u099A)', category: 'Bread', caloriesPer100g: 360, protein: 12.0, type: 'Est', servingSize: '1 sandwich (110g)', description: 'Sliced artisan bread toasted in butter with gooey melted cheddar cheese', cuisine: 'American & Fast Food' },
    { id: 'f322', name: 'Club Sandwich (\u0995\u09CD\u09B2\u09BE\u09AC \u09B8\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u0989\u0987\u099A)', category: 'Bread', caloriesPer100g: 245, protein: 12.5, type: 'Est', servingSize: '1 sandwich (180g)', description: 'Triple-decker toasted sandwich layered with chicken, egg, tomato, and lettuce', cuisine: 'American & Fast Food' },
    { id: 'f323', name: 'Loaded Cheese Fries (\u099A\u09BF\u099C\u09BF \u09AB\u09CD\u09B0\u09C7\u099E\u09CD\u099A \u09AB\u09CD\u09B0\u09BE\u0987)', category: 'Snacks', caloriesPer100g: 310, protein: 5.5, type: 'Est', servingSize: '1 plate (150g)', description: 'Golden fries smothered in warm cheddar cheese sauce and pickled jalapenos', cuisine: 'American & Fast Food' },
    { id: 'f324', name: 'Corn Dog (\u0995\u09B0\u09CD\u09A8 \u09A1\u0997)', category: 'Snacks', caloriesPer100g: 280, protein: 8.0, type: 'Est', servingSize: '1 stick (100g)', description: 'Skewered hot dog sausage coated in thick sweet cornmeal batter and fried', cuisine: 'American & Fast Food' },
    { id: 'f325', name: 'Beef Meatballs in Marinara (\u09AC\u09BF\u09AB \u09AE\u09BF\u099F\u09AC\u09B2)', category: 'Meat', caloriesPer100g: 195, protein: 14.0, type: 'Est', servingSize: '4 meatballs (160g)', description: 'Ground beef meatballs seasoned with Italian herbs in rich tomato sauce', cuisine: 'American & Fast Food' },
    { id: 'f326', name: 'Chicken Caesar Wrap (\u099A\u09BF\u0995\u09C7\u09A8 \u09B8\u09BF\u099C\u09BE\u09B0 \u09B0\u09CD\u09AF\u09BE\u09AA)', category: 'Meat', caloriesPer100g: 210, protein: 13.0, type: 'Est', servingSize: '1 wrap (180g)', description: 'Grilled chicken, romaine lettuce, and parmesan dressed in caesar dressing in a tortilla', cuisine: 'American & Fast Food' },
    { id: 'f327', name: 'Chicken Pot Pie (\u099A\u09BF\u0995\u09C7\u09A8 \u09AA\u099F \u09AA\u09BE\u0987)', category: 'Meat', caloriesPer100g: 220, protein: 9.5, type: 'Est', servingSize: '1 pie (150g)', description: 'Flaky golden puff pastry crust filled with diced chicken breast, carrots, peas, and savory cream gravy', cuisine: 'American & Fast Food' },
    { id: 'f328', name: 'American Mashed Potatoes with Vegetarian Gravy (\u0986\u09AE\u09C7\u09B0\u09BF\u0995\u09BE\u09A8 \u09AE\u09CD\u09AF\u09BE\u09B6\u09A1 \u09AA\u099F\u09C7\u099F\u09CB \u0989\u0987\u09A5 \u09AD\u09C7\u099C\u09BF\u099F\u09C7\u09B0\u09BF\u09AF\u09BC\u09BE\u09A8 \u0997\u09CD\u09B0\u09C7\u09AD\u09BF)', category: 'Veg', caloriesPer100g: 105, protein: 2.0, type: 'Est', servingSize: '1 bowl (150g)', description: 'Fluffy whipped potatoes prepared with butter, milk, and black pepper, served with a savory roasted vegetable and mushroom broth gravy (100% vegetarian)', cuisine: 'American & Fast Food' },
    { id: 'f329', name: 'Classic Potato Chips (\u09AA\u099F\u09C7\u099F\u09CB \u099A\u09BF\u09AA\u09B8)', category: 'Snacks', caloriesPer100g: 535, protein: 6.5, type: 'Est', servingSize: '1 packet (50g)', description: 'Ultra-thin sliced potatoes fried crisp and seasoned with sea salt', cuisine: 'American & Fast Food' },
    { id: 'f330', name: 'Salted Popcorn (\u09AA\u09AA\u0995\u09B0\u09CD\u09A8)', category: 'Snacks', caloriesPer100g: 385, protein: 10.0, type: 'Est', servingSize: '1 bag (50g)', description: 'Puffed whole-grain corn kernels tossed with butter and fine sea salt', cuisine: 'American & Fast Food' },

    // --- 10. Desserts, Bakery Items & Specialty Drinks (f331-f350) ---
    { id: 'f331', name: 'New York Cheesecake (\u09A8\u09BF\u0989\u0987\u09AF\u09BC\u09B0\u09CD\u0995 \u099A\u09BF\u099C\u0995\u09C7\u0995)', category: 'Dairy', caloriesPer100g: 320, protein: 5.5, type: 'Est', servingSize: '1 slice (110g)', description: 'Dense, creamy baked cream-cheese cake on a graham cracker butter crust', cuisine: 'American & Fast Food' },
    { id: 'f332', name: 'Chocolate Fudge Brownie (\u099A\u0995\u09B2\u09C7\u099F \u09AC\u09CD\u09B0\u09BE\u0989\u09A8\u09BF)', category: 'Snacks', caloriesPer100g: 440, protein: 5.0, type: 'Est', servingSize: '1 square (70g)', description: 'Rich, chewy dark chocolate fudge square with crisp crinkled top', cuisine: 'American & Fast Food' },
    { id: 'f333', name: 'Chocolate Chip Cookie (\u099A\u0995\u09B2\u09C7\u099F \u099A\u09BF\u09AA \u0995\u09C1\u0995\u09BF)', category: 'Snacks', caloriesPer100g: 490, protein: 5.0, type: 'Est', servingSize: '1 large cookie (45g)', description: 'Golden baked butter cookie studded with semisweet chocolate chips', cuisine: 'American & Fast Food' },
    { id: 'f334', name: 'Butter Croissant (\u09AC\u09BE\u099F\u09BE\u09B0 \u0995\u09CD\u09B0\u09B8\u09C7\u09A8\u09CD\u099F)', category: 'Bread', caloriesPer100g: 405, protein: 8.2, type: 'Est', servingSize: '1 pastry (60g)', description: 'Flaky, golden crescent-shaped laminated French butter pastry' , foodGroup: 'global_general' },
    { id: 'f335', name: 'Glazed Doughnut (\u0997\u09CD\u09B2\u09C7\u099C\u09A1 \u09A1\u09CB\u09A8\u09BE\u099F)', category: 'Snacks', caloriesPer100g: 420, protein: 4.9, type: 'Est', servingSize: '1 pc (60g)', description: 'Soft yeast-risen fried ring doughnut coated in a sweet sugar glaze', cuisine: 'American & Fast Food' },
    { id: 'f336', name: 'Blueberry Muffin (\u09AC\u09CD\u09B2\u09C1\u09AC\u09C7\u09B0\u09BF \u09AE\u09BE\u09AB\u09BF\u09A8)', category: 'Snacks', caloriesPer100g: 365, protein: 4.5, type: 'Est', servingSize: '1 muffin (85g)', description: 'Tender cake-like quick bread studded with plump fresh blueberries', cuisine: 'American & Fast Food' },
    { id: 'f337', name: 'Red Velvet Cupcake (\u09B0\u09C7\u09A1 \u09AD\u09C7\u09B2\u09AD\u09C7\u099F \u0995\u09BE\u09AA\u0995\u09C7\u0995)', category: 'Snacks', caloriesPer100g: 385, protein: 3.8, type: 'Est', servingSize: '1 cupcake (75g)', description: 'Cocoa-scented crimson sponge cake topped with rich cream cheese frosting', cuisine: 'American & Fast Food' },
    { id: 'f338', name: 'Vanilla Ice Cream (\u09AD\u09CD\u09AF\u09BE\u09A8\u09BF\u09B2\u09BE \u0986\u0987\u09B8\u0995\u09CD\u09B0\u09BF\u09AE)', category: 'Dairy', caloriesPer100g: 205, protein: 3.5, type: 'Est', servingSize: '1 scoop (75g)', description: 'Classic rich churned dairy ice cream infused with pure Madagascar vanilla' , foodGroup: 'global_general' },
    { id: 'f339', name: 'Chocolate Ice Cream (\u099A\u0995\u09B2\u09C7\u099F \u0986\u0987\u09B8\u0995\u09CD\u09B0\u09BF\u09AE)', category: 'Dairy', caloriesPer100g: 215, protein: 3.8, type: 'Est', servingSize: '1 scoop (75g)', description: 'Decadent churned dairy ice cream infused with Dutch-process cocoa' , foodGroup: 'global_general' },
    { id: 'f340', name: 'French Crepe with Nutella (\u09A8\u09C1\u099F\u09C7\u09B2\u09BE \u0995\u09CD\u09B0\u09C7\u09AA)', category: 'Snacks', caloriesPer100g: 290, protein: 5.8, type: 'Est', servingSize: '1 crepe (110g)', description: 'Thin French pancake folded and slathered with chocolate hazelnut spread' , foodGroup: 'global_general' },
    { id: 'f341', name: 'Belgian Waffle (\u09AC\u09C7\u09B2\u099C\u09BF\u09AF\u09BC\u09BE\u09A8 \u0993\u09AF\u09BC\u09BE\u09AB\u09C7\u09B2)', category: 'Snacks', caloriesPer100g: 310, protein: 6.0, type: 'Est', servingSize: '1 waffle (100g)', description: 'Deep-pocketed crisp golden waffle served warm with maple syrup' , foodGroup: 'global_general' },
    { id: 'f342', name: 'Bubble Tea / Boba Milk Tea (\u09AC\u09CB\u09AC\u09BE \u09AE\u09BF\u09B2\u09CD\u0995 \u099F\u09BF)', category: 'Drinks', caloriesPer100g: 80, protein: 1.0, type: 'Est', servingSize: '1 cup (350ml)', description: 'Sweetened black milk tea served chilled over chewy tapioca pearl balls', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f343', name: 'Taro Milk Tea (\u09A4\u09BE\u09B0\u09CB \u09AE\u09BF\u09B2\u09CD\u0995 \u099F\u09BF)', category: 'Drinks', caloriesPer100g: 85, protein: 1.2, type: 'Est', servingSize: '1 cup (350ml)', description: 'Creamy purple sweet taro root flavored milk tea served with boba pearls', cuisine: 'Chinese & Pan-Asian' },
    { id: 'f344', name: 'Iced Americano (\u0986\u0987\u09B8\u09A1 \u0986\u09AE\u09C7\u09B0\u09BF\u0995\u09BE\u09A8 \u0995\u09AB\u09BF)', category: 'Drinks', caloriesPer100g: 2, protein: 0.1, type: 'Est', servingSize: '1 glass (300ml)', description: 'Espresso shots poured over cold filtered water and ice cubes', cuisine: 'American & Fast Food' },
    { id: 'f345', name: 'Caffe Latte (\u0995\u09CD\u09AF\u09BE\u09AB\u09C7 \u09B2\u09BE\u09A4\u09C7)', category: 'Drinks', caloriesPer100g: 55, protein: 3.0, type: 'Est', servingSize: '1 mug (240ml)', description: 'Robust espresso topped with smooth steamed whole milk and a thin layer of foam', cuisine: 'Italian & Mediterranean' },
    { id: 'f346', name: 'Caramel Macchiato (\u0995\u09CD\u09AF\u09BE\u09B0\u09BE\u09AE\u09C7\u09B2 \u09AE\u09BE\u0995\u09BF\u09AF\u09BC\u09BE\u099F\u09CB)', category: 'Drinks', caloriesPer100g: 75, protein: 2.5, type: 'Est', servingSize: '1 cup (240ml)', description: 'Steamed vanilla milk marked with espresso and drizzled with caramel sauce', cuisine: 'Italian & Mediterranean' },
    { id: 'f347', name: 'Hot Chocolate (\u09B9\u099F \u099A\u0995\u09B2\u09C7\u099F)', category: 'Drinks', caloriesPer100g: 90, protein: 3.5, type: 'Est', servingSize: '1 mug (200ml)', description: 'Warm steamed whole milk blended with melted milk chocolate and cocoa' , foodGroup: 'global_general' },
    { id: 'f348', name: 'Strawberry Smoothie (\u09B8\u09CD\u099F\u09CD\u09B0\u09AC\u09C7\u09B0\u09BF \u09B8\u09CD\u09AE\u09C1\u09A6\u09BF)', category: 'Drinks', caloriesPer100g: 65, protein: 1.5, type: 'Est', servingSize: '1 glass (250ml)', description: 'Blended whole fresh strawberries, yogurt, honey, and crushed ice' , foodGroup: 'global_general' },
    { id: 'f349', name: 'Cold Brew Coffee (\u0995\u09CB\u09B2\u09CD\u09A1 \u09AC\u09CD\u09B0\u09BF\u0989 \u0995\u09AB\u09BF)', category: 'Drinks', caloriesPer100g: 2, protein: 0.1, type: 'Est', servingSize: '1 glass (250ml)', description: 'Coarsely ground coffee steeped cold for 18 hours, smooth and zero sugar', cuisine: 'American & Fast Food' },
    { id: 'f350', name: 'Energy Drink (\u098F\u09A8\u09BE\u09B0\u09CD\u099C\u09BF \u09A1\u09CD\u09B0\u09BF\u0982\u0995)', category: 'Drinks', caloriesPer100g: 45, protein: 0.0, type: 'Est', servingSize: '1 can (250ml)', description: 'Carbonated caffeinated taurine beverage formulated for quick alertness' , foodGroup: 'global_general' },

    // --- 11. Clean Eating, Superfoods & Fitness Meals (f351-f365) ---
    { id: 'f351', name: 'Steamed Quinoa (\u09B8\u09C7\u09A6\u09CD\u09A7 \u0995\u09BF\u09A8\u09CB\u09AF\u09BC\u09BE)', category: 'Rice', caloriesPer100g: 120, protein: 4.4, type: 'Ref', servingSize: '1 cup (185g)', description: 'Nutrient-packed complete protein ancient grain, cooked light and fluffy (USDA FDC #168917)' , foodGroup: 'global_general' },
    { id: 'f352', name: 'Boiled Rolled Oats (\u0993\u099F\u09B8 \u09AA\u09CB\u09B0\u09BF\u099C)', category: 'Rice', caloriesPer100g: 70, protein: 2.5, type: 'Ref', servingSize: '1 bowl (200g)', description: 'Whole-grain rolled oats cooked in water or milk into warm high-fiber porridge (USDA FDC #1101825)' , foodGroup: 'global_general' },
    { id: 'f353', name: 'Cooked Couscous (\u0995\u09C1\u09B8\u0995\u09C1\u09B8)', category: 'Rice', caloriesPer100g: 112, protein: 3.8, type: 'Ref', servingSize: '1 plate (150g)', description: 'Steamed semolina granules providing an ultra-light, fluffy complex carbohydrate (USDA FDC #169748)', cuisine: 'Middle Eastern & Turkish' },
    { id: 'f354', name: 'Boiled Chicken Breast (\u09B8\u09C7\u09A6\u09CD\u09A7 \u099A\u09BF\u0995\u09C7\u09A8 \u09AC\u09CD\u09B0\u09C7\u09B8\u09CD\u099F)', category: 'Meat', caloriesPer100g: 165, protein: 31.0, type: 'Ref', servingSize: '150g', description: 'Lean boneless chicken breast gently poached in sea-salted water (USDA FDC #171077)' , foodGroup: 'global_general' },
    { id: 'f355', name: 'Grilled Salmon Fillet (\u0997\u09CD\u09B0\u09BF\u09B2\u09CD\u09A1 \u09B8\u09CD\u09AF\u09BE\u09AE\u09A8)', category: 'Fish', caloriesPer100g: 206, protein: 22.1, type: 'Ref', servingSize: '1 fillet (150g)', description: 'Fresh Atlantic salmon fillet cooked dry heat with herbs and lemon, without added oil or butter (USDA FDC #175168)' , foodGroup: 'global_general' },
    { id: 'f356', name: 'Steamed Broccoli Florets (\u09B8\u09C7\u09A6\u09CD\u09A7 \u09AC\u09CD\u09B0\u0995\u09B2\u09BF)', category: 'Veg', caloriesPer100g: 35, protein: 2.4, type: 'Ref', servingSize: '1 cup (100g)', description: 'Crisp fresh broccoli florets gently steamed to preserve vitamins (USDA FDC #170380)' , foodGroup: 'global_general' },
    { id: 'f357', name: 'Saut\u00E9ed Asparagus (\u09B8\u09A4\u09C7 \u0995\u09B0\u09BE \u0985\u09CD\u09AF\u09BE\u09B8\u09AA\u09CD\u09AF\u09BE\u09B0\u09BE\u0997\u09BE\u09B8)', category: 'Veg', caloriesPer100g: 40, protein: 2.4, type: 'Est', servingSize: '100g', description: 'Tender green asparagus spears lightly saut\u00E9ed in extra virgin olive oil' , foodGroup: 'global_general' },
    { id: 'f358', name: 'Greek Yogurt (\u0997\u09CD\u09B0\u09BF\u0995 \u09A6\u0987)', category: 'Dairy', caloriesPer100g: 73, protein: 10.0, type: 'Ref', servingSize: '1 cup (170g)', description: 'Strained, thick high-protein plain yogurt with zero added sugar (USDA FDC #170903)' , foodGroup: 'global_general' },
    { id: 'f359', name: 'Low-Fat Cottage Cheese (\u09A8\u09A8\u09C0\u09AE\u09C1\u0995\u09CD\u09A4 \u09AA\u09A8\u09BF\u09B0)', category: 'Dairy', caloriesPer100g: 72, protein: 12.4, type: 'Ref', servingSize: '100g', description: 'Mild, fresh curds of skimmed milk providing slow-digesting casein protein (USDA FDC #173417)' , foodGroup: 'global_general' },
    { id: 'f360', name: 'Fresh Blueberries (\u09A4\u09BE\u099C\u09BE \u09AC\u09CD\u09B2\u09C1\u09AC\u09C7\u09B0\u09BF)', category: 'Fruit', caloriesPer100g: 57, protein: 0.7, type: 'Ref', servingSize: '1 bowl (100g)', description: 'Whole fresh plump blueberries packed with antioxidants and vitamin C (USDA FDC #171711)' , foodGroup: 'global_general' },
    { id: 'f361', name: 'Fresh Strawberries (\u09A4\u09BE\u099C\u09BE \u09B8\u09CD\u099F\u09CD\u09B0\u09AC\u09C7\u09B0\u09BF)', category: 'Fruit', caloriesPer100g: 32, protein: 0.7, type: 'Ref', servingSize: '1 bowl (100g)', description: 'Sweet fresh ripe strawberries high in fiber and polyphenol antioxidants (USDA FDC #167762)' , foodGroup: 'global_general' },
    { id: 'f362', name: 'Fresh Avocado Slices (\u09A4\u09BE\u099C\u09BE \u0985\u09CD\u09AF\u09BE\u09AD\u09CB\u0995\u09BE\u09A1\u09CB)', category: 'Fruit', caloriesPer100g: 160, protein: 2.0, type: 'Ref', servingSize: '1/2 avocado (80g)', description: 'Nutrient-dense fruit loaded with heart-healthy monounsaturated oleic fat (USDA FDC #171705)' , foodGroup: 'global_general' },
    { id: 'f363', name: 'Chia Seed Pudding (\u099A\u09BF\u09AF\u09BC\u09BE \u09B8\u09BF\u09A1 \u09AA\u09C1\u09A1\u09BF\u0982)', category: 'Snacks', caloriesPer100g: 110, protein: 3.5, type: 'Est', servingSize: '1 cup (150g)', description: 'Black chia seeds soaked overnight in almond milk with vanilla and cinnamon' , foodGroup: 'global_general' },
    { id: 'f364', name: 'Green Detox Smoothie (\u0997\u09CD\u09B0\u09BF\u09A8 \u09A1\u09BF\u099F\u0995\u09CD\u09B8 \u09B8\u09CD\u09AE\u09C1\u09A6\u09BF)', category: 'Drinks', caloriesPer100g: 40, protein: 1.2, type: 'Est', servingSize: '1 glass (250ml)', description: 'Cold blended raw spinach, green apple, cucumber, and fresh ginger juice' , foodGroup: 'global_general' },
    { id: 'f365', name: 'Scrambled Egg Whites (\u09A1\u09BF\u09AE\u09C7\u09B0 \u09B8\u09BE\u09A6\u09BE \u0985\u0982\u09B6 \u09AD\u09BE\u099C\u09BF)', category: 'Egg', caloriesPer100g: 52, protein: 11.0, type: 'Est', servingSize: '3 egg whites (100g)', description: 'Whisked pure egg whites gently scrambled in olive oil spray' , foodGroup: 'global_general' }
];


export const UI_CATEGORIES = [
    { id: 'Staple Foods', icon: '\u{1F35A}', rawCategories: ['Rice', 'Bread'] },
    { id: 'Lentils & Dal', icon: '\u{1F963}', rawCategories: ['Lentils'] },
    { id: 'Fish', icon: '\u{1F41F}', rawCategories: ['Fish'] },
    { id: 'Meat', icon: '\u{1F969}', rawCategories: ['Meat'] },
    { id: 'Egg', icon: '\u{1F95A}', rawCategories: ['Egg'] },
    { id: 'Vegetables', icon: '\u{1F96C}', rawCategories: ['Veg'] },
    { id: 'Fruits', icon: '\u{1F349}', rawCategories: ['Fruit'] },
    { id: 'Dairy', icon: '\u{1F95B}', rawCategories: ['Dairy'] },
    { id: 'Snacks & Fast Food', icon: '\u{1F35F}', rawCategories: ['Snacks'] },
    { id: 'Drinks', icon: '\u{1F964}', rawCategories: ['Drinks'] },
];

export const UI_CUISINES = [
    { id: 'Indian', name: 'Indian', icon: '\u{1F1EE}\u{1F1F3}', count: 25 },
    { id: 'Chinese & Pan-Asian', name: 'Chinese & Pan-Asian', icon: '\u{1F962}', count: 25 },
    { id: 'Italian & Mediterranean', name: 'Italian & Mediterranean', icon: '\u{1F35D}', count: 25 },
    { id: 'Japanese', name: 'Japanese', icon: '\u{1F363}', count: 20 },
    { id: 'Thai', name: 'Thai', icon: '\u{1F35C}', count: 15 },
    { id: 'Mexican & Tex-Mex', name: 'Mexican & Tex-Mex', icon: '\u{1F32E}', count: 15 },
    { id: 'Middle Eastern & Turkish', name: 'Middle Eastern & Turkish', icon: '\u{1F959}', count: 21 },
    { id: 'American & Fast Food', name: 'American & Fast Food', icon: '\u{1F354}', count: 36 },
];

export const BENGALI_EQUIVALENTS = {
    'dal': ['\u09A1\u09BE\u09B2', 'lentil', 'daal'],
    'daal': ['\u09A1\u09BE\u09B2', 'lentil', 'dal'],
    'roti': ['\u09B0\u09C1\u099F\u09BF', 'bread', 'ruti'],
    'ruti': ['\u09B0\u09C1\u099F\u09BF', 'roti'],
    'dim': ['\u09A1\u09BF\u09AE', 'egg'],
    'mach': ['\u09AE\u09BE\u099B', 'fish', 'maach'],
    'maach': ['\u09AE\u09BE\u099B', 'fish', 'mach'],
    'mangsho': ['\u09AE\u09BE\u0982\u09B8', 'meat'],
    'bhat': ['\u09AD\u09BE\u09A4', 'rice'],
    'shobji': ['\u09B8\u09AC\u099C\u09BF', 'vegetable', 'sabji'],
    'sabji': ['\u09B8\u09AC\u099C\u09BF', 'vegetable', 'shobji'],
    'mishti': ['\u09AE\u09BF\u09B7\u09CD\u099F\u09BF', 'sweet'],
    'misti': ['\u09AE\u09BF\u09B7\u09CD\u099F\u09BF', 'sweet'],
    'khichuri': ['\u0996\u09BF\u099A\u09C1\u09DC\u09BF', '\u0996\u09BF\u099A\u09C1\u09A1\u09BC\u09BF'],
    'biryani': ['\u09AC\u09BF\u09B0\u09BF\u09DF\u09BE\u09A8\u09BF', '\u09AC\u09BF\u09B0\u09BF\u09AF\u09BC\u09BE\u09A8\u09BF'],
    'cha': ['\u099A\u09BE', 'tea'],
    'shwarma': ['shawarma', '\u09B6\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09AE\u09BE'],
    'shawerma': ['shawarma', '\u09B6\u09BE\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09AE\u09BE'],
};

export function getCategoryEmoji(rawCategory) {
    if (rawCategory === 'Rice') return '\u{1F35A}';
    if (rawCategory === 'Bread') return '\u{1F35E}';
    if (rawCategory === 'Veg') return '\u{1F96C}';
    if (rawCategory === 'Fruit') return '\u{1F349}';
    if (rawCategory === 'Fish') return '\u{1F41F}';
    if (rawCategory === 'Meat') return '\u{1F969}';
    if (rawCategory === 'Egg') return '\u{1F95A}';
    if (rawCategory === 'Lentils') return '\u{1F963}';
    if (rawCategory === 'Dairy') return '\u{1F95B}';
    if (rawCategory === 'Snacks') return '\u{1F35F}';
    if (rawCategory === 'Drinks') return '\u{1F964}';
    return '\u{1F37D}\u{FE0F}';
}

export function toSlug(str) {
    return String(str || '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
}

export function normalizeBengali(str) {
    if (!str) return '';
    return String(str)
        .toLowerCase()
        .normalize('NFC')
        .replace(/\u09A1\u09BC/g, '\u09DC')
        .replace(/\u09A2\u09BC/g, '\u09DD')
        .replace(/\u09AF\u09BC/g, '\u09DF')
        .trim();
}

export function getFilteredFoodItems({
    activeCategory = null,
    activeCuisine = null,
    activeFoodGroup = null,
} = {}) {
    if (activeFoodGroup === 'global_general') {
        return foodDatabase.filter((f) => f.foodGroup === 'global_general');
    }
    if (activeCuisine) {
        return foodDatabase.filter((f) => f.cuisine === activeCuisine);
    }
    if (activeCategory) {
        const uiCat = UI_CATEGORIES.find((c) => c.id === activeCategory);
        if (uiCat) {
            return foodDatabase.filter(
                (f) => uiCat.rawCategories.includes(f.category) && !f.cuisine && f.foodGroup !== 'global_general'
            );
        }
        return foodDatabase.filter(
            (f) => f.category === activeCategory && !f.cuisine && f.foodGroup !== 'global_general'
        );
    }
    return foodDatabase;
}

export function searchFoodItems(
    rawQuery,
    { activeCategory = null, activeCuisine = null, activeFoodGroup = null } = {}
) {
    const query = normalizeBengali(rawQuery);
    if (!query) {
        return getFilteredFoodItems({ activeCategory, activeCuisine, activeFoodGroup });
    }

    const isGlobal = !activeCuisine && !activeCategory && activeFoodGroup !== 'global_general';
    const baseItems = getFilteredFoodItems({ activeCategory, activeCuisine, activeFoodGroup });

    const queryWords = query.split(/\s+/).filter(Boolean);
    const queryVariants = [query];
    if (BENGALI_EQUIVALENTS[query]) {
        BENGALI_EQUIVALENTS[query].forEach((eq) => queryVariants.push(normalizeBengali(eq)));
    }
    const stemmedQuery = query.length > 3 && query.endsWith('s') ? query.slice(0, -1) : '';
    if (stemmedQuery) {
        queryVariants.push(stemmedQuery);
    }

    return baseItems.filter((f) => {
        const normName = normalizeBengali(f.name);
        const normDesc = normalizeBengali(f.description);
        const normServing = normalizeBengali(f.servingSize);
        const normCat = normalizeBengali(f.category);
        const normCuisine = normalizeBengali(f.cuisine);

        const nameMatch = queryVariants.some((q) => normName.includes(q));

        const multiWordMatch =
            queryWords.length > 1 &&
            queryWords.every((w) => {
                const wVariants = [w];
                if (BENGALI_EQUIVALENTS[w]) {
                    BENGALI_EQUIVALENTS[w].forEach((eq) => wVariants.push(normalizeBengali(eq)));
                }
                const wStem = w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : '';
                if (wStem) wVariants.push(wStem);
                return wVariants.some(
                    (qv) => normName.includes(qv) || normDesc.includes(qv) || normServing.includes(qv)
                );
            });

        const descMatch = queryVariants.some((q) => normDesc.includes(q));
        const servingMatch = queryVariants.some((q) => normServing.includes(q));

        let catMatch = false;
        let cuisineMatch = false;
        let globalMatch = false;
        if (isGlobal) {
            cuisineMatch = queryVariants.some((q) => normCuisine.includes(q));
            UI_CATEGORIES.forEach((uiCat) => {
                if (
                    queryVariants.some((q) => normalizeBengali(uiCat.id).includes(q)) &&
                    uiCat.rawCategories.includes(f.category) &&
                    !f.cuisine &&
                    f.foodGroup !== 'global_general'
                ) {
                    catMatch = true;
                }
            });
            if (queryVariants.some((q) => normCat.includes(q)) && !f.cuisine && f.foodGroup !== 'global_general') {
                catMatch = true;
            }
            if (
                f.foodGroup === 'global_general' &&
                queryVariants.some(
                    (q) =>
                        'global & general foods'.includes(q) ||
                        'global'.includes(q) ||
                        'general'.includes(q)
                )
            ) {
                globalMatch = true;
            }
        }

        return (
            nameMatch ||
            multiWordMatch ||
            descMatch ||
            servingMatch ||
            catMatch ||
            cuisineMatch ||
            globalMatch
        );
    });
}
