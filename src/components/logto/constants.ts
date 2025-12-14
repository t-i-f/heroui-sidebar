export const ID_TOKEN = 'aab855fa-b592-492c-a85e-b78c455901d9';
export const ACCESS_TOKEN = 'ca754ae6-34bf-42d5-a1a3-780fc259c84c';
export const REDIRECT_TOKEN = 'ea7be0eb-e6a9-4786-b96d-6d7599d40650';

export const loginWrapper = async (f: Function) => {
    const redirectUri = import.meta.env.VITE_LOGTO_REDIRECT;
    console.log("Redirecting to login...", redirectUri);
    await f(redirectUri);
}