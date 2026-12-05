import type { ProductImage } from "../../hooks/product/detail/useProductImage";
import ApiClient from "../../util/ApiClient"

export interface ProductItem{
    id: number;
    name: string;
    categoryId:  number;
    parentCategoryId: number;
    price: number,
    stock: number,
    status: string,
    options: ProductOptionItem[],
    images: ProductImage[]
    createdAt: string,
}

export interface ProductListItem{
    id: number;
    name: string;
    categoryId:  number;
    parentCategoryId: number;
    price: number,
    stock: number,
    status: string,
    options: ProductOptionItem[],
    imageUrl: string,
    createdAt: string,
}

export interface ProductListView{
    totalCount: number;
    totalPage: number;
    products: ProductListItem[];
}

export interface ProductOptionItem{
    id?: number;
    name: string;
    price:  number;
    stock: number;
    size: string,
}

export interface ProductOptionUpdateRequest{
    id: number;
    name: string;
    price:  number;
    stock: number;
    size: string,
}

export const getProducts = async (page:number): Promise<ProductListView> => {
    const response = await ApiClient.get<ProductListView>(`/api/products?page=${page}`);
    return response.data.data;
}

export const getProduct = async (id: number): Promise<ProductItem> => {
    const response = await ApiClient.get<ProductItem>(`/api/product/${id}`);
    return response.data.data;
}

export interface UpdateProductRequest {
  name: string
  categoryId: number | null
  price: number
  stock: number
  status: string
  options: ProductOptionItem[],
  images: ProductImage[]
}

export const updateProduct = async (
  id: number,
  data: UpdateProductRequest
) => {
	const formData = new FormData()



	const { images, ...productData} = data;

  // 기존 이미지 중 유지할 이미지 ID
  const existingImageIds = images
    .filter(image => image.type === 'existing')
    .map(image => image.id)

  formData.append(
    'product',
    new Blob(
      [
        JSON.stringify({
          ...productData,
          existingImageIds,
        }),
      ],
      { type: 'application/json' }
    )
  )

	images.forEach(image => {
		if( image.type === 'new') {
			formData.append('images', image.file)
		}
	})

  const response = await ApiClient.patch(`/api/product/${id}`, formData);
  return response.data.data
}


export interface CreateProductRequest {
    name: string
    categoryId: number|null
    price: number
    stock: number
    status: string
    options: ProductOptionItem[]
}

export const createProduct = async (
    data: CreateProductRequest
) => {
    const response = await ApiClient.post(`/api/product`, data)
    return response.data
}


export interface CategoryItem {
    id: number,
    name: string,
    type: string
} 

export const getCategories = async ( parentId : number | null): Promise<CategoryItem[]> => {
    const response = await ApiClient.get<CategoryItem>(`/api/categories?parentId=${parentId == null ? '': parentId}`)
    return response.data.data;
}