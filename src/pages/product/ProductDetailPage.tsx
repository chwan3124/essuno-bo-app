import { useNavigate, useParams } from 'react-router-dom'
import MainLayout from '../../components/layout/MainLayout'
import useProductImage, { type ProductImage } from '../../hooks/product/detail/useProductImage'
import ProductImageSection from './components/ProductImageSection'
import ProductBasicInfoSection from './components/ProductBasicInfoSection'
import ProductOptionSection from './components/ProductOptionSection'
import useProductOption from '../../hooks/product/detail/useProductOption'
import useProductDetail from '../../hooks/product/detail/useProductDetail'
import { useEffect } from 'react'


const ProductDetailPage = () => {
  const navigate = useNavigate()
  const { productId } = useParams()

   // 상품 상세 조회 및 수정 API
  const {
    product,
    isLoading,
    isError,
    updateMutation,
    form,
    setForm
  } = useProductDetail(productId)

  const{
    isOptionModalOpen,
    selectedOption,
    setSelectedOption,
    options,
    setOptions,
    openOptionModal,
    setIsOptionModalOpen,
    handleOptionSave
  } = useProductOption()

  const {
    images,
    setImages,
    mainImageIndex,
    setMainImageIndex,
    fileInputRef,
    handleImageChange,
    handleImageDelete
  } = useProductImage(product?.images);


  useEffect(() => {
    if (product) {
      setOptions(product.options ?? [])
    }
  }, [product, setOptions])

  if (isLoading && isError) {
    return (
      <MainLayout> 
        <div className="p-8"> 
          상품 정보를 불러오는 중... 
        </div> 
      </MainLayout > 
    )
  }

  if (!product) {
    return (
      <MainLayout> 
        <div className="p-8"> 
          상품을 찾을 수 없습니다.
        </div> 
      </MainLayout > 
    )
  }
  return (
    <MainLayout>
      <div className="p-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <button
              type="button"
              onClick={() => navigate('/products')}
              className="mb-4 text-sm text-[#8b95a1] hover:text-[#191f28]"
            >
              ← 상품 목록
            </button>

            <h1 className="text-2xl font-bold text-[#191f28]">
              상품 상세
            </h1>
          </div>
        </div>

        {/* Product Info */}
        <div className="mt-8 grid grid-cols-3 gap-6">
          {/* Image Info */}
          <ProductImageSection
            images={images}
            mainImageIndex={mainImageIndex}
            setMainImageIndex={setMainImageIndex}
            fileInputRef={fileInputRef}
            handleImageChange={handleImageChange}
            handleImageDelete={handleImageDelete}
          />

          {/* Basic Info */}
          <ProductBasicInfoSection
            form={form}
            setForm={setForm}
          />
        </div>

        {/* Product Options */}
        <ProductOptionSection 
          options={options}
          openOptionModal={openOptionModal}
          isOpen={isOptionModalOpen}
          option={selectedOption}
          onClose={() => {
            setIsOptionModalOpen(false)
            setSelectedOption(null)
          }}
          onSave={handleOptionSave}
        />


        {/* Bottom Actions */}
        <div className="mt-6 flex justify-between">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => navigate('/products')}
              className="rounded-xl border border-[#e5e8eb] bg-white px-5 py-3 text-sm font-semibold text-[#4e5968]"
            >
              취소
            </button>

            <button
              type="button"
              onClick={() => updateMutation.mutate({
                  name: form.name,
                  categoryId: form.categoryId,
                  price: form.price,
                  stock: form.stock,
                  status: form.status,
                  options: options,
                  images: images
              })}
              disabled={updateMutation.isPending}
              className="rounded-xl bg-[#191f28] px-6 py-3 text-sm font-semibold text-white hover:bg-[#333d4b] cursor-pointer"
            >
              저장
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

export default ProductDetailPage