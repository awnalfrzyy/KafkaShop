import { Button } from "./ui/button";
import Link from "next/link";
const buttons = [
    {
        text: 'T-Shirt Pria',
        link: "/men/tshirts"
    },
    {
        text: 'Kemeja Pria',
        link: "/men/shirts"
    },
    {
        text: 'Polo Shirt',
        link: "/men/polo"
    },
    {
        text: 'Hoodie & Sweater',
        link: "/men/hoodie"
    },
    {
        text: 'Jaket Pria',
        link: "/men/jackets"
    },
    {
        text: 'Celana Jeans Pria',
        link: "/men/jeans"
    },
    {
        text: 'Celana Formal',
        link: "/men/formal-pants"
    },
    {
        text: 'Celana Cargo',
        link: "/men/cargo-pants"
    },
    {
        text: 'Shorts Pria',
        link: "/men/shorts"
    },

    // Pakaian Wanita
    {
        text: 'T-Shirt Wanita',
        link: "/women/tshirts"
    },
    {
        text: 'Blouse',
        link: "/women/blouse"
    },
    {
        text: 'Dress',
        link: "/women/dress"
    },
    {
        text: 'Skirt',
        link: "/women/skirts"
    },
    {
        text: 'Cardigan',
        link: "/women/cardigan"
    },
    {
        text: 'Blazer Wanita',
        link: "/women/blazer"
    },
    {
        text: 'Celana Jeans Wanita',
        link: "/women/jeans"
    },
    {
        text: 'Legging',
        link: "/women/legging"
    },
    {
        text: 'Palazzo Pants',
        link: "/women/palazzo"
    },

    // Sepatu
    {
        text: 'Sneakers Pria',
        link: "/shoes/men-sneakers"
    },
    {
        text: 'Sneakers Wanita',
        link: "/shoes/women-sneakers"
    },
    {
        text: 'Sepatu Formal',
        link: "/shoes/formal"
    },
    {
        text: 'Sepatu Casual',
        link: "/shoes/casual"
    },
    {
        text: 'High Heels',
        link: "/shoes/heels"
    },
    {
        text: 'Sandal',
        link: "/shoes/sandals"
    },
    {
        text: 'Boots',
        link: "/shoes/boots"
    },
    {
        text: 'Flat Shoes',
        link: "/shoes/flats"
    },

    // Tas
    {
        text: 'Tas Ransel',
        link: "/bags/backpack"
    },
    {
        text: 'Tas Selempang',
        link: "/bags/sling-bag"
    },
    {
        text: 'Handbag',
        link: "/bags/handbag"
    },
    {
        text: 'Clutch',
        link: "/bags/clutch"
    },
    {
        text: 'Tote Bag',
        link: "/bags/tote"
    },
    {
        text: 'Tas Travel',
        link: "/bags/travel"
    },
    {
        text: 'Wallet & Dompet',
        link: "/bags/wallet"
    },

    // Aksesoris
    {
        text: 'Jam Tangan',
        link: "/accessories/watches"
    },
    {
        text: 'Kacamata',
        link: "/accessories/sunglasses"
    },
    {
        text: 'Perhiasan',
        link: "/accessories/jewelry"
    },
    {
        text: 'Topi',
        link: "/accessories/hats"
    },
    {
        text: 'Ikat Pinggang',
        link: "/accessories/belts"
    },
    {
        text: 'Scarf & Hijab',
        link: "/accessories/scarves"
    },
    {
        text: 'Kaos Kaki',
        link: "/accessories/socks"
    },

    // Parfum & Beauty
    {
        text: 'Parfum Pria',
        link: "/beauty/men-perfume"
    },
    {
        text: 'Parfum Wanita',
        link: "/beauty/women-perfume"
    },
    {
        text: 'Underwear Pria',
        link: "/underwear/men"
    },
    {
        text: 'Underwear Wanita',
        link: "/underwear/women"
    },
    {
        text: 'Bra',
        link: "/underwear/bra"
    },
    {
        text: 'Shapewear',
        link: "/underwear/shapewear"
    },

    // Olahraga
    {
        text: 'Sportswear Pria',
        link: "/sports/men"
    },
    {
        text: 'Sportswear Wanita',
        link: "/sports/women"
    },
    {
        text: 'Sepatu Olahraga',
        link: "/sports/shoes"
    },
    {
        text: 'Tas Gym',
        link: "/sports/gym-bag"
    },

    // Kategori Khusus
    {
        text: 'Pakaian Anak',
        link: "/kids"
    },
    {
        text: 'Pakaian Bayi',
        link: "/baby"
    },
    {
        text: 'Pakaian Muslim',
        link: "/muslim-wear"
    },
    {
        text: 'Pakaian Formal',
        link: "/formal-wear"
    },
    {
        text: 'Pakaian Tidur',
        link: "/sleepwear"
    },
    {
        text: 'Swimwear',
        link: "/swimwear"
    },
]

export default function Categori() {
    return (
        <div className="gap-2.5 flex flex-wrap " >
            {buttons.map((btn, i) => (
                <Button
                    key={i} variant="outline" asChild>
                    <Link
                        href={btn.link}
                    >
                        {btn.text}
                    </Link>
                </Button>
            ))}
        </div>
    );
}