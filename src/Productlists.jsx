import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import useFunction from "./useFunction";

function Productlists(props) {
  const navigate = useNavigate();

  // 🔹 Delete confirmation
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axios.delete(`http://localhost:4000/products/${id}`).then(() => {
          Swal.fire("Deleted!", "Product has been removed.", "success");
          props.set((prev) => prev.filter((item) => item.id !== id));
        });
      }
    });
  };

  return (
    <Card
      className="shadow-sm border-0"
      style={{
        width: "18rem",
        borderRadius: "15px",
        overflow: "hidden",
        transition: "all 0.3s ease-in-out",
      }}
    >
      <div
        style={{
          backgroundColor: "#f8f9fa",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "220px",
        }}
      >
        <Card.Img
          variant="top"
          src={props.image}
          alt={props.title}
          style={{
            height: "200px",
            width: "200px",
            objectFit: "contain",
            borderRadius: "10px",
          }}
        />
      </div>

      <Card.Body style={{ textAlign: "center" }}>
        <Card.Title style={{ fontWeight: "600", fontSize: "1.1rem" }}>
          {props.title}
        </Card.Title>
        <Card.Text
          style={{
            color: "#555",
            fontSize: "0.9rem",
            height: "70px",
            overflow: "auto",
            marginBottom: "10px",
          }}
        >
          {props.description}
        </Card.Text>
        <Card.Text
          style={{ color: "#777", fontSize: "0.85rem", marginBottom: "5px" }}
        >
          {props.category}
        </Card.Text>
        <Card.Text style={{ fontWeight: "bold", fontSize: "1rem" }}>
          ₹{props.price}
        </Card.Text>

        {/* Action Buttons */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            marginTop: "10px",
          }}
        >
          <Button
            variant="outline-primary"
            size="sm"
            onClick={() => navigate(`/product/${props.id}`)}
          >
            View
          </Button>

          <AddShoppingCartIcon
            role="button"
            titleAccess="Add to Cart"
            style={{
              background: "#0D6EFD",
              color: "white",
              padding: "7px",
              borderRadius: "8px",
              height: "36px",
              width: "36px",
              cursor: "pointer",
              transition: "transform 0.2s",
            }}
            onMouseOver={(e) => (e.target.style.transform = "scale(1.1)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          />

          <EditIcon
            role="button"
            titleAccess="Edit Product"
            style={{
              background: "#198754",
              color: "white",
              padding: "7px",
              borderRadius: "8px",
              height: "36px",
              width: "36px",
              cursor: "pointer",
              transition: "transform 0.2s",
            }}
            onClick={() => navigate(`/update/${props.id}`)}
            onMouseOver={(e) => (e.target.style.transform = "scale(1.1)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          />

          <DeleteIcon
            role="button"
            titleAccess="Delete Product"
            style={{
              background: "#DC3545",
              color: "white",
              padding: "7px",
              borderRadius: "8px",
              height: "36px",
              width: "36px",
              cursor: "pointer",
              transition: "transform 0.2s",
            }}
            onClick={() => handleDelete(props.id)}
            onMouseOver={(e) => (e.target.style.transform = "scale(1.1)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          />
        </div>
      </Card.Body>
    </Card>
  );
}

export default Productlists;

