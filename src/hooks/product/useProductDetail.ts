
import { useMutation, useQuery } from '@tanstack/react-query'
import {
  getProduct,
  updateProduct,
  type ProductItem,
} from '../../api/product/ProductApi'

type UpdateProductRequest = Parameters<typeof updateProduct>[1]

const useProductDetail = (productId?: string) => {

  // 상품 상세 조회
  const {
    data: product,
    isLoading,
    isError,
  } = useQuery<ProductItem>({
    queryKey: ['product', productId],
    queryFn: () => getProduct(Number(productId)),
    enabled: !!productId,
  })

  // 상품 수정
  const updateMutation = useMutation({
    mutationFn: (request: UpdateProductRequest) => {
      if (!productId) {
        throw new Error('상품 ID가 없습니다.')
      }

      return updateProduct(Number(productId), request)
    },
  })

  return {
    product,
    isLoading,
    isError,
    updateMutation,
  }
}

export default useProductDetail
