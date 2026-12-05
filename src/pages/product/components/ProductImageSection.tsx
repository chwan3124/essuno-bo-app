import type { ProductImage } from "../../../hooks/product/detail/useProductImage";

interface Prop {
    images : ProductImage[];
    mainImageIndex : number;
    setMainImageIndex: (index: number) => void;
    fileInputRef : React.RefObject<HTMLInputElement | null>;
    handleImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleImageDelete: (index: number) => void;
}

const ProductImageSection = ({
    images,
    mainImageIndex,
    setMainImageIndex,
    fileInputRef,
    handleImageChange,
    handleImageDelete
}: Prop) => {
  // 기존 이미지와 신규 이미지의 미리보기 URL 구분
  const getImageUrl = (image: ProductImage) => {
    return image.type === 'existing'
      ? `${import.meta.env.VITE_API_URL}/images/${image.url}`
      : image.previewUrl
  }

    return (
        <>
          {/* Image */}
         <div className="rounded-2xl border border-[#e5e8eb] bg-white p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-bold text-[#191f28]">
                상품 이미지
              </h2>
              <span className="text-xs text-[#8b95a1]">
                {images.length}/5
              </span>
            </div>

            {/* 메인 이미지 */}
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-[#f2f4f6]">
              {images.length > 0 ? (
                <img
                  src={getImageUrl(images[mainImageIndex])}
                  alt="메인 상품 이미지"
                  className="h-full w-full object-contain"
                />
              ) : (
                <span className="text-sm text-[#8b95a1]">
                  상품 이미지를 등록해주세요.
                </span>
              )}

              {images.length > 0 && (
                <span className="absolute left-3 top-3 rounded-md bg-[#3182f6] px-2 py-1 text-xs font-bold text-white">
                  MAIN
                </span>
              )}
            </div>

            {/* 썸네일 */}
            <div className="mt-4 grid grid-cols-5 gap-2">
              {images.map((image, index) => (
                <div
                  key={index}
                  onClick={() => setMainImageIndex(index)}
                  className={`group relative aspect-square cursor-pointer overflow-hidden rounded-lg border-2 ${
                    mainImageIndex === index
                      ? "border-[#3182f6]"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={getImageUrl(image)}
                    alt={`상품 이미지 ${index + 1}`}
                    className="h-full w-full object-cover"
                  />

                  {mainImageIndex === index && (
                    <span className="absolute bottom-0 left-0 right-0 bg-[#3182f6] py-0.5 text-center text-[10px] font-bold text-white">
                      SELECTED
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleImageDelete(index);
                    }}
                    className="absolute right-1 top-1 rounded-full bg-black/60 px-1.5 py-0.5 text-xs text-white opacity-0 group-hover:opacity-100"
                  >
                    ×
                  </button>
                </div>
              ))}

              {/* 이미지 추가 */}
              {images.length < 5 && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex aspect-square items-center justify-center rounded-lg border border-dashed border-[#d1d6db] text-2xl text-[#8b95a1] hover:bg-[#f2f4f6]"
                >
                  +
                </button>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleImageChange}
            />

            <p className="mt-3 text-xs text-[#8b95a1]">
              최대 5장까지 등록할 수 있습니다. 이미지를 클릭하면
              대표 이미지로 설정됩니다.
            </p>
          </div>
        </>
    )
}

export default ProductImageSection