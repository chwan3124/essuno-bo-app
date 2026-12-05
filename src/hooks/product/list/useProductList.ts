import { useState } from "react";
import { getProducts, type ProductListView } from "../../../api/product/ProductApi";
import { useQuery } from "@tanstack/react-query";

const useProductList = () =>{

    const [page, setPage] = useState(1);

  const {
    data: productListView = {
      products: [],
      totalPage: 0,
      totalCount: 0,
    },
    isLoading,
  } = useQuery<ProductListView>({
    queryKey: ['productListView', page],
    queryFn: () => getProducts(page -1)
  })

  
  return {
    page,
    setPage,
    productListView,
    isLoading
  }
}

export default useProductList