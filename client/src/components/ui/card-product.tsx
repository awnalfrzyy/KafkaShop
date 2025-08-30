
import { Product } from "@/types/product";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";

export default function CardItem({ item }: { item: Product }) {
    return (
        <Card className="bg-transparent border-none shadow-none p-1 w-52">
            <CardContent className="px-0">
                <div className="bg-black w-52 h-60 rounded-xl overflow-hidden"></div>
            </CardContent>

            <CardTitle className="mt-[-20px] text-xl">{item.title}</CardTitle>

            <div className="flex mt-[-20px] justify-between items-center">
                <CardDescription>{item.descLeft}</CardDescription>
                <CardDescription>{item.descRight}</CardDescription>
            </div>
        </Card>
    );
}

