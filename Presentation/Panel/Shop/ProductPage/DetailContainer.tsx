import React from "react";
type PropsType = {
  category: string;
  subCategory: string;
  productName: string;
  productSizeUnit: string;
  description: string;
  audienceType: string;
  productUnit: string;
  sizes: { id: number; name: string }[];
  colors: { id: number; name: string }[];
  brand: { id: number; name: string }[];
  type: string;
  material: { id: number; name: string };
  serviceGroupecost: number;
};
const DetailContainer = () => {
  return <div>DetailContainer</div>;
};

export default DetailContainer;
