import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";
function Create() {
  let navigate = useNavigate();
  return (
    <Button
      variant="outline-primary"
      style={{ marginLeft: "20px", marginTop: "20px" }}
      onClick={() => navigate("/add")}
    >
      ADD
    </Button>
  );
}
export default Create;
