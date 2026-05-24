'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function BillingSuccessPage() {
    const router = useRouter();

    useEffect(() => {
        setTimeout(() => router.push('/dashboard/billing'), 3000);
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="bg-white p-8 rounded-xl shadow-sm border text-center max-w-md">
                <div className="text-5xl mb-4">🎉</div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    Payment Successful!
                </h1>
                <p className="text-gray-500 mb-4">
                    Your subscription has been activated. Your plan will update shortly.
                </p>
                <p className="text-sm text-gray-400">Redirecting to billing page...</p>
            </div>
        </div>
    );
}