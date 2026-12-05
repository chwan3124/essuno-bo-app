import MainLayout from '../../components/layout/MainLayout'
import { useNavigate } from 'react-router-dom';
import Pagination from '../../components/Pagination';
import useProductList from '../../hooks/product/list/useProductList';
import ProductListSection from './components/list/ProductListSection';


const ProductListPage = () => {
  
  const {
    page,
    setPage,
    productListView,
    isLoading
  } = useProductList();

  if (isLoading) {
    return (
      <MainLayout>
        <div className="p-8">
          상품 목록을 불러오는 중...
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="p-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#191f28]">
              상품 관리
            </h1>

            <p className="mt-2 text-sm text-[#8b95a1]">
              등록된 상품을 관리할 수 있습니다.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/product/create')}
            className="rounded-xl bg-[#191f28] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#333d4b] cursor-pointer"
          >
            상품 등록
          </button>
        </div>

        {/* Search / Filter */}
        <div className="mt-8 rounded-2xl border border-[#e5e8eb] bg-white p-5">
          <div className="flex gap-3">
            <select className="h-11 rounded-lg border border-[#e5e8eb] bg-white px-3 text-sm text-[#4e5968] outline-none focus:border-[#3182f6]">
              <option>전체 카테고리</option>
              <option>상의</option>
              <option>하의</option>
              <option>아우터</option>
              <option>잡화</option>
            </select>

            <select className="h-11 rounded-lg border border-[#e5e8eb] bg-white px-3 text-sm text-[#4e5968] outline-none focus:border-[#3182f6]">
              <option>전체 상태</option>
              <option>판매중</option>
              <option>품절</option>
              <option>판매중지</option>
            </select>

            <div className="flex flex-1">
              <input
                type="text"
                placeholder="상품명 또는 상품번호를 검색해주세요."
                className="h-11 w-full rounded-l-lg border border-r-0 border-[#e5e8eb] px-4 text-sm outline-none placeholder:text-[#b0b8c1] focus:border-[#3182f6]"
              />

              <button
                type="button"
                className="rounded-r-lg bg-[#191f28] px-5 text-sm font-semibold text-white"
              >
                검색
              </button>
            </div>
          </div>
        </div>

        {/* Product Table */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-[#e5e8eb] bg-white">
          <div className="flex items-center justify-between border-b border-[#f0f1f3] px-6 py-4">
            <p className="text-sm font-semibold text-[#333d4b]">
              전체 상품 <span className="text-[#3182f6]">{productListView.totalCount}</span>
            </p>

            <select className="rounded-lg border border-[#e5e8eb] px-3 py-2 text-sm text-[#6b7684] outline-none">
              <option>최신순</option>
              <option>가격 높은순</option>
              <option>가격 낮은순</option>
              <option>재고 적은순</option>
            </select>
          </div>

          <ProductListSection productListView={productListView}/>

          {/* Pagination */}
          <Pagination
            currentPage={page}
            totalPage={productListView.totalPage}
            onPageChange={setPage}/>
        </div>
      </div>
    </MainLayout>
  )
}


export default ProductListPage