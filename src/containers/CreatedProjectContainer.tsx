import React, { useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Box, Button, Typography, TextField, FormControlLabel, Checkbox } from "@mui/material";
import { styled } from "@mui/material/styles";

import Spinner from "../components/Spinner";
import type { AppDispatch, RootState } from "../store/redux";
import { createProject } from "../store/redux/projectSlice";
import type { ProjectDto } from "../api/projectService";

import { ProjectSchema, type ProjectInput } from "../validation/project.schema";

type FormErrors = Partial<Record<keyof ProjectInput | "general", string>>;

const StyledBox = styled(Box)(/* ...same styles... */);

const CreatedProjectContainer: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { status, error: createError } = useSelector((s: RootState) => s.projects);
  const loading = status === "loading";

  const [formData, setFormData] = useState<ProjectInput>({
    id: "",
    name: "",
    notes: "",
    deleted: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value } as ProjectInput));
    if (errors[name as keyof ProjectInput]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleDeleteToggle = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, deleted: e.target.checked }));
  };

  const handleOnSave = async () => {
    // 1) Validate with Zod
    const result = ProjectSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: FormErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof ProjectInput;
        // keep the first error per field
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    // 2) Use cleaned/trimmed data from schema
    const clean: ProjectInput = result.data;

    // 3) Dispatch to Redux and navigate
    try {
      await dispatch(createProject(clean as ProjectDto));
      navigate("/projects");
    } catch (e) {
      setErrors(prev => ({ ...prev, general: "Failed to create project" }));
    }
  };

  return (
    <StyledBox>
      <Typography variant="h4" gutterBottom>
        Create a New Project
      </Typography>

      <TextField
        name="id"
        label="Project ID"
        value={formData.id}
        onChange={handleInputChange}
        error={!!errors.id}
        helperText={errors.id || " "}
        required
        margin="normal"
        fullWidth
      />

      <TextField
        name="name"
        label="Project Name"
        value={formData.name}
        onChange={handleInputChange}
        error={!!errors.name}
        helperText={errors.name || " "}
        required
        margin="normal"
        fullWidth
      />

      <TextField
        name="notes"
        label="Notes"
        value={formData.notes ?? ""}
        onChange={handleInputChange}
        error={!!errors.notes}
        helperText={errors.notes || " "}
        margin="normal"
        fullWidth
        multiline
        rows={4}
      />

      <FormControlLabel
        control={<Checkbox checked={formData.deleted} onChange={handleDeleteToggle} name="deleted" />}
        label="Deleted"
      />

      {errors.general && (
        <Typography color="error" sx={{ mt: 1 }}>
          {errors.general}
        </Typography>
      )}
      {createError && (
        <Typography color="error" sx={{ mt: 1 }}>
          {createError}
        </Typography>
      )}

      <Box sx={{ position: "relative", mt: 3 }}>
        <Button
          variant="contained"
          color="primary"
          disabled={loading}
          onClick={handleOnSave}
        >
          Create Project
        </Button>
        {loading && (
          <Box sx={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}>
            <Spinner />
          </Box>
        )}
      </Box>
    </StyledBox>
  );
};

export default CreatedProjectContainer;
