import TextField from "@mui/material/TextField";
import DemoPaper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import { useState } from "react";
function Add() {
  let [newProduct, setNewProduct] = useState({
    title: "",
    price: 0,
    description:
      "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    category: "",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
    rating: {
      rate: 0,
      count: 0,
    },
  });
  function addProduct(event) {
    const { name, value } = event.target;
    console.log(name, value);
    if (name.includes("rating.")) {
      let l = name.split("rating.")[1];
      setNewProduct({
        ...newProduct,
        rating: { ...newProduct.rating, [l]: value },
      });
    } else {
      setNewProduct({
        ...newProduct,
        [name]: value,
      });
    }

    console.log(newProduct);
  }
  function handleAdd(event) {
    event.preventDefault();
    fetch("http://localhost:4000/products", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(newProduct),
    }).then(() => {
      alert("Data added Successfully");
      setNewProduct({
        title: "",
        price: 0,
        description:
          "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
        category: "",
        image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
        rating: {
          rate: 0,
          count: 0,
        },
      });
    });
  }
  return (
    <div className="create-form">
      <DemoPaper
        variant="elevation"
        style={{ height: "400px", width: "400px", padding: "20px" }}
      >
        <h1 style={{ textAlign: "center" }}>Add a Product</h1>
        <Grid component="form" container spacing={2} onSubmit={handleAdd}>
          <Grid size={12}>
            <TextField
              id="outlined-basic"
              label="Name"
              name="title"
              variant="outlined"
              fullWidth
              onChange={addProduct}
              value={newProduct.title}
            />
          </Grid>
          <Grid size={4}>
            <TextField
              id="outlined-basic"
              label="Rate"
              variant="outlined"
              fullWidth
              onChange={addProduct}
              name="rating.rate"
              value={newProduct.rating.rate}
            />
          </Grid>
          <Grid size={4}>
            <TextField
              id="outlined-basic"
              label="Count"
              variant="outlined"
              fullWidth
              onChange={addProduct}
              name="rating.count"
              value={newProduct.rating.count}
            />
          </Grid>
          <Grid size={4}>
            <TextField
              id="outlined-basic"
              label="Price"
              variant="outlined"
              fullWidth
              onChange={addProduct}
              name="price"
              value={newProduct.price}
            />
          </Grid>
          <Grid size={12}>
            <TextField
              id="outlined-basic"
              label="Category"
              variant="outlined"
              fullWidth
              onChange={addProduct}
              name="category"
              value={newProduct.category}
            />
          </Grid>

          <Button
            variant="contained"
            style={{ margin: "15px", height: "40px" }}
            type="submit"
            fullWidth
          >
            Submit
          </Button>
        </Grid>
      </DemoPaper>
    </div>
  );
}
export default Add;
