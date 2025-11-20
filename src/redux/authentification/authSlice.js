import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

/* =======================================================
   🔐 LOGIN (POST /login)
======================================================= */
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, thunkAPI) => {
    try {
      const response = await fetch("http://localhost:3001/api/v1/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        return thunkAPI.rejectWithValue(data.message);
      }

      return data.body.token; // ⬅️ On retourne le token uniquement
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

/* =======================================================
   👤 GET PROFILE (POST /profile)
======================================================= */
export const getUserProfile = createAsyncThunk(
  "auth/getUserProfile",
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;

    try {
      const response = await fetch("http://localhost:3001/api/v1/user/profile", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        return thunkAPI.rejectWithValue(data.message);
      }

      return data.body; // contient : email, firstName, lastName, userName
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

/* =======================================================
   ✏️ UPDATE USERNAME (PUT /profile)
======================================================= */
export const updateUserName = createAsyncThunk(
  "auth/updateUserName",
  async (newUserName, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;

    const response = await fetch("http://localhost:3001/api/v1/user/profile", {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ userName: newUserName }),
    });

    const data = await response.json();
    if (!response.ok) return thunkAPI.rejectWithValue(data.message);

    return data.body;
  }
);


/* =======================================================
   🧩 SLICE
======================================================= */
const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: null,
    user: null,
    loading: false,
    error: null,
  },

  reducers: {
    logout: (state) => {
      state.token = null;
      state.user = null;
    },
  },

  extraReducers: (builder) => {
    /* LOGIN */
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    /* GET PROFILE */
    builder.addCase(getUserProfile.fulfilled, (state, action) => {
      state.user = action.payload;
    });

    /* UPDATE USERNAME */
    builder.addCase(updateUserName.fulfilled, (state, action) => {
      state.user = action.payload;
    });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
