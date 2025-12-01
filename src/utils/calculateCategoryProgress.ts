import { ICategoryProgress, IOrder, TOrderType } from "../types";

const ALL_ORDER_TYPES: TOrderType[] = [
  "lcbo_beer",
  "big_retail",
  "horeca",
  "convenience",
  "d2c",
  "others",
];

/**
 * Calcula o número total de paradas por tipo de ordem (Category).
 * Inclui todos os tipos possíveis, mesmo aqueles com 0 paradas.
 *
 * @param orders O array de ordens (stops) para contagem.
 * @returns Um array de objetos ICategoryProgress[] com a contagem total de paradas.
 */
export function calculateCategoryProgress(
  orders: IOrder[]
): ICategoryProgress[] {
  const initialProgress: Map<TOrderType, ICategoryProgress> = new Map();
  for (const type of ALL_ORDER_TYPES) {
    initialProgress.set(type, {
      type: type,
      totalStops: 0,
      completedStops: 0,
    });
  }
  for (const order of orders) {
    const type = order.type;
    const currentData = initialProgress.get(type);
    if (currentData) {
      currentData.totalStops += 1;
      initialProgress.set(type, currentData);
    }
  }
  return Array.from(initialProgress.values());
}
