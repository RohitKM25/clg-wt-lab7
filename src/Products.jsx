import Create from "./Create";
import Productlists from "./Productlists";
import useFunction from "./useFunction";
import { BlinkBlur } from "react-loading-indicators";
function Products() {
  let { product, error, isLoading, setProduct } = useFunction(
    "http://localhost:4000/products"
  );

  if (isLoading) {
    return (
      <div className="loading">
        <BlinkBlur color="#32cd32" size="medium" text="" textColor="" />
      </div>
    );
  }
  return (
    <div>
      <Create />
      <div className="grid-container">
        {product.map((x) => {
          return (
            <Productlists
              key={x.id}
              id={x.id}
              title={x.title}
              description={x.description}
              category={x.category}
              price={x.price}
              image={x.image}
              set={setProduct}
            />
          );
        })}
        {error && <p>{error}</p>}
      </div>
    </div>
  );
}
export default Products;
