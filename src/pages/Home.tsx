
import type {  AppDispatch,RootState } from "../store/redux";
import { useEffect } from "react";
import { type UseDispatch,useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Brand from "../components/Brand";
import CreatedProjectContainer from "../containers/CreatedProjectContainer";
import CreatedTaskContainer from "../containers/CreatedTaskContainer";


const Home = () => {
    
   
  
   
  
    return (
      <>
          <Box my={8}>
            <CreatedProjectContainer/>
            <CreatedTaskContainer/>
          </Box>
      </>
    );
  };

export default Home;