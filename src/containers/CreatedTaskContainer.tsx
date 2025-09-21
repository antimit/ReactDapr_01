import React, { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  Box,
  Button,
  Typography,
  TextField,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import { styled } from "@mui/material/styles";

import Spinner from "../components/Spinner";

import type { AppDispatch, RootState } from "../store/redux";
import { createTask } from "../store/redux/taskSlice";
import type { TaskDto } from "../api/projectService";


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

const CreatedTaskContainer: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { status, error: createError } = useSelector(
    (state: RootState) => state.projects
  );

  const [formData, setFormData] = useState<TaskDto>({
    code: "",
    projectId: "",
    description: "",
    deadline: "",
    urgency: "",
    place: ""
  });

  
  const loading = status === "loading";

  
  // useEffect(() => {
  //   if (status === "created") {
  //     navigate(`/projects/${formData.code}`);
  //   }
  // }, [status, navigate, formData.code]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDeleteToggle = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, deleted: e.target.checked }));
  };

  const handleOnSave = () => {
    dispatch(createTask(formData));
  };

  return (
    <StyledBox>
      <Typography variant="h4" gutterBottom>
        Create a New Task
      </Typography>

      <TextField
        name="code"
        label="Task Code"
        value={formData.code}
        onChange={handleInputChange}
        required
        margin="normal"
        fullWidth
      />

      <TextField
        name="projectId"
        label="Project Id"
        value={formData.projectId}
        onChange={handleInputChange}
        required
        margin="normal"
        fullWidth
      />

      <TextField
        name="description"
        label="Description"
        value={formData.description}
        onChange={handleInputChange}
        margin="normal"
        fullWidth
        multiline
        rows={4}
      />


      <TextField
        name="deadline"
        label="Deadline"
        value={formData.deadline}
        onChange={handleInputChange}
        margin="normal"
        fullWidth
        multiline
        rows={4}
      />



      <TextField
        name = "urgency"
        label="urgency"
        value={formData.urgency}
        onChange={handleInputChange}
        margin="normal"
        fullWidth
        multiline
        rows={4}
      />

      <TextField
        name="place"
        label="Place"
        value={formData.place}
        onChange={handleInputChange}
        margin="normal"
        fullWidth
        multiline
        rows={4}
      />



      {createError && (
        <Typography color="error" sx={{ mt: 2 }}>
          {createError}
        </Typography>
      )}

      <Box sx={{ position: "relative", mt: 3 }}>
        <Button
          variant="contained"
          color="primary"
          disabled={loading || !formData.code || !formData.projectId}
          onClick={handleOnSave}
        >
          Create Task
        </Button>
        {loading && (
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          >
            <Spinner />
          </Box>
        )}
      </Box>
    </StyledBox>
  );
};

export default CreatedTaskContainer;
