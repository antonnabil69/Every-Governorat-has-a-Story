import { useState } from "react";
import { products } from "../data.js";
import ShopHeader from "../components/Shop/ShopHeader.jsx";
import ShopFilters, { PRICE_RANGES } from "../components/Shop/ShopFilters.jsx";
import ProductGrid from "../components/Shop/ProductGrid.jsx";

export default function Shop() {
  const [search, setSearch] = useState("");
  const [govFilter, setGovFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("الكل");
  const [priceIdx, setPriceIdx] = useState(0);
  const [sort, setSort] = useState("featured");

  const range = PRICE_RANGES[priceIdx];
  const searchText = search.trim().toLowerCase();

  let filtered = products.filter((product) => {
    const matchesGovernorate = govFilter === "all" || product.governorateId === govFilter;
    const matchesType = typeFilter === "الكل" || product.type === typeFilter;
    const matchesPrice = product.price >= range.min && product.price <= range.max;
    const productText = `${product.name} ${product.nameEn} ${product.description} ${product.descriptionEn}`.toLowerCase();
    const matchesSearch = productText.includes(searchText);
    return matchesGovernorate && matchesType && matchesPrice && matchesSearch;
  });

  if (sort === "price-asc") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  }

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 py-8 sm:py-12">
      <ShopHeader />

      <ShopFilters
        search={search}
        setSearch={setSearch}
        govFilter={govFilter}
        setGovFilter={setGovFilter}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        priceIdx={priceIdx}
        setPriceIdx={setPriceIdx}
        sort={sort}
        setSort={setSort}
      />

      <ProductGrid products={filtered} />
    </section>
  );
}
