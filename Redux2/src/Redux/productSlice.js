import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"


// Async Function -

const fetchProducts = createAsyncThunk("products/fetchProducts", async (_,{rejectWithValue}) => {
  try {
    const res = await fetch("https://dummyjson.com/products")

    if (!res.ok) {
      throw new Error("Fetchig issue..");
    }
       const data = await res.json()
       return data.products // This is Payload
  } catch (error) {
    return rejectWithValue(error) // This is action.error.massage
  }
}) 

// Create initialState --

const initialState = {
  items : [],
  status : "idle",
  error : null
}


// Create Reducers -

const productSlice = createSlice({
  name : "productSlice",
  initialState,
  extraReducers: (builder) => {
  builder.addCase(fetchProducts.pending,(state) => {
    state.status = "Loading"
  })

builder.addCase(fetchProducts.fulfilled,(state,action) => {
  state.status = "Succeeded"
  state.items = action.payload
})

builder.addCase(fetchProducts.rejected,(state,action) => {
  state.status = "Failed"
  state.error = action.payload || action.error.message
})

  }
})

export default productSlice.reducer
export {fetchProducts}