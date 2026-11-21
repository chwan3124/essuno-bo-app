
import { useEffect, useState } from 'react'
import type { ProductItem } from '../../api/product/ProductApi'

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

const useProductForm = (product?: ProductItem) => {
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
    form,
    setForm,
  }
}

export default useProductForm
