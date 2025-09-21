import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { useEffect, useState, lazy, Suspense, type ChangeEvent } from 'react';
import type { AppDispatch, RootState } from '../store/redux';

import { fetchProject, fetchPlannedProjects } from '../store/redux/projectSlice';

import {
  Box,
  Button,
  Typography,
  TextField,
  FormControlLabel,
  Checkbox,
  Card,
  CardContent,
  Stack,
} from '@mui/material';
import { styled, useTheme } from '@mui/material/styles';

import type { ProjectDto } from '../api/projectService';
import { softDeleteProject } from '../api/projectService';

import Spinner from '../components/Spinner';



export const toString = (num: unknown) => {
  
  return String(num);
};

const WarningPanel = lazy(() => import ("../components/WarningPanel"));

const AllProjectsContainer = () =>{
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>(); 
    const theme = useTheme();
    const plannedProjects = useSelector(
        (state: RootState) => state.projects.plannedProjects,
    );

    

    useEffect(() => {
        dispatch(fetchPlannedProjects());
      }, []
    );

    const [id, setId] = useState<string>("");

    const [isWarningPanelOpen,setWarningPanelOpen] = useState(false);
    const handleOnFindSpecificProject = () => {
      
        navigate("/project")
      };

    const handleOnDeleteSpecificProject = () => 
    {
        console.log("it is definetely here");
        navigate("/projects/deleteProject");
    }

    const handleOnUpdateSpecificProject = (projectCode : string) =>
    {
        navigate(`/projects/editProject/${projectCode}`)
    }
     const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        
        setId(e.target.value);
      };


    const handleOnOpenWarningPanel = () =>
    {
      setWarningPanelOpen(true);
      console.log("Hello");
      toString("hello");
    }

    const handleOnCloseWarningPanel = () =>
    {
      setWarningPanelOpen(false);
    }

    return (
        <Box py={10}>
            {plannedProjects.map((project: ProjectDto, index : number) =>(
                <Box my = {2} key = {`${project.name}`}>
                    <Card>
                        <CardContent>
                        <Typography variant="h6">{project.id}</Typography>
                        <Typography variant="h6">{project.name}</Typography>
                        <Typography variant="body2" color = "text.secondary">
                            {project.notes || "no notes"}
                        </Typography>
                        <Typography variant="caption" color = {project.deleted ? "error" : "success.main"}>
                            {project.deleted ? "Deleted" : "Active"}
                        </Typography>
                        </CardContent>
                    </Card>
                </Box>
            ))}

            <Box>
            <Button
          variant="contained"
          color="primary"
          
          onClick={handleOnFindSpecificProject}
        >
          Find Specific project
        </Button>
        
        <Button
          variant="contained"
          color="primary"
          
          
          onClick={handleOnDeleteSpecificProject}
        >
          Delete Specific project
        </Button>

        <Button
          variant="contained"
          color="primary"
          
          
          onClick={handleOnOpenWarningPanel}
        >
          Permanently Delete Project
        </Button>
        
         <TextField
                name="id"
                label="Project ID"
                value={id}
                onChange={handleInputChange}
                required
                margin="normal"
                fullWidth
              />

        <Button
          variant="contained"
          color="primary"
          
          
          onClick={() => handleOnUpdateSpecificProject(id)}
        >
          Update Specific project
        </Button>
        {isWarningPanelOpen && (
          <Suspense fallback={<Spinner/>}>
              <WarningPanel
              open={isWarningPanelOpen}
              onClose={handleOnCloseWarningPanel}
              title="Delete a project"
              content={
                <Box py={1} sx={{ minWidth: theme.spacing(56) }}>
                  <Typography variant="body1" gutterBottom>
                    Please confirm the deletion of this project.
                  </Typography>
                  <Typography variant="body1" color="error" gutterBottom>
                    Be aware that this action cannot be undone
                  </Typography>
                  <Stack direction="row" spacing={1} mt={3}>
                    <Button
                      variant="contained"
                      onClick={handleOnDeleteSpecificProject}
                      color="error"
                    >
                      Permanently delete
                    </Button>
                    <Button variant="outlined" onClick={handleOnCloseWarningPanel}>
                      Cancel
                    </Button>
                  </Stack>
                </Box>
              }
              />
          </Suspense>)}
        
            </Box>
        </Box>
    );
      
}



export default AllProjectsContainer;