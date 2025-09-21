
import React, { useState,useEffect} from "react";
import type { ChangeEvent } from "react";

import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";



import {
  Box,
  Button,
  styled,
  Typography,
  TextField,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import Spinner from "../components/Spinner";
import type { AppDispatch, RootState } from "../store/redux";
import { fetchProject,softDeletePlannedProject } from "../store/redux/projectSlice";


const StyledBox = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: theme.palette.background.default,
  paddingTop: theme.spacing(6),
  paddingBottom: theme.spacing(6),
  maxWidth: "100vw",
  position: "relative",
}));


const ProjectDeleteContainer: React.FC = () => {
  
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const [inputId, setInputId] = useState("");

   useEffect(() => {
          
        }, [inputId]
      );

  const { selectedProject, status, error } = useSelector(
    (s: RootState) => s.projects
  );

  
   const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
      setInputId(e.target.value);
    };

  const handleDeleteClick = () =>{
    if(inputId.trim())
    {
      void dispatch(softDeletePlannedProject(inputId));
    }
    console.log("it worked");
  }

  return (
    
    <StyledBox>
       <Typography variant="h4" gutterBottom>
              Enter an Id
        </Typography>

         <TextField
                name="code"
                label="Project Code"
                value={inputId}
                onChange={handleInputChange}
                required
                margin="normal"
                fullWidth
              />

      <Button
        variant="contained"
        color="primary"
        onClick={handleDeleteClick}
        disabled={!inputId.trim() || status === "loading"}
      >
        Delete Project 
      </Button>

      {status === "loading" && <Typography>Loading…</Typography>}
      {status === "failed" && <Typography color="error">{error}</Typography>}

      {selectedProject && (
        <Box mt={4}>
          <Typography variant="h6">{selectedProject.name}</Typography>
          <Typography variant="body2" color="text.secondary">
            {selectedProject.notes || "No notes"}
          </Typography>
          <Typography
            variant="caption"
            color={selectedProject.deleted ? "error" : "success.main"}
          >
            {selectedProject.deleted ? "Deleted" : "Active"}
          </Typography>
        </Box>
      )}

 
    </StyledBox>
  
  );
};

export default ProjectDeleteContainer;





