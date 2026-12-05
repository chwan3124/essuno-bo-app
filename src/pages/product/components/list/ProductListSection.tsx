import { useNavigate } from "react-router-dom";
import type { ProductListView } from "../../../../api/product/ProductApi"

interface Prop{
    productListView: ProductListView
}

const ProductListSection = ({
    productListView
}: Prop) => {
    
  const navigate = useNavigate();

    return (
        <>
        <table className="w-full text-sm">
            <thead className="bg-[#fafbfc]">
              <tr className="border-b border-[#e5e8eb] text-left text-xs font-semibold text-[#8b95a1]">
                <th className="w-16 px-6 py-4">
                  <input type="checkbox" />
                </th>
                <th className="px-4 py-4">상품</th>
                <th className="px-4 py-4">카테고리</th>
                <th className="px-4 py-4">판매가</th>
                <th className="px-4 py-4">재고</th>
                <th className="px-4 py-4">상태</th>
                <th className="px-4 py-4">등록일</th>
                <th className="w-24 px-6 py-4">관리</th>
              </tr>
            </thead>

            <tbody>
              {productListView.products.map((product) => (
                <tr
                  key={product.id}
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="border-b border-[#f0f1f3] last:border-0 hover:bg-[#fafbfc] cursor-pointer"
                >
                  <td className="px-6 py-5">
                    <input type="checkbox" />
                  </td>

                  <td className="px-4 py-5">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#f2f4f6] text-xs text-[#8b95a1]">
                        {product.imageUrl ? 
													<img
													src={`${import.meta.env.VITE_API_URL}/images/${product.imageUrl}`}
													alt="메인 상품 이미지"
													className="h-full w-full object-contain"
													/>
													:
													"IMG"
                        }
                      </div>

                      <div>
                        <p className="font-semibold text-[#333d4b]">
                          {product.name}
                        </p>

                        <p className="mt-1 text-xs text-[#8b95a1]">
                          #{String(product.id).padStart(5, '0')}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-5 text-[#6b7684]">
                    {product.category}
                  </td>

                  <td className="px-4 py-5 font-medium text-[#333d4b]">
                    {product.price.toLocaleString()}원
                  </td>

                  <td
                    className={`px-4 py-5 font-medium ${
                      product.stock === 0
                        ? 'text-[#f04452]'
                        : 'text-[#333d4b]'
                    }`}
                  >
                    {product.stock.toLocaleString()}개
                  </td>

                  <td className="px-4 py-5">
                    <ProductStatus status={product.status}/>
                  </td>

                  <td className="px-4 py-5 text-[#8b95a1]">
                    {product.createdAt}
                  </td>

                  <td className="px-6 py-5">
                    <button
                      type="button"
                      className="text-sm font-medium text-[#6b7684] hover:text-[#191f28]  cursor-pointer"
                    >
                      수정
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
    )
}


const ProductStatus = ({
  status
}: {
  status: string
}) => {
  if(status === 'S') return <span>판매중</span>
  if(status === 'N') return <span>판매중지</span>
  if(status === 'O') return <span>품절</span>
}

export default ProductListSection