import type { MenuItem } from "../types/menuTypes";

interface Props {
  item: MenuItem;
}

const MenuCard = ({ item }: Props) => {
  return (
    <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow border border-base-200">
      <div className="card-body p-6 space-y-2">
        <h2 className="card-title text-xl">{item.name}</h2>

        <div className="badge badge-outline">{item.category}</div>

        <p className="text-sm opacity-80">
          {item.description}
        </p>

        <div className="flex justify-between items-center pt-4">
          <span className="text-lg font-semibold">
            R {item.price}
          </span>

          <button className="btn btn-primary btn-sm">
            Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
