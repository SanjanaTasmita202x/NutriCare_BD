import { UI_CATEGORIES, getCategoryEmoji, toSlug } from '../../../core/data/foodDatabase.js';

export default function FoodCard({ food, isGlobalSearch = false }) {
  const uiCat = UI_CATEGORIES.find((c) => c.rawCategories.includes(food.category));
  const categorySlug = uiCat ? toSlug(uiCat.id) : 'default';

  let cardClassName = `food-card cat-${categorySlug}`;
  const dataProps = {
    'data-raw-category': food.category,
  };

  if (food.cuisine) {
    const cuisineSlug = toSlug(food.cuisine);
    cardClassName = `food-card cuisine-food cuisine-${cuisineSlug}`;
    dataProps['data-cuisine'] = food.cuisine;
  } else if (food.foodGroup === 'global_general') {
    cardClassName = 'food-card global-general-food';
    dataProps['data-food-group'] = 'global_general';
  } else if (uiCat) {
    dataProps['data-category'] = uiCat.id;
  }

  const hasProtein =
    food.protein !== undefined &&
    food.protein !== null &&
    food.protein !== '' &&
    !isNaN(Number(food.protein));

  const showCategoryPill =
    !food.cuisine && food.foodGroup !== 'global_general' && isGlobalSearch && Boolean(uiCat);

  return (
    <div className={cardClassName} {...dataProps}>
      <div className="food-image-area">
        <span className="food-emoji">{getCategoryEmoji(food.category)}</span>
      </div>
      <div className="food-info-area">
        <h3 className="food-name">{food.name}</h3>
        <p className="food-method">{food.description || ''}</p>
        <div
          className="food-nutrition"
          style={{
            marginTop: '6px',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            alignItems: 'flex-start',
          }}
        >
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
            <span className="nutrition-badge">Per 100g</span>
            <span className="calorie-text">{food.caloriesPer100g} kcal</span>
            {food.type && <span className="type-badge">[{food.type}]</span>}
            {food.cuisine && <span className="cuisine-pill">{food.cuisine}</span>}
            {food.foodGroup === 'global_general' && (
              <span className="global-food-pill">Global &amp; General</span>
            )}
            {showCategoryPill && <span className="category-pill">{uiCat.id}</span>}
            {hasProtein && <span className="protein-pill">{food.protein}g protein</span>}
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--secondary-text, #738581)' }}>
            <strong>Suggested Serving:</strong> {food.servingSize}
          </div>
        </div>
      </div>
    </div>
  );
}
