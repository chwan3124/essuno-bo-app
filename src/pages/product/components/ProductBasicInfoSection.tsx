
import { useQuery } from "@tanstack/react-query";
import { getCategories, type CategoryItem } from "../../../api/product/ProductApi";

interface ProductForm {
  name: string;
  price: number;
  stock: number;
  status: string;
  categoryId: number | null;
  parentCategoryId: number | null;
}

interface Props {
  form: ProductForm;
  setForm: React.Dispatch<React.SetStateAction<ProductForm>>;
}

const ProductBasicInfoSection = ({
  form,
  setForm,
}: Props) => {

  const updateField = <K extends keyof ProductForm>(
    key: K,
    value: ProductForm[K]
  ) => {
    setForm(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const { data: parentCategories = [] } = useQuery<CategoryItem[]>({
      queryKey: ['parentCategories'],
      queryFn: () => getCategories(null),
  })

  const { data: childCategories = [] } = useQuery<CategoryItem[]>({
      queryKey: ['childCategories', form.parentCategoryId],
      queryFn: () => getCategories(form.parentCategoryId!),
      enabled: form.parentCategoryId !== null,
  })


  return (
    <div className="col-span-2 rounded-2xl border border-[#e5e8eb] bg-white p-6">
      <h2 className="mb-6 font-bold text-[#191f28]">
        기본 정보
      </h2>

      <div className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-semibold text-[#4e5968]">
            상품명
          </label>

          <input
            type="text"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            className="h-11 w-full rounded-lg border border-[#e5e8eb] px-4 text-sm outline-none focus:border-[#3182f6]"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#4e5968]">
              메인 카테고리
            </label>

            <select
              value={form.parentCategoryId ?? ''}
              onChange={(e) => {
                updateField('parentCategoryId', Number(e.target.value));
                updateField('categoryId', null);
              }}
              className="h-11 w-full rounded-lg border border-[#e5e8eb] bg-white px-3 text-sm outline-none focus:border-[#3182f6]"
            >
              {parentCategories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#4e5968]">
              서브 카테고리
            </label>

            <select
              value={form.categoryId ?? ''}
              onChange={(e) => updateField('categoryId', Number(e.target.value))}
              disabled={form.parentCategoryId === null}
              className="h-11 w-full rounded-lg border border-[#e5e8eb] bg-white px-3 text-sm outline-none focus:border-[#3182f6]"
            >
              <option value="">선택</option>

              {childCategories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#4e5968]">
              판매 상태
            </label>

            <select
              value={form.status}
              onChange={(e) => updateField('status', e.target.value)}
              className="h-11 w-full rounded-lg border border-[#e5e8eb] bg-white px-3 text-sm outline-none focus:border-[#3182f6]"
            >
              <option value="">선택</option>
              <option value="S">판매중</option>
              <option value="N">판매중지</option>
              <option value="O">품절</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#4e5968]">
              판매가
            </label>

            <div className="relative">
              <input
                type="number"
                value={form.price}
                onChange={(e) => updateField('price', Number(e.target.value))}
                className="h-11 w-full rounded-lg border border-[#e5e8eb] px-4 pr-12 text-sm outline-none focus:border-[#3182f6]"
              />

              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-[#8b95a1]">
                원
              </span>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#4e5968]">
              재고
            </label>

            <div className="relative">
              <input
                type="number"
                value={form.stock}
                onChange={(e) => updateField('stock', Number(e.target.value))}
                className="h-11 w-full rounded-lg border border-[#e5e8eb] px-4 pr-12 text-sm outline-none focus:border-[#3182f6]"
              />

              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-[#8b95a1]">
                개
              </span>
            </div>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-[#4e5968]">
            상품 설명
          </label>

          <textarea
            rows={6}
            defaultValue="ESSUNO의 베이직 오버사이즈 티셔츠입니다."
            className="w-full resize-none rounded-lg border border-[#e5e8eb] p-4 text-sm outline-none focus:border-[#3182f6]"
          />
        </div>
      </div>
    </div>
  );
};

export default ProductBasicInfoSection;
