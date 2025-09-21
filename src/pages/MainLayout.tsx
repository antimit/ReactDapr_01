import { Container, ThemeProvider } from "@mui/material";

import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import MainNavigationContainer from "../containers/MainNavigationContainer";
import theme from "../theme"

const MainLayout = () => {
  return (
    <>
        <ThemeProvider theme = {theme}>
        <Container maxWidth="lg">
          <MainNavigationContainer/>
        <Outlet />
        </Container>
        </ThemeProvider>
      <ToastContainer position="top-right" autoClose={3000} />    
    </>
  );
};

export default MainLayout;
