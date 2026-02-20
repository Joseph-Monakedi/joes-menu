import type { SortOption } from "../types/menuTypes";

interface Props {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const SortSelect = ({ value, onChange }: Props) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as SortOption)}
      className="select select-bordered"
    >
      <option value="name-asc">Name A–Z</option>
      <option value="name-desc">Name Z–A</option>
      <option value="price-asc">Price Low–High</option>
      <option value="price-desc">Price High–Low</option>
    </select>
  );
};

export default SortSelect;
