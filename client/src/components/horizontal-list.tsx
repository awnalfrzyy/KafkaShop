// ProductCardListHorizontal.tsx
import { Product } from "@/types/product";
import CardItem from "./ui/card-product";

export default function ProductCardListHorizontal({ items }: { items: Product[] }) {
    return (
        <div className="flex gap-6 overflow-x-auto">
            {items.map((item) => (
                <CardItem key={item.id} item={item} />
            ))}
        </div>
    );
}
