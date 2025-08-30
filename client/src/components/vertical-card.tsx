// ProductCardListVertical.tsx
import { Product } from "@/types/product";
import CardItem from "./ui/card-product";

export default function ProductCardListVertical({ items }: { items: Product[] }) {
    return (
        <div className="flex flex-col gap-6">
            {items.map((item) => (
                <CardItem key={item.id} item={item} />
            ))}
        </div>
    );
}
