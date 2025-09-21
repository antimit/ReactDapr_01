import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import ProjectDetailsContainer from "../containers/ProjectDetailsContainer";
import EditProjectContainer from "../containers/EditProjectContainer";

import type { AppDispatch, RootState } from "../store/redux";
import { fetchPlannedProjects, fetchProject } from "../store/redux/projectSlice";

import {
  getProject,
  upsertProject,
  createTask as createTaskApi,
  listProjects,
  type ProjectDto,
  type TaskDto,
} from "../api/projectService";



const EditProjectPage = () =>{  

    const {id} = useParams();
    const dispatch = useDispatch<AppDispatch>();

    const plannedProject = useSelector((state : RootState) => state.projects.selectedProject);


    useEffect(() =>{
        if(id)
        {
            dispatch(fetchProject(id));
            console.log("useEffect definely works");
        }
    },[id, dispatch])

    return (<>
  
    
    {plannedProject && <EditProjectContainer project = {plannedProject}/>}
    
    </>
    );
    
}

export default EditProjectPage;
