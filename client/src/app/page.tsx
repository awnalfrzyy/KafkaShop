import { NavbarMenu } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import Categori from "@/components/categori"
import Link from "next/link"
import CardCorsel from "@/components/horizontal-list";
import products from '@/app/dumpy.json'


const colors = [
  { color: "bg-blue-500", span: "row-span-2" }, // kanan tinggi
  { color: "bg-red-500", span: "row-span-1" }, // kiri atas
  { color: "bg-green-500", span: "row-span-1" },// kiri bawah

];

export default function Page() {
  return (
    <div>
      <div>
        <NavbarMenu />
      </div>
      <div className="bg-black rounded-4xl w-full h-[300px] mt-10">
        <div className="p-10">
          <h1 className="font-bold text-[26px] w-52 text-white">fasion terbaik hanya ada disini, dimana lagi kalo bukan elora</h1>
          <div className="flex gap-2.5 mt-2.5">
            <Button variant="default">Mulai Berbelanja</Button>
            <Button variant="default">Lihat panduan</Button>
          </div>
        </div>
      </div>
      <div className="mt-10">
        <h1 className="text-3xl font-bold mb-3">Categori</h1>
        <Categori />
        <div className="mt-5">
          <Link href="/">
            view all
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-[0.7fr_1fr] grid-rows-2 gap-4 p-4 h-[660px]">
        {colors.map((item, i) => (
          <div
            key={i}
            className={`${item.color} ${item.span} rounded-4xl flex items-center justify-center text-white font-bold`}
          >
            Box {i + 1}
          </div>
        ))}
      </div>
      <div className="p-6 flex flex-col gap-12">
        <section>
          <h2 className="text-2xl font-bold mb-4">Produk Terbaru (Horizontal)</h2>
          <CardCorsel items={products} />
        </section>
      </div>
      <div>

      </div>
    </div>

  )
}