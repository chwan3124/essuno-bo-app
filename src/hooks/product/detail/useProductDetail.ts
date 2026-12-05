
import { useMutation, useQuery } from '@tanstack/react-query'
import {
  getProduct,
  updateProduct,
  type ProductItem,
} from '../../../api/product/ProductApi'
import { useEffect, useState } from 'react'
import type { ProductForm } from './useProductForm'

type UpdateProductRequest = Parameters<typeof updateProduct>[1]

export interface ProductForm {
  name: string
  price: number
  stock: number
  status: string
  categoryId: number | null
  parentCategoryId: number | null
}

const initialForm: ProductForm = {
  name: '',
  price: 0,
  stock: 0,
  status: '',
  categoryId: null,
  parentCategoryId: null,
}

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

      console.log(request)

      updateProduct(Number(productId), request).then(() => {
        alert('정상적으로 수정되었습니다.');
        location.reload();
      })
    },
  })

  const [form, setForm] = useState<ProductForm>(initialForm)

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        price: product.price,
        stock: product.stock,
        status: product.status,
        categoryId: product.categoryId,
        parentCategoryId: product.parentCategoryId,
      })
    }
  }, [product])


  return {
    product,
    isLoading,
    isError,
    updateMutation,
    form,
    setForm,
  }
}

export default useProductDetail
