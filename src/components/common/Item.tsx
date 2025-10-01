import { useNavigate } from "react-router-dom";

export type ItemProps = {
  id: number;
  image: string;
  name: string;
  new_price: number;
  old_price: number;
};

export const Item = ({ id, image, name, new_price, old_price }: ItemProps) => {
  const navigate = useNavigate();
  return (
    <div
      className="group w-full max-w-[350px] rounded-xl border border-neutral-200 bg-white p-3 shadow-xs transition-all hover:shadow-md cursor-pointer"
      onClick={() => navigate(`/product/${id}`)}
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-neutral-50">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <h3 className="mt-3 line-clamp-2 text-sm font-medium text-neutral-800">
        {name}
      </h3>
      <div className="mt-2 flex items-center gap-3">
        <p className="text-base font-semibold text-neutral-900">${new_price}</p>
        <p className="text-sm text-neutral-500 line-through">${old_price}</p>
      </div>
    </div>
  );
};
