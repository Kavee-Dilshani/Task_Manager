import { useEffect } from 'react';
import { useNotification } from '@/hooks/use-notification';

export default function AlertError({
    errors,
    title,
}: {
    errors: string[];
    title?: string;
}) {
    const { showError } = useNotification();

    useEffect(() => {
        if (errors && errors.length > 0) {
            const errorMessage = Array.from(new Set(errors)).join('\n');
            showError(`${title || 'Please check the following:'}\n${errorMessage}`);
        }
    }, [errors, title, showError]);

    // Return null since we're using toast notifications
    return null;
}
