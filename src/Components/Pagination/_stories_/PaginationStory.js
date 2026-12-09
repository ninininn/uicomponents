import { Pagination } from "../Pagination";
import "../Pagination.css";
import "../../Select/Select.css";

//移除未設定的 args，避免以 undefined 覆蓋元件預設值
const omitUndefined = (obj) =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined));

export const createPagination = ({
  total,
  pageSize,
  currentPage,
  jump,
  controlPage,
  theme,
  handler,
}) => {
  const parent = document.createElement("div");
  parent.className = "mx-auto grid place-items-center gap-2";

  const status = document.createElement("p");
  status.className = "text-sm text-gray-500";

  const pagination = new Pagination(
    omitUndefined({
      total,
      pageSize,
      currentPage,
      jump,
      controlPage,
      theme,
      handler: (payload) => {
        status.textContent = `handler：page=${payload.page}，size=${payload.size}`;
        handler?.(payload);
      },
    })
  );
  status.textContent = `共 ${total ?? 0} 筆資料，${pagination.total} 頁`;

  parent.append(pagination.el, status);
  return parent;
};
