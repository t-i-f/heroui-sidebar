import { useHandleSignInCallback } from '@logto/react';
import Cookies from 'js-cookie';
import { REDIRECT_TOKEN } from './constants';

export default function Callback() {

    const { isLoading } = useHandleSignInCallback(async () => {
        const rurl = Cookies.get(REDIRECT_TOKEN);
        if (rurl) {
            Cookies.remove(REDIRECT_TOKEN);
            return window.location.href = rurl;
        }
        return window.location.href = "/";
    });

    // When it's working in progress
    if (isLoading) {
        return <div>Redirecting...</div>;
    }

    return null;
};