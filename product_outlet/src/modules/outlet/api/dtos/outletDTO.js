export const formatOutletDTO = (outlet) => ({
  id: outlet.id,
  name: outlet.name,
  address: outlet.address,
  region: outlet.region,
  status: outlet.status,
  isVerified: outlet.isVerified,
  created_at: outlet.createdAt,
  updated_at: outlet.updatedAt,
  products: outlet.products?.map((product) => ({
    id: product.id,
    name: product.name,
    description: product.description,
    short_description: product.short_description,
    certification_status: product.certification_status,
    certification_body: product.certification_body,
  })),
});

export const toOutletDTOList = (list = []) =>
  Array.isArray(list) ? list.map(formatOutletDTO) : [];
