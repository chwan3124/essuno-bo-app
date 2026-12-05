import { useState } from "react"
import type { ProductOptionItem } from "../../../api/product/ProductApi"

const useProductOption = () => {
    const [isOptionModalOpen, setIsOptionModalOpen] = useState(false)

    const [selectedOption, setSelectedOption] =
    useState<ProductOptionItem | null>(null)

    const [options, setOptions] = useState<ProductOptionItem[]>([])

    const openOptionModal = (option?: ProductOptionItem) => {
        setSelectedOption(option ?? null)
        setIsOptionModalOpen(true)
    }

  const handleOptionSave = (updatedOption: ProductOptionItem) => {
    if(selectedOption != null){
      setOptions((prev) =>
        prev.map((option) =>
          option.id === updatedOption.id ? updatedOption : option
        )
      )

      setIsOptionModalOpen(false)
      setSelectedOption(null)
    } else{
      setOptions((prev) => [...prev, updatedOption])

      setIsOptionModalOpen(false)
      setSelectedOption(null)
    }
  }

  return {
    isOptionModalOpen,
    selectedOption,
    setSelectedOption,
    options,
    setOptions,
    openOptionModal,
    setIsOptionModalOpen,
    handleOptionSave
  }
}

export default useProductOption