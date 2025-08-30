import CardCorsel from "@/components/horizontal-list";
import Cardvertical from "@/components/vertical-card";

import { Product } from "@/types/product";

const products: Product[] = [
    {
        id: "1",
        title: "Kaos Oversize",
        descLeft: "Unisex",
        descRight: "Rp 120.000",
        imageUrl: "/images/kaos-oversize.jpg",
        price: 120000,
    },
    {
        id: "2",
        title: "Hoodie Streetwear",
        descLeft: "Limited",
        descRight: "Rp 350.000",
        imageUrl: "/images/hoodie.jpg",
        price: 350000,
    },
    // dst...
];

export default function Testing() {
    return (
        <div className="p-6 flex flex-col gap-12">
            <section>
                <h2 className="text-2xl font-bold mb-4">Produk Terbaru (Horizontal)</h2>
                <CardCorsel items={products} />
            </section>

            <section>
                <h2 className="text-2xl font-bold mb-4">Semua Produk</h2>
                <Cardvertical items={products} />
            </section>
        </div>
    )
}