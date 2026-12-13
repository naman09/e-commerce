import { useUserStore } from "~/state/userStore";

export const FreshDeals = () => {

    const userId = useUserStore((state) => state.userId); 
    
    const timer = "04:12:36";

    return (
        <div className="border border-gray-200 rounded-xl bg-white p-5">
            <div className="flex justify-between">
                <div className="flex items-center gap-2">
                    <div className="font-semibold text-xl">Today's deals</div>
                    <div className="text-xs text-red-600 font-semibold bg-red-100 rounded-xl py-1 px-2">Ends in {timer}</div>
                </div>
                <div className="text-xs text-blue-600 font-semibold">See all deals</div>
            </div>
            
            <span className="text-sm">Show deals for user: {userId}</span>
        </div>
    );
}