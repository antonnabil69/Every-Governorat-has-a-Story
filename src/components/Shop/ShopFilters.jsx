import { governorates, productTypes } from "../../data.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

export const PRICE_RANGES = [
  { labelKey: "priceAll", min: 0, max: Infinity },
  { labelKey: "priceUpTo300", min: 0, max: 300 },
  { labelKey: "price300to700", min: 300, max: 700 },
  { labelKey: "price700to1500", min: 700, max: 1500 },
  { labelKey: "priceOver1500", min: 1500, max: Infinity },
];

export default function ShopFilters({
  search,
  setSearch,
  govFilter,
  setGovFilter,
  typeFilter,
  setTypeFilter,
  priceIdx,
  setPriceIdx,
  sort,
  setSort,
}) {
  const { t, pick, isAr } = useLanguage();

  const selectCls = "field-input w-full min-w-0 sm:!w-auto sm:flex-1 sm:min-w-[150px] cursor-pointer text-sm";

  return (
    <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 mb-4 bg-cream rounded-2xl shadow-card p-3 sm:p-4">
      <input
        className="field-input col-span-2 sm:!w-auto sm:flex-[2] sm:min-w-[200px]"
        type="search"
        placeholder={t("searchPlaceholder")}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select className={selectCls} value={govFilter} onChange={(e) => setGovFilter(e.target.value)} aria-label={t("filterGovernorate")}>
        <option value="all">{t("allGovernorates")}</option>
        {governorates.map((g) => (
          <option key={g.id} value={g.id}>{pick(g, "name")}</option>
        ))}
      </select>
      <select className={selectCls} value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} aria-label={t("filterType")}>
        {productTypes.map((type) => (
          <option key={type.name} value={type.name}>{type.name === "الكل" ? t("allTypes") : isAr ? type.name : type.nameEn}</option>
        ))}
      </select>
      <select className={selectCls} value={priceIdx} onChange={(e) => setPriceIdx(Number(e.target.value))} aria-label={t("filterPrice")}>
        {PRICE_RANGES.map((r, i) => (
          <option key={r.labelKey} value={i}>{t(r.labelKey)}</option>
        ))}
      </select>
      <select className={selectCls} value={sort} onChange={(e) => setSort(e.target.value)} aria-label={t("filterSort")}>
        <option value="featured">{t("sortFeatured")}</option>
        <option value="price-asc">{t("sortPriceAsc")}</option>
        <option value="price-desc">{t("sortPriceDesc")}</option>
        <option value="rating">{t("sortRating")}</option>
      </select>
    </div>
  );
}
