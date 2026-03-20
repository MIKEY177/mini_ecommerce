export const CategoryFilter = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <div className="category-filter">
      <button className={selectedCategory === "all" ? "active" : ""} onClick={() => onSelectCategory("all")}>
        Todas las categorías
      </button>

      {categories.map((cat) => (
        <button key={cat.slug} className={selectedCategory === cat.slug ? "active" : ""} onClick={() => onSelectCategory(cat.slug)}>
          {cat.name}
        </button>
      ))}
    </div>
  );
};