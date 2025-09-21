
import { useDispatch } from "react-redux";
import type { getProject, ProjectDto, TaskDto, upsertProject, createTask as createTaskApi, listProjects } from "../api/projectService";
import { useNavigate } from "react-router-dom";
import  { lazy, Suspense, useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import { cwd } from "process";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import { TextField, Typography } from "@mui/material";
import {
  Button,
  styled,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import Spinner from "../components/Spinner";

import {createProject} from "../store/redux/projectSlice"
import  { type AppDispatch,type  RootState } from "../store/redux";




interface Props
{
  project : ProjectDto;
}
const EditProjectContainer = ({project} : Props) => {

    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const [projectFormData, setProjectFormData] = useState<ProjectDto>(project);
  
    useEffect ( () => {
      setProjectFormData(project);

      console.log("");
    }, [project])

    const handleEditProject = <K extends string, V>(param: {
      [key in K]: V;
    }): void => {
      const key = Object.keys(param)[0] as K;
      const value = param[key];
  
      setProjectFormData((prevState) => {
        return { ...prevState, [key]: value };
      });
    };


    const handleInputChange =
    (key: string) => (e: ChangeEvent<HTMLInputElement>) => {
      handleEditProject({ [key]: e.target.value });
    };

      const handleDeleteToggle = (e: ChangeEvent<HTMLInputElement>) => {
        setProjectFormData((prev) => ({ ...prev, deleted: e.target.checked }));
      };

      const handleOnSave = () => {
          dispatch(createProject(projectFormData));
          navigate("/projects")
        };


  return (
  <>
  <Box py={10}>
    {projectFormData && (
      <Grid container spacing={4}>
        <Grid size={{xs: 12,md:8}}>
          <Stack spacing={2}>
            <Typography variant="h2" gutterBottom color="textSecondary">
              Manage your project
            </Typography>

            <Typography variant="h2" gutterBottom color="textSecondary">
              {projectFormData.id}
            </Typography>

            <TextField
            type = "text"
            label = "Name"
            value = {projectFormData.name}
            onChange={handleInputChange("name")}
            />

          
            <TextField
            type = "text"
            label = "Notes"
            value = {projectFormData.notes}
            onChange={handleInputChange("notes")}
            />

            <FormControlLabel
                    control={
                      <Checkbox
                        checked={projectFormData.deleted}
                        onChange={handleDeleteToggle}
                        name="deleted"
                      />
                    }
                    label="Deleted"
                  />


        <Box sx={{ position: "relative", mt: 3 }}>
        <Button
          variant="contained"
          color="primary"
          
          onClick={handleOnSave}
        >
          Update Project
        </Button>
      </Box>



          </Stack>
        </Grid>
      </Grid>
    )}
  </Box>
  </>
);



}

export default EditProjectContainer;