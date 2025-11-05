import { Button } from "@mui/material";
import BrushIcon from "@mui/icons-material/Brush";

export default function Controls() {
  return (
    <div>
      <Button
        variant="outlined"
        sx={{
          width: "50px",
          minWidth: "25px",
          height: "50px",
          minHeight: "25px",
          color: "gray",
          borderColor: "black",
          borderRadius: "10px",
          borderWidth: "3px",
        }}
      >
        <BrushIcon sx={{ color: "black", fontSize: "50px" }} />
      </Button>
    </div>
  );
}
