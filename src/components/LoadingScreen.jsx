import { Loader2 } from 'lucide-react';

export default function LoadingScreen({ message = "Loading..." }) {
    return (
        <div className="flex items-center justify-center h-screen bg-green-50">
            <div className="text-center">
                <Loader2 className="w-12 h-12 mx-auto text-green-600 animate-spin" />
                <p className="mt-4 text-lg font-medium text-green-700">{message}</p>
            </div>
        </div>
    );
}