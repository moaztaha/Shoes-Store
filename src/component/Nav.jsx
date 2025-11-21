import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";

import { InputBase } from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(3),
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("md")]: {
      width: "20ch",
    },
  },
}));

function Nav() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const upadtedCartCount = () => {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      setCartCount(cart.length);
    };

    upadtedCartCount();
    window.addEventListener("cartUpdated", upadtedCartCount);
    return () => {
      window.removeEventListener("cartUpdated", upadtedCartCount);
    };
  }, []);
  return (
    <Toolbar sx={{ backgroundColor: "#4e7661", color: "white" }}>
      <Typography variant="h6" noWrap component="div">
        Shop
      </Typography>

      <Box sx={{ flexGrow: 1, display: "flex", justifyContent: "center" }}>
        <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>

          <StyledInputBase
            placeholder="Search for products…"
            inputProps={{ "aria-label": "search" }}
            onChange={(e) => {
              const query = e.target.value;
              window.dispatchEvent(
                new CustomEvent("searchQueryChanged", { detail: query })
              );
            }}
          />
        </Search>
      </Box>
      <Link to="/cart">
        <IconButton
          size="large"
          color="inherit"
          position="relative"
          sx={{ color: "#fff" }}>
          <ShoppingBagIcon />
          <span className="quantity">{cartCount}</span>
        </IconButton>
      </Link>
    </Toolbar>
  );
}

export default Nav;
