import { ShoppingCart } from "lucide-react"

interface CartProps {
    itemCount?: number;
}

export const Cart = ({ itemCount }: CartProps) => {
    return (
        <div className="relative inline-flex">
            <ShoppingCart size={24} />

            {itemCount && itemCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-700 px-1 text-xs font-medium text-white">
                    {itemCount}
                </span>
            )}
        </div>
    );
};