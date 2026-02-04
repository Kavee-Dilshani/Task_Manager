import toast from 'react-hot-toast';

export const useNotification = () => {
    const showError = (message: string) => {
        toast.error(message, {
            duration: 4000,
            style: {
                background: '#fef2f2',
                color: '#dc2626',
                border: '1px solid #fecaca',
            },
            iconTheme: {
                primary: '#dc2626',
                secondary: '#fef2f2',
            },
        });
    };

    const showSuccess = (message: string) => {
        toast.success(message, {
            duration: 3000,
            style: {
                background: '#f0fdf4',
                color: '#16a34a',
                border: '1px solid #bbf7d0',
            },
            iconTheme: {
                primary: '#16a34a',
                secondary: '#f0fdf4',
            },
        });
    };

    const showInfo = (message: string) => {
        toast(message, {
            duration: 3000,
            style: {
                background: '#eff6ff',
                color: '#2563eb',
                border: '1px solid #bfdbfe',
            },
            iconTheme: {
                primary: '#2563eb',
                secondary: '#eff6ff',
            },
        });
    };

    return {
        showError,
        showSuccess,
        showInfo,
    };
};
