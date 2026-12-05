// Subcategory artwork is named "<category-slug>-<subcategory-slug>".
const files = import.meta.glob("@/assets/subcategories/*.{svg,webp,jpg,jpeg}", { eager: true, import: "default" }) as Record<string, string>;
const toSlug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const byFile: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [(path.split("/").pop() ?? "").replace(/\.(svg|webp|jpe?g)$/, ""), url]),
);

// Exact category match first, then any category with the same subcategory name (for admin-added categories).
export function subcategoryImage(categorySlug: string, name: string): string | undefined {
  const sub = toSlug(name);
  const aliases: Record<string,string> = {
    "land-and-plots-for-sale":"land", "jewellery":"jewellery", "apartments-for-sale":"apartments-for-sale",
    "bed-mattresses":"beds", "home-decor":"d-cor", "beverages-honey":"beverages",
    "horticulture-floriculture":"produce", "vet-agrovet":"agrovet-caretools",
    "ladies-spa":"salon-equipment", "men-spa":"salon-equipment", "ladies-salon":"salon-equipment",
    "building-suppliers":"building-materials", "building-supplies":"building-materials",
    "windows-vents":"building-materials", "doors-windows-vents":"building-materials",
    "livestock-poultry":"farm-animals", "birds-horses":"birds", "shoes-clothing":"shoes",
    "aquaculture-apiculture":"farm-animals", "bees":"farm-animals"
  };
  const key=aliases[sub] ?? sub;
  return byFile[`${categorySlug}-${key}`] ?? Object.entries(byFile).find(([k]) => k.endsWith(`-${key}`))?.[1];
}
