import { Square, SquareCheck } from "lucide-react";

const brands = [
 {
    id: "brand#1",
    name: "Aurel"
 },
 {
    id: "brand#2",
    name: "Tonic"
 },
 {
    id: "brand#3",
    name: "Sonique"
 },
 {
    id: "brand#4",
    name: "Pulse"
 },
 {
    id: "brand#5",
    name: "Verse"
 },
 {
    id: "brand#6",
    name: "Aurel"
 }
]

export const LeftSideBar = () => {

    return (
        <div className="border border-gray-200 p-2 rounded-sm">
            <div>
                <span>Brand</span>
                {brands.map(brand =>
                    <div className="flex items-center gap-2"> 
                    <label key={brand.id}>
                        <input type="checkbox" name={brand.name} className="size-5 border border-red-500"/>
                        {brand.name}
                    </label>
                    </div>
                )}
                
            </div>
        </div>
    );
}