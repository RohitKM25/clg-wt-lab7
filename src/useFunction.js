import axios from "axios";
import { useEffect, useState } from "react";
function useFunction(url) {
  let [isLoading, setIsLoading] = useState(true);
  let [error, setError] = useState("");
  let [product, setProduct] = useState([]);
  useEffect(() => {
    let fetchApi = async () => {
      try {
        let res = await axios.get(url);
        setProduct(res.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchApi();
  }, []);
  return { product, error, isLoading, setProduct };
}
export default useFunction;
