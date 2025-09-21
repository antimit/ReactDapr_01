import type { AxiosResponse } from "axios";
import api from "./api";

export interface ProjectDto {
  id :string,
  name :string,
  notes:string,
  deleted: boolean
}



export interface TaskDto {
  code: string,
    projectId:string,
    description:string,
    deadline:string,
    urgency:string,
    place:string
}

export const upsertProject = (
  code: string,
  dto: ProjectDto
): Promise<AxiosResponse<ProjectDto>> => {
  return api.post<ProjectDto>(`/project/`, dto);
};

export const listProjects = () : Promise<AxiosResponse<ProjectDto[]>> => {
  return api.get<ProjectDto[]>("/project/GetAllProjects");
}

export const getProject = (
  projectId: string
): Promise<AxiosResponse<ProjectDto>> =>
{
  return api.get<ProjectDto>(`/project/`, {params:{projectId}});
}

export const softDeleteProject = (
  projectId : string):
  Promise<AxiosResponse<void>> => {
  return api.delete<void>(`/project/`, {params:{projectId}});
} 

  
  
export const listTasks = (
  projectCode: string
): Promise<AxiosResponse<TaskDto[]>> => {
  return api.get<TaskDto[]>(`/project/${projectCode}/tasks`);
};

export const createTask = (
  dto: TaskDto
): Promise<AxiosResponse<TaskDto>> => {
  return api.post<TaskDto>(`/task/`, dto);
};






//export const update