import { IBrandInfo } from "../types/data";
import { IDeliveries, IDeliveryMetrics } from "../types";

/**
 * * @param deliveries O objeto principal de entrega, contendo todas as ordens (stops).
 * @param brandsInfo Uma lista de informações detalhadas da marca, usada para
 * encontrar o peso de cada produto (item).
 * @returns Um objeto IDeliveryMetrics contendo todas as somas e o peso total formatado.
 */
export function calculateDeliveryMetrics(
  deliveries: IDeliveries,
  brandsInfo: IBrandInfo[]
): IDeliveryMetrics {
  let totalPackages = 0;
  let totalKegs = 0;
  let totalPickups = 0;
  let totalInvoices = 0;
  let totalWeight = 0;

  const totalStops = deliveries.orders.length;

  const brandMap = new Map<string, IBrandInfo>(
    brandsInfo.map((brand) => [brand.id, brand])
  );

  for (const order of deliveries.orders) {
    totalInvoices += order.invoices.length;

    for (const invoice of order.invoices) {
      const brandId = invoice.brandId;
      const brandDetails = brandMap.get(brandId);

      for (const item of invoice.items) {
        const qty = item.qty;

        if (item.type === "delivery" || item.type === "delivery_keg") {
          totalPackages += qty;
        }

        if (item.type === "delivery_keg") {
          totalKegs += 1;
        }

        if (item.type === "pickup") {
          totalPickups += 1;
        }

        if (brandDetails) {
          const productInfo = brandDetails.items.find(
            (p) => p.internal_ref_code === item.productInternalRefCode
          );

          if (productInfo) {
            const weightPerUnit = productInfo.gross_weight_kg;
            totalWeight += weightPerUnit * qty;
          }
        }
      }
    }
  }

  return {
    totalStops,
    totalPackages,
    totalKegs,
    totalPickups,
    totalInvoices,
    totalWeight: parseFloat(totalWeight.toFixed(2)),
  };
}
