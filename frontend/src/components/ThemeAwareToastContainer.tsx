'use client';

import { useTheme } from 'next-themes';
import { ToastContainer } from 'react-toastify';

export default function ThemeAwareToastContainer() {
    const { resolvedTheme } = useTheme();

    return (
        <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme={resolvedTheme === 'dark' ? 'dark' : 'light'}
        />
    );
}
