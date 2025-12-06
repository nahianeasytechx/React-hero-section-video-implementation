// SizeModal.jsx (only the component body changed)
import { Dialog, DialogTitle, DialogContent, IconButton, Grid, Typography, Box, Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useState, useEffect } from "react";

function SizeModal({ product, open, onClose, onSelectionComplete, productSizes, productColors }) {
  const [selectedSize, setSelectedSize] = useState(null);
  // store the full color object (or null)
  const [selectedColor, setSelectedColor] = useState(null);

  useEffect(() => {
    if (open) {
      setSelectedSize(null);
      setSelectedColor(null);
    }
  }, [open, product]);

  if (!product) return null;

  const hasSizes = productSizes && productSizes.length > 0;
  const hasColors = productColors && productColors.length > 0;

  const canAddToCart =
    (!hasSizes || selectedSize !== null) &&
    (!hasColors || selectedColor !== null);

  const handleAddToCart = () => {
    if (!canAddToCart) return;

    // Pass the size label and the full color object (or null)
    onSelectionComplete(
      hasSizes ? selectedSize : null,
      hasColors ? selectedColor : null
    );

    setSelectedSize(null);
    setSelectedColor(null);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        style: {
          borderRadius: 24,
          padding: "22px",
          position: "relative",
          overflow: "visible",
        },
      }}
    >
      <IconButton onClick={onClose} sx={{ position: "absolute", right: 10, top: 10, bgcolor: "#f1f1f1", "&:hover": { bgcolor: "#e0e0e0" } }}>
        <CloseIcon />
      </IconButton>

      <DialogTitle sx={{ textAlign: "center", fontWeight: 700, letterSpacing: 0.5, pb: 1, fontSize: "1.2rem" }}>
        Choose Your Options
      </DialogTitle>

      <DialogContent sx={{ pt: 1, pb: 2 }}>
        {hasSizes && (
          <>
            <Typography sx={{ fontWeight: 600, mb: 1.5, fontSize: "0.95rem" }}>
              Select Size <span style={{ color: "#ef4444" }}>*</span>
            </Typography>
            <Grid container spacing={1.5} sx={{ mb: 3 }}>
              {productSizes.map((s) => (
                <Grid item key={s.id}>
                  <Box
                    onClick={() => s.stock > 0 && setSelectedSize(s.label)}
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 600,
                      fontSize: "0.9rem",
                      cursor: s.stock > 0 ? "pointer" : "not-allowed",
                      opacity: s.stock > 0 ? 1 : 0.3,
                      border: selectedSize === s.label ? "2.5px solid #000" : "2px solid #dcdcdc",
                      bgcolor: selectedSize === s.label ? "#000" : "transparent",
                      color: selectedSize === s.label ? "#fff" : "#333",
                      "&:hover": {
                        transform: s.stock > 0 ? "scale(1.08)" : "none",
                        borderColor: s.stock > 0 && selectedSize !== s.label ? "#999" : undefined,
                      },
                      transition: "all 0.2s",
                    }}
                  >
                    {s.label}
                  </Box>
                </Grid>
              ))}
            </Grid>
          </>
        )}

        {hasColors && (
          <>
            <Typography sx={{ fontWeight: 600, mb: 1.5, fontSize: "0.95rem" }}>
              Select Color <span style={{ color: "#ef4444" }}>*</span>
            </Typography>
            <Grid container spacing={2} sx={{ mb: 3 }}>
              {productColors.map((c) => (
                <Grid item key={c.id}>
                  <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0.5 }}>
                    <Box
                      onClick={() => setSelectedColor(c)} // store the full object
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        bgcolor: c.hex || c.color || c.hexCode || c.value || "#fff",
                        cursor: "pointer",
                        border: selectedColor?.name === c.name ? "3.5px solid #000" : "2.5px solid #e0e0e0",
                        boxShadow: selectedColor?.name === c.name ? "0 4px 12px rgba(0,0,0,0.15)" : "0 2px 4px rgba(0,0,0,0.08)",
                        transition: "all 0.2s",
                        "&:hover": {
                          transform: "scale(1.15)",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                        },
                      }}
                    />
                    <Typography sx={{ fontSize: "0.75rem", textAlign: "center", textTransform: "capitalize", fontWeight: selectedColor?.name === c.name ? 600 : 400, color: selectedColor?.name === c.name ? "#000" : "#666" }}>
                      {c.name}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </>
        )}

        <Button
          fullWidth
          variant="contained"
          onClick={handleAddToCart}
          disabled={!canAddToCart}
          sx={{
            mt: 1,
            py: 1.8,
            borderRadius: "12px",
            textTransform: "none",
            fontSize: "15px",
            fontWeight: 600,
            bgcolor: "#000",
            "&:hover": { bgcolor: "#222" },
            "&:disabled": { bgcolor: "#e0e0e0", color: "#999" },
          }}
        >
          {!canAddToCart
            ? `Please Select ${!selectedSize && hasSizes ? 'Size' : ''}${!selectedSize && hasSizes && !selectedColor && hasColors ? ' & ' : ''}${!selectedColor && hasColors ? 'Color' : ''}`
            : 'Add to Cart'}
        </Button>
      </DialogContent>
    </Dialog>
  );
}

export default SizeModal;