import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import api from "../../api/api";
import { type TaskDto, createTask as createTaskApi } from "../../api/projectService";


interface TaskState {
    items: string[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed' | 'created' | 'deleted';
    error: string | null;
}

const initialState: TaskState = {
    items: [],
    status: 'idle',
    error: null,
};


export const createTask = createAsyncThunk<
    TaskDto, TaskDto, { rejectValue: string }>
    (
        "tasks/createTask",
        async (dto, { rejectWithValue }) => {
            try {
                const res = await createTaskApi(dto);
                return res.data;
            }
            catch {
                return rejectWithValue("Could not create project");
            }
        }

    );

const taskSlice = createSlice({
    name: "task",
    initialState,
    reducers: {
        addItem(state, action: PayloadAction<string>) {
            state.items.push(action.payload);
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(createTask.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(createTask.fulfilled, (state, action) => {
                state.status = 'created';
                state.items.push(action.payload.code);
            })
            .addCase(createTask.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload ?? action.error.message ?? null;
            });

    },
});

export const { addItem } = taskSlice.actions;
export default taskSlice.reducer;