export type TUnitType = "can" | "bottle" | "keg";
type TPackageType = "pack" | "box" | "keg";
export type TCategory = "beer" | "whiskey" | "liqueur" | "rtd_vodka" | "wine";

export interface IBrandItem {
  sku_code: string | null;
  internal_ref_code: string;
  name: string;
  pack_units: string;
  single_volume_ml: number;
  unit_type: TUnitType;
  package_type: TPackageType;
  category: TCategory;
  total_volume_l: number;
  gross_weight_kg: number;
  image_arr: string[];
}

export interface IBrandInfo {
  id: string;
  brand_name: string;
  company_name: string;
  origin_city: string;
  origin_address: string;
  origin_postalcode: string;
  origin_country: string;
  logoImage: string;
  items: IBrandItem[];
}
