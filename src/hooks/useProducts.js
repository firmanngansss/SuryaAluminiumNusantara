import { useCallback, useEffect, useState } from "react";
import { getProducts } from "../services/productService";

export function useProducts() {
  const [state, setState] = useState({ products: [], loading: true, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    getProducts()
      .then((products) => active && setState({ products, loading: false, error: null }))
      .catch((error) => active && setState({ products: [], loading: false, error }));
    return () => {
      active = false;
    };
  }, [attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, retry };
}
