import {createSlice} from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: 'user',
    initialState: {
        avatar: 'https://gravatar.com/avatar/000?d=monsterid',
        name: 'Monster'
    },
    reducers: {
        changeName: (state, action) => {
            state.name = action.payload || state.name
        },
        changeAvatar: (state, action) => {
            state.avatar = action.payload || state.avatar
        }

    }

})

export const {changeName, changeAvatar} = userSlice.actions;
export default userSlice.reducer;