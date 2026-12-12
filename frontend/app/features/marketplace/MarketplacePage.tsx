import { TopNavBarWithSearch } from "../nav-bar-with-search/TopNavBarWithSearch";
import { LeftSideBar } from "./LeftSidebar";
import { ProductListingGrid } from "./ProductListingGrid";

export default function MarketplacePage() {
  return (
    <>
      <TopNavBarWithSearch />
      <div className="m-10">
        <h1>Sub navigation bar</h1>
        <h1>Ads</h1>
        <h1>Deals</h1>
        <h1>Top Side Filters</h1>
        <div className="flex">
          <LeftSideBar />
          <ProductListingGrid />
        </div>
        <h1>Sponsor/Ads</h1>
        <h1>Product List Grid</h1>
        <h1>Pagination</h1>
        <h1>Self promotion banner</h1>
      </div>
    </>
  );
}
