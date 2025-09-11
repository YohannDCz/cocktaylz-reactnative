import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SelectedTagsState {
  selectedTags: string[];
}

const initialState: SelectedTagsState = {
  selectedTags: [],
};
const selectedTagsSlice = createSlice({
  name: 'selectedTags',
  initialState,
  reducers: {
    addSelectedTag: (state, action: PayloadAction<string>) => {
      const exists = state.selectedTags?.find(tagName => tagName === action.payload);
      if (!exists) {
        state.selectedTags?.push(action.payload);
      }
    },
    removeSelectedTag: (state, action: PayloadAction<string>) => {
      state.selectedTags = state.selectedTags.filter(
        tagName => tagName !== action.payload
      );
    },
    clearSelectedTags: (state) => {
      state.selectedTags = [];
    },
  },
});

export const { addSelectedTag, removeSelectedTag, clearSelectedTags } = selectedTagsSlice.actions;
export default selectedTagsSlice.reducer;
