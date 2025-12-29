const Product = (product) => {
    return (
      <li className="product">
        <p>
          Name: {product.name}
          <br />
          Price: {product.price}
        </p>
        <img
          src={product.img}
          alt="Img"
          style={{
            width: "80px",
            height: "80px",
            objectFit: "cover",
            marginRight: "8px",
          }}
        />
      </li>
    );
  };
export default Product; 