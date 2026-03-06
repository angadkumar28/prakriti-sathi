export default function StatCard({ icon: Icon, title, value, color }) {
    const colors = {
        green: 'bg-green-100 text-green-700',
        blue: 'bg-blue-100 text-blue-700',
        yellow: 'bg-yellow-100 text-yellow-700',
    };
    return (
        <div className="flex items-center p-6 bg-white rounded-lg shadow-lg border border-gray-200">
            <div className={`p-4 rounded-full ${colors[color]}`}>
                <Icon className="w-8 h-8" />
            </div>
            <div className="ml-4">
                <div className="text-3xl font-bold text-gray-800">{value}</div>
                <div className="text-sm font-medium text-gray-500">{title}</div>
            </div>
        </div>
    );
}