interface Props {
  categories: string[];
  active: string;
  onSelect: (category: string) => void;
}

const CategoryFilter = ({ categories, active, onSelect }: Props) => {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`btn btn-sm ${
            active === cat ? "btn-primary" : "btn-outline"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
