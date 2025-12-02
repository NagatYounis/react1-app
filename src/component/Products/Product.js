import React, { useRef, useState } from "react";
import "./Product.css";
import { Link } from "react-router-dom";
import Rating from "./Rating";
const Product = ({ products }) => {
  const [id, setid] = useState(1);
  const reference = useRef();
  reference.current = "All";
  const sortArr =
    id === 1
      ? products
      : id === 2
      ? products.filter((item) => item.catgory === "box")
      : products;
  console.log(id);
  return (
    <div className="products">
      <h1>Our Products</h1>
      <div className="products-links">
        <Link
          ref={reference}
          onClick={() => setid(1)}
          className={id === 1 ? "active" : ""}
        >
          All
        </Link>
        <Link
          onClick={() => setid(2)}
          className={id === 2 ? "active" : ""}
          id="2"
        >
          Boxes
        </Link>
        <Link
          id="3"
          onClick={() => setid(3)}
          className={id === 3 ? "active" : ""}
        >
          Bouquets
        </Link>
        <Link
          onClick={() => setid(4)}
          className={id === 4 ? "active" : ""}
          id="4"
        >
          Arrangments
        </Link>

        <div className="productss">
          {sortArr.map((product) => (
            <div className="product-details" key={product.id}>
              <div className="image">
                <img src={product.image} alt={product.title} />
                <span>
                  <h4>Quick View</h4>
                </span>
              </div>
              <div className="product-body">
                <div className="product-title">{product.title}</div>
                <div className="product-price">{product.priceFrom}$</div>
                <Rating rating={product.rating} review={product.reviews} />
                <hr></hr>
                <div className="cartAd">
                  <p>+Add To Cart</p>
                  <p><i className="bi bi-heart"></i></p>
                </div>
            
              </div>
            </div>
          ))}
          <button>View All</button>
        </div>
      </div>
    </div>
  );
};

export default Product;
