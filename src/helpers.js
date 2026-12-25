import { governorates, products, crafts, landmarkDetails, govAliases } from "./data.js";

export function resolveGovId(id) {
  const alias = govAliases.find((item) => item.alias === id);
  return alias ? alias.governorateId : id;
}

export function getGovernorate(id) {
  const governorateId = resolveGovId(id);
  return governorates.find((governorate) => governorate.id === governorateId);
}

export function getProduct(id) {
  return products.find((product) => String(product.id) === String(id));
}

export function productsByGovernorate(govId) {
  return products.filter((product) => product.governorateId === govId);
}

export function craftsByGovernorate(govId) {
  return crafts.filter((craft) => craft.governorateId === govId);
}

export function formatPrice(price) {
  return `${price.toLocaleString("ar-EG")} ج.م`;
}

export function getLandmark(govId, landmarkId) {
  const requested = getGovernorate(govId);
  const searchOrder = requested ? [requested, ...governorates] : governorates;

  for (const governorate of searchOrder) {
    const landmark = governorate.landmarks.find((item) => item.id === landmarkId);
    if (landmark) {
      const details = landmarkDetails.find((item) => item.id === landmarkId) || {};
      return { governorate, landmark: { ...landmark, ...details } };
    }
  }

  return null;
}
