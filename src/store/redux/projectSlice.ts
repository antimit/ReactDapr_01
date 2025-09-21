
import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import api from "../../api/api";
import { getProject, type ProjectDto, type TaskDto, upsertProject, createTask as createTaskApi, listProjects } from "../../api/projectService";
import type {  AxiosResponse } from "axios";

import { softDeleteProject } from "../../api/projectService";
import { AccessTime } from "@mui/icons-material";
interface ProjectState {
  current: ProjectDto | null;
  plannedProjects: ProjectDto[];
  selectedProject: ProjectDto | null;
  editedProject: ProjectDto | null;
  items: string[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed' | 'created' | 'deleted';
  error: string | null;
}

const initialState: ProjectState = {
  current: null,
  plannedProjects: [],
  selectedProject: null,
  editedProject : null,
  items: [],
  status: 'idle',
  error: null,
};

export const fetchProject = createAsyncThunk<
  ProjectDto,
  string,
  { rejectValue: string }
>(
  "projects/fetchProject",
  async (code, { rejectWithValue }) => {
    try {
      const res = await getProject(code);
      console.log("Project was fetched");
      return res.data;
    } catch {
      return rejectWithValue("Could not load project");
    }
  }
);




// export const fetchProjectAdvanced = createAsyncThunk(
//   "projects/fetchProjectAdvanced",
//   async (arg :{id? : string}, {rejectWithValue}) =>
//   {
//     const res = await getProject(arg.id);
//       return res.data;
//   }
// )




export const fetchPlannedProjects = createAsyncThunk<
ProjectDto[],
void,
{rejectValue: string}>(

  "projects/GetAllProjects",
  async(_:void, {rejectWithValue}) =>{
  try{
    const res = await listProjects();
    return res.data;
  }
  catch{
    return rejectWithValue("Could not fetch projects");
  }
  }
);


export const createProject = createAsyncThunk<
  ProjectDto,
  ProjectDto,
  { rejectValue: string }
>(
  "projects/createProject",
  async (dto, { rejectWithValue }) => {
    try {
      const res = await upsertProject(dto.id, dto);
      return res.data;
    } catch {
      return rejectWithValue("Could not create project");
    }
  }
);




export const softDeletePlannedProject = createAsyncThunk<void, string,{rejectValue:string}>(
  "projects/softDelete",
  async (projectCode, {rejectWithValue}) => { 
    try{
      const res = await softDeleteProject(projectCode);
      return res.data;
    }
    catch
    {
      return rejectWithValue("Could not delete project"); 
    }
  }
)



const projectSlice = createSlice({
  name: "project",
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<string>) {
      state.items.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      


    .addCase(fetchProject.pending, (state) => {
      state.status = 'loading';
      state.error = null;
      state.selectedProject = null; 
    })
    .addCase(fetchProject.fulfilled, (state, action) => {
      state.status = 'succeeded';
      state.selectedProject = action.payload;
      
    })
    .addCase(fetchProject.rejected, (state, action) => {
      state.status = 'failed';
      state.error = action.payload ?? action.error.message ?? null;
      state.selectedProject = null; 
    })



      .addCase(fetchPlannedProjects.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchPlannedProjects.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.plannedProjects = action.payload;
      })
      .addCase(fetchPlannedProjects.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? action.error.message ?? null;
      })
      .addCase(createProject.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(createProject.fulfilled, (state, action) => {
        state.status = 'created';
        state.items.push(action.payload.id);
      })
      .addCase(createProject.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? action.error.message ?? null;
      })


      .addCase(softDeletePlannedProject.pending, (state) =>{
        state.status = 'loading';
        state.error = null;
      })
      
      .addCase(softDeletePlannedProject.fulfilled, (state, action) =>{
        state.status = 'deleted';
        state.error = null;
      })
      
      .addCase(softDeletePlannedProject.rejected, (state,action) =>{
        state.status = 'failed';
        state.error = action.payload ?? action.error.message ?? null;
      });



     
      




  },
});

export const { addItem } = projectSlice.actions;
export default projectSlice.reducer;
