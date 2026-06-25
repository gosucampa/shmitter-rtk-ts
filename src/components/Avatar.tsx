
import {changeAvatar, changeName} from "../features/user/userSlice.ts"
import {useAppDispatch, useAppSelector} from "../app/hooks.ts";

interface AvatarProps {
    size?: 'small';
}

const Avatar = ({size}: AvatarProps) => {
    const {avatar, name} = useAppSelector(state => state.user);
    const dispatch = useAppDispatch();

    return (
        <img
            onClick={() => {
                const url = prompt('Enter user url');
                dispatch(changeAvatar(url));
            }}
            onContextMenu={(e) => {
                e.preventDefault()
                const newName = prompt('Enter new name');
                dispatch(changeName(newName));
            }}
            className={`user-avatar ${size ?? ''}`}
            src={avatar}
            alt={name}
            style={{cursor: 'pointer'}}
        />
    );
};

export default Avatar;