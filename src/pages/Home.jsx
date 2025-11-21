import Container from "@mui/material/Container";
import products from "../products.json";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Grid,
  IconButton,
  Stack,
  Typography,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import { useEffect, useState } from "react";

const addToCart = (product) => {
  const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

  const inCart = existingCart.find((item) => item.id == product.id);

  if (!inCart) {
    const updatedCart = [...existingCart, { ...product, quantity: 1 }];
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    alert(`${product.productname} added to cart`);
  } else {
    alert(`${product.productname} already in cart`);
  }
};

function Home() {
  const [filterSortOption, setFilterSortOption] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handelSearchChange = (e) => {
      setSearchQuery(e.detail.toLowerCase());
    };
    window.addEventListener("searchQueryChanged", handelSearchChange);
    return () => {
      window.removeEventListener("searchQueryChanged", handelSearchChange);
    };
  }, []);

  const handleFilterSort = () => {
    let filterd = [...products];

    if (filterSortOption === "new" || filterSortOption === "sale") {
      filterd = filterd.filter((product) => product.tag === filterSortOption);
    }

    if (filterSortOption === "high") {
      filterd = filterd.sort(
        (a, b) =>
          parseFloat(b.price.replace("$", "")) -
          parseFloat(a.price.replace("$", ""))
      );
    }

    if (filterSortOption === "low") {
      filterd = filterd.sort(
        (a, b) =>
          parseFloat(a.price.replace("$", "")) -
          parseFloat(b.price.replace("$", ""))
      );
    }

    if (searchQuery.trim()) {
      filterd = filterd.filter((product) =>
        product.productname.toLowerCase().includes(searchQuery)
      );
    }

    return filterd;
  };

  return (
    <Container maxWidth="lg" sx={{ padding: "50px" }}>
      <Typography
        variant="h4"
        sx={{ textAlign: "center", fontWeight: "bold", mb: "30px" }}>
        Our Products
      </Typography>

      <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 5,mr:5 }}>
        <FormControl
          sx={{
            minWidth: 200,
            backgroundColor: "#f5f5f5",
            borderRadius: "8px",
            marginRight: "40px",
            "& .MuiInputBase-root": { color: "#333" },
            "& .MuiOutlinedInput-notchedOutline": { borderColor: "#4e7661" },
          }}>
          <InputLabel id="filter-select-label">Filter Products</InputLabel>
          <Select
            labelId="filter-select-label"
            label="Filter Products"
            value={filterSortOption}
            onChange={(e) => setFilterSortOption(e.target.value)}>
            <MenuItem value="all">All Products</MenuItem>
            <MenuItem value="new">New Products</MenuItem>
            <MenuItem value="sale">Sale Products</MenuItem>
            <MenuItem value="high">Price: High to Low</MenuItem>
            <MenuItem value="low">Price: Low to High</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <Grid container spacing={3}>
        {handleFilterSort().map((product) => (
          <Grid item xs={12} sm={6} md={3} key={product.id}>
            <Card
              sx={{
                position: "relative",
                width: 250,
                height: 350,
                borderRadius: 2,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: 3,
                "&:hover .add-to-cart": {
                  opacity: 1,
                  transform: "translateY(0)",
                },
              }}>
              {product.tag && (
                <Box
                  sx={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    backgroundColor: product.tag === "new" ? "red" : "green",
                    color: "#fff",
                    padding: "2px 6px",
                    borderRadius: "4px",
                    zIndex: 2,
                  }}>
                  {product.tag.toUpperCase()}
                </Box>
              )}

              <Box
                sx={{
                  position: "relative",
                  height: 350,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  overflow: "hidden",
                }}>
                <CardMedia
                  component="img"
                  image={product.image}
                  alt={product.productname}
                  sx={{
                    maxHeight: "100%",
                    maxWidth: "100%",
                    objectFit: "contain",
                    mt: "20px",
                  }}
                />

                <IconButton
                  className="add-to-cart"
                  sx={{
                    position: "absolute",
                    bottom: 10,
                    background: "#4e7661",
                    color: "#fff",
                    borderRadius: "50%",
                    opacity: 0,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      background: "#2c4636",
                    },
                  }}
                  onClick={() => addToCart(product)}>
                  <AddShoppingCartIcon />
                </IconButton>
              </Box>

              <CardContent sx={{ textAlign: "center" }}>
                <Typography variant="subtitle1" noWrap>
                  {product.productname}
                </Typography>
                <Stack
                  direction="row"
                  spacing={1}
                  justifyContent="center"
                  alignItems="center"
                  mt={1}>
                  <Typography sx={{ color: "#4e7661", fontWeight: "bold" }}>
                    {product.price}
                  </Typography>
                  {product.oldprice && (
                    <Typography
                      sx={{ textDecoration: "line-through", color: "red" }}>
                      {product.oldprice}
                    </Typography>
                  )}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default Home;
