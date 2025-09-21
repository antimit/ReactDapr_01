
import { type AppDispatch, type RootState } from "../store/redux";
import { type useEffect } from "react";
import { type UseDispatch,useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Brand from "../components/Brand";
import CreatedProjectContainer from "../containers/CreatedProjectContainer";
import CreatedTaskContainer from "../containers/CreatedTaskContainer";
// import ProjectDetailsContainer from "../containers/ProjectDetailsContainer";


const ProjectPage = () => {
    
    
  
    return (
      <>
         
          <Box my={8}>
            <Brand />
            {/* <ProjectDetailsContainer/> */}
            
            
          </Box>
        
      </>
    );
  };

export default ProjectPage;