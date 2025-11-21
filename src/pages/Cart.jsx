import { useEffect, useState } from "react";
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
  Stack,
  Button,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";



function Cart() {
  const [cartItems, setCartItems] = useState([]);


  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);
  },[]);

  const updateCart = (items) => {
    setCartItems(items);
    localStorage.setItem("cart", JSON.stringify(items));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const removItems = (id) => {
    const updated = cartItems.filter((item) => item.id !== id);
    updateCart(updated);
  };

  const changeQuantity = (productId, amount) => {
    const updated = cartItems.map((item) => {
      if (item.id === productId) {
        const newQuantity = item.quantity + amount;
        return { ...item, quantity: newQuantity > 0 ? newQuantity : 1 };
      }
      return item;
    });

    updateCart(updated);
  };

  const total = cartItems
    .reduce(
      (sum, item) =>
        sum + parseFloat(item.price.replace("$", "")) * item.quantity,
      0
    )
    .toFixed(2);

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Your Cart
      </Typography>
      <Grid container spacing={3}>
        {cartItems.map((item) => (
          <Grid item xs={12} key={item.id}>
            <Card
              sx={{
                display: "flex",
                alignItems: "center",
                p: 2,
                width: "100%",
              }}>
              <CardMedia
                component="img"
                sx={{ width: 150, height: 150, objectFit: "contain" }}
                image={item.image}
                alt={item.productname}
              />
              <CardContent sx={{ flexGrow: 1, ml: 3 }}>
                <Typography variant="h6">{item.productname}</Typography>
                <Typography variant="subtitle1" color="success.main">
                  {item.price}
                </Typography>
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{ mt: 1 }}
                  alignItems="center">
                  <Button
                    size="small"
                    sx={{ background: "#4e7661", color: "#fff" }}
                    onClick={() => changeQuantity(item.id, -1)}>
                    -
                  </Button>
                  <Typography sx={{ px: 2 }}>{item.quantity}</Typography>
                  <Button
                    sx={{ background: "#4e7661", color: "#fff" }}
                    size="small"
                    onClick={() => changeQuantity(item.id, 1)}>
                    +
                  </Button>
                </Stack>
              </CardContent>
              <IconButton onClick={() => removItems(item.id)}>
                <DeleteIcon />
              </IconButton>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Typography variant="h5" sx={{ mt: 4 }}>
        Total:{total}
      </Typography>
      <Button variant="contained" sx={{ mt: 2, background: "#4e7661" }}>
        Checkout
      </Button>
    </Container>
  );
}

export default Cart;
