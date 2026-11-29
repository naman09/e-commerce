import { Square, SquareCheck } from "lucide-react";
import { Button } from "~/components/commons/Button";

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
];

const deliveryOptions = [
    "Free Delivery", "Delivery by tomorrow", "Cash on Delivery"
];

const ratingOptions = [
    "4 stars &amp; up", "3 stars &amp; up"
];

export const LeftSideBar = () => {

    return (
        <div className="border border-gray-200 p-2 rounded-sm">
            <div>
                <span className="font-semibold">Brand</span>
                {brands.map(brand =>
                    <div key={brand.id} className="flex items-center gap-2 my-3"> 
                        <input 
                            id={brand.id}
                            type="checkbox" name={brand.name} 
                            className="size-5 border border-red-500"
                        />
                        <label htmlFor={brand.id}>{brand.name}</label>
                    </div>
                    // TODO: implement show more accordion if count is more than 5
                )}
            </div>
            <hr/>
            <div className="flex flex-col gap-2">
                <span className="font-semibold">Price</span>

                <div className="flex items-center gap-2">
                <input 
                    id="min"
                    type="number"
                    name="min"
                    placeholder="&#8377; Min"
                    className="outline-none border border-gray-500 rounded-md p-2"
                />
                
                <span>-</span>

                <input 
                    id="max"
                    type="number"
                    name="max"
                    placeholder="&#8377; Max"
                    className="outline-none border border-gray-500 rounded-md p-2"
                />
                </div>
                <button
                    className="border border-gray-900 rounded-lg cursor-pointer transition px-4 py-2 font-semibold"
                >
                    Apply
                </button>
            </div>

            <hr />
            
            <div>
                <span className="font-semibold">Customer Ratings</span>
                {ratingOptions.map(ratingOption => 
                    <div key={ratingOption} className="flex items-center gap-2">
                        <input 
                            type="radio" 
                            id={ratingOption}
                            className="size-5 border border-red-500"
                        />
                        <label htmlFor={ratingOption}>{ratingOption}</label>
                    </div>
                )}
            </div>

            <hr />

            <div>
                <span className="font-semibold">Delivery Options</span>
                {deliveryOptions.map(deliveryOption => 
                    <div key={deliveryOption} className="flex items-center gap-2">
                        <input 
                            type="checkbox" 
                            id={deliveryOption}
                            className="size-5 border border-red-500"
                        />
                        <label htmlFor={deliveryOption}>{deliveryOption}</label>
                    </div>
                )}
            </div>
        </div>
    );
}