export const CategoryFilter = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <div className="category-filter">
      <button className={selectedCategory === "all" ? "active category-button" : "category-button"} onClick={() => onSelectCategory("all")}>
        All Categories
      </button>

      {categories.map((cat) => (
        <button key={cat.slug} className={selectedCategory === cat.slug ? "active category-button" : "category-button"} onClick={() => onSelectCategory(cat.slug)}>
          {cat.name}
        </button>
      ))}
    </div>
  );
};