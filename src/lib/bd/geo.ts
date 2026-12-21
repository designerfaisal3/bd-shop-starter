import data from "@/data/bd-geo.json";

export interface Upazila { name: string; bn: string; city?: boolean }
export interface District { id: number; name: string; bn: string; upazilas: Upazila[] }
export interface Division { id: number; name: string; bn: string; districts: District[] }

export const divisions = data as Division[];
export const districts: District[] = divisions
  .flatMap((d) => d.districts)
  .sort((a, b) => a.name.localeCompare(b.name));

export function findDistrict(name: string): District | undefined {
  return districts.find((d) => d.name === name);
}

export function findUpazila(district: string, upazila: string): Upazila | undefined {
  return findDistrict(district)?.upazilas.find((u) => u.name === upazila);
}

export type DeliveryZone = "dhaka_city" | "dhaka_suburb" | "outside_dhaka";

/** Which courier zone an address falls in. */
export function deliveryZone(district: string, upazila: string): DeliveryZone {
  if (district !== "Dhaka") return "outside_dhaka";
  return findUpazila(district, upazila)?.city ? "dhaka_city" : "dhaka_suburb";
}
