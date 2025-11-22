import { addToCartAPI } from "../services/CartServices";
import "./Product.css"

function Product({ image, title, price, product }) {

const addToCart = async () => {
  const userId = "12345";
  await addToCartAPI(userId, product); 
  alert("Added to cart!");
};

  return (
    <div className="card">
      <img src={image} alt="" width={270} height={230} />
      <h4>{title}</h4>
      <p>${price}</p>

      <button>Add Details</button>
      <button onClick={addToCart}>Add To Cart</button>
    </div>
  );
}

export default Product;
