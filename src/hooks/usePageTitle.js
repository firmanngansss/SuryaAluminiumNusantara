import { useEffect } from "react";
import { BUSINESS } from "../utils/business";

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${BUSINESS.name}` : `${BUSINESS.name} | Produk Aluminium & Material Konstruksi`;
  }, [title]);
}
