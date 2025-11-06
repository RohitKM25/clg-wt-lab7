import TextField from "@mui/material/TextField";
import DemoPaper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useFunction from "./useFunction";
import axios from "axios";

function Update() {
  let [currProduct, setCurrProduct] = useState(null);
  let { id } = useParams();
  let navigate = useNavigate();
  console.log(id);
  useEffect(() => {
    axios
      .get(`http://localhost:4000/products/${id}`)
      .then((res) => setCurrProduct(res.data));
  }, []);
  function updateProduct(event) {
    const { name, value } = event.target;
    console.log(name, value);
    if (name.includes("rating.")) {
      let l = name.split("rating.")[1];
      setCurrProduct({
        ...currProduct,
        rating: { ...currProduct.rating, [l]: value },
      });
    } else {
      setCurrProduct({
        ...currProduct,
        [name]: value,
      });
    }

    console.log(currProduct);
  }
  function updateChange(event) {
    event.preventDefault();
    fetch(`http://localhost:4000/products/${id}`, {
      method: "PUT",
      headers: {
        "content-Type": "application/json",
      },
      body: JSON.stringify(currProduct),
    }).then(() => {
      alert("Save successfully");
      navigate("/products");
    });
  }
  if (currProduct != null) {
    return (
      <div className="create-form">
        <DemoPaper
          variant="elevation"
          style={{ height: "400px", width: "400px", padding: "20px" }}
        >
          <h1 style={{ textAlign: "center" }}>Update a Product</h1>
          <Grid component="form" container spacing={2} onSubmit={updateChange}>
            <Grid size={12}>
              <TextField
                id="outlined-basic"
                label="Name"
                name="title"
                variant="outlined"
                fullWidth
                onChange={updateProduct}
                value={currProduct.title}
              />
            </Grid>
            <Grid size={4}>
              <TextField
                id="outlined-basic"
                label="Rate"
                variant="outlined"
                fullWidth
                onChange={updateProduct}
                name="rating.rate"
                value={currProduct.rating.rate}
              />
            </Grid>
            <Grid size={4}>
              <TextField
                id="outlined-basic"
                label="Count"
                variant="outlined"
                fullWidth
                onChange={updateProduct}
                name="rating.count"
                value={currProduct.rating.count}
              />
            </Grid>
            <Grid size={4}>
              <TextField
                id="outlined-basic"
                label="Price"
                variant="outlined"
                fullWidth
                onChange={updateProduct}
                name="price"
                value={currProduct.price}
              />
            </Grid>
            <Grid size={12}>
              <TextField
                id="outlined-basic"
                label="Category"
                variant="outlined"
                fullWidth
                onChange={updateProduct}
                name="category"
                value={currProduct.category}
              />
            </Grid>

            <Button
              variant="contained"
              style={{ margin: "15px", height: "40px" }}
              type="submit"
              fullWidth
            >
              SAVE
            </Button>
          </Grid>
        </DemoPaper>
      </div>
    );
  } else {
    return <div>Loading...</div>;
  }
}
export default Update;
