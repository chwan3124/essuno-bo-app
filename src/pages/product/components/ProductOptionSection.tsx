import type { ProductOptionItem } from "../../../api/product/ProductApi";
import ProductOptionModal from "../ProductOptionModal";

interface Props {
    options: ProductOptionItem[];
    openOptionModal:  (option?: ProductOptionItem) => void;
    isOpen: boolean
    option: ProductOptionItem | null
    onClose: () => void
    onSave: (option: ProductOptionItem) => void
}

const ProductOptionSection = ({
    options,
    openOptionModal,
    isOpen,
    option,
    onClose,
    onSave,
}: Props) => {
    return (
        <>
            <div className="mt-6 rounded-2xl border border-[#e5e8eb] bg-white p-6">
                <div className="flex items-center justify-between">
                    <div>
                    <h2 className="font-bold text-[#191f28]">
                        상품 옵션
                    </h2>

                    <p className="mt-1 text-sm text-[#8b95a1]">
                        상품의 사이즈와 색상을 관리합니다.
                    </p>
                    </div>

                    <button
                    type="button"
                    onClick={() => openOptionModal()}
                    className="rounded-lg border border-[#e5e8eb] px-4 py-2 text-sm font-semibold text-[#4e5968] hover:bg-[#f7f8fa]"
                    >
                    옵션 추가
                    </button>
                </div>

                <div className="mt-5 overflow-hidden rounded-xl border border-[#e5e8eb]">
                    <table className="w-full text-sm">
                        <thead className="bg-[#fafbfc]">
                            <tr className="border-b border-[#e5e8eb] text-left text-xs text-[#8b95a1]">
                            <th className="px-5 py-4">색상</th>
                            <th className="px-5 py-4">사이즈</th>
                            <th className="px-5 py-4">추가 금액</th>
                            <th className="px-5 py-4">재고</th>
                            <th className="px-5 py-4">관리</th>
                            </tr>
                        </thead>

                        <tbody>
                            {options.map((option) => (
                            <tr
                                key={option.id}
                                className="border-b border-[#f0f1f3]"
                            >
                                <td className="px-5 py-4">{option.name}</td>

                                <td className="px-5 py-4">{option.size}</td>

                                <td className="px-5 py-4">
                                {option.price.toLocaleString()}원
                                </td>

                                <td className="px-5 py-4">{option.stock}개</td>

                                <td className="px-5 py-4">
                                <button
                                    type="button"
                                    onClick={() => openOptionModal(option)}
                                    className="text-[#3182f6] hover:underline"
                                >
                                    수정
                                </button>
                                </td>
                            </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            
      
            <ProductOptionModal
                isOpen={isOpen}
                option={option}
                onClose={onClose}
                onSave={onSave}
            />
        </>
    )
}

export default ProductOptionSection