
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";

import type { AppDispatch, RootState } from "../store/redux";

import Brand from "../components/Brand";
import CreatedProjectContainer from "../containers/CreatedProjectContainer";
import CreatedTaskContainer from "../containers/CreatedTaskContainer";
import AllProjectsContainer from "../containers/AllProjectsContainer";



const AllProjectsPage = () => {
    return (
        <AllProjectsContainer/>  
    );
  };
export default AllProjectsPage;


