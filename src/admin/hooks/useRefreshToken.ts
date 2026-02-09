import { User } from 'firebase/auth';

async function refreshToken(user: User | null) {
    if (user) {
        let refreshToken = await user.getIdToken(true);
        return refreshToken;
    } else {
        return null;
    }
}

export default refreshToken;
