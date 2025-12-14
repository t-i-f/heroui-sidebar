// create zustand store for app state with logout functionality
import { ACCESS_TOKEN, ID_TOKEN, loginWrapper, REDIRECT_TOKEN } from './constants';
import Cookies from 'js-cookie';
import { create } from 'zustand';

interface AuthState {
    token: string | undefined;
    setToken: (token?: string | undefined) => void;
    idToken: string | undefined;
    setIdToken: (token?: string | undefined) => void;
    loading: boolean;
    setLoading: (loading: boolean) => void;
    suicide: boolean;
    setSuicide: (suicide: boolean) => void;
    fetchToken: (getAccessToken: Function, getIdToken: Function, unauth?: boolean) => Promise<void>;
    logout: (signOut: Function, pathname?: string) => Promise<void>;
    login: (signIn: Function, pathname?: string) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    token: Cookies.get(ACCESS_TOKEN),
    idToken: Cookies.get(ID_TOKEN),
    loading: false,
    setLoading: (loading) => set({ loading }),
    suicide: false,
    setSuicide: (suicide) => set({ suicide }),
    setToken: (token) => {
        token ? Cookies.set(ACCESS_TOKEN, token) : Cookies.remove(ACCESS_TOKEN);
        set({ token })
    },
    setIdToken: (idToken) => {
        idToken ? Cookies.set(ID_TOKEN, idToken) : Cookies.remove(ID_TOKEN);
        set({ idToken })
    },
    fetchToken: async (getAccessToken, getIdToken, unauth) => {
        if(unauth) {
            Cookies.remove();
            set({ token: undefined, idToken: undefined, suicide: true });
            return;
        }
        set({ loading: true });
        const token = await getAccessToken();
        const idToken = await getIdToken();
        Cookies.set(ACCESS_TOKEN, token);
        Cookies.set(ID_TOKEN, idToken);
        set({ token, idToken })
        set({ loading: false });
    },
    logout: async (signOut, pathname) => {
        const loading = get().loading;
        if (loading) return;
        set({ loading: true });
        Cookies.remove();
        pathname ? Cookies.set(REDIRECT_TOKEN, pathname): Cookies.remove(REDIRECT_TOKEN);
        set({ token: undefined, idToken: undefined, suicide: false });
        await signOut();
    },
    login: async (signIn, pathname) => {
        const loading = get().loading;
        if (loading) return;
        set({ loading: true });
        Cookies.remove();
        pathname ? Cookies.set(REDIRECT_TOKEN, pathname): Cookies.remove(REDIRECT_TOKEN);
        await loginWrapper(signIn);
    },
}));