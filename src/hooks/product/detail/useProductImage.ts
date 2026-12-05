
import { useEffect, useRef, useState } from 'react'

export type ProductImage =
  | {
      type: 'existing'
      id: number
      url: string
    }
  | {
      type: 'new'
      file: File
      previewUrl: string
    }

const useProductImage = (initialImages?: ProductImage[]) => {
  const [images, setImages] = useState<ProductImage[]>([])
  const [mainImageIndex, setMainImageIndex] = useState(0)

  const fileInputRef = useRef<HTMLInputElement>(null)

  // 기존 이미지 초기화
  useEffect(() => {
    if (initialImages) {
      setImages(initialImages)
      setMainImageIndex(0)
    }
  }, [initialImages])

  // 신규 이미지 추가
  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFiles = Array.from(e.target.files ?? [])

    setImages(prev => {
      const availableCount = 5 - prev.length

      const newImages: ProductImage[] = selectedFiles
        .slice(0, availableCount)
        .map(file => ({
          type: 'new',
          file: file,
          previewUrl: URL.createObjectURL(file),
        }))

        console.log('업데이트할 이미지:', newImages)

      return [...prev, ...newImages]
    })

    e.target.value = ''
  }

  // 이미지 삭제
  const handleImageDelete = (index: number) => {
    setImages(prev => {
      const target = prev[index]

      if (target?.type === 'new') {
        URL.revokeObjectURL(target.previewUrl)
      }

      const newImages = prev.filter((_, i) => i !== index)

      setMainImageIndex(current => {
        if (index === current) return 0
        if (index < current) return current - 1
        return current
      })

      return newImages
    })
  }

  // 컴포넌트 언마운트 시 신규 이미지 URL 정리
  useEffect(() => {
    return () => {
      images.forEach(image => {
        if (image.type === 'new') {
          URL.revokeObjectURL(image.previewUrl)
        }
        console.log(images);
      })
    }
  }, [images])

  return {
    images,
    setImages,
    mainImageIndex,
    setMainImageIndex,
    fileInputRef,
    handleImageChange,
    handleImageDelete,
  }
}

export default useProductImage
