'use client';
import { useRouter } from 'next/navigation';

export default function BillingCancelPage() {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="bg-white p-8 rounded-xl shadow-sm border text-center max-w-md">
                <div className="text-5xl mb-4">😕</div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    Payment Cancelled
                </h1>
                <p className="text-gray-500 mb-6">
                    No charges were made. You can upgrade anytime.
                </p>
                <button
                    onClick={() => router.push('/dashboard/billing')}
                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
                >
                    Back to Billing
                </button>
            </div>
        </div>
    );
}