import { Link } from 'react-router-dom';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-md w-full text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">403</h1>
        <p className="text-lg text-gray-600 mb-4">
          You don't have permission to access this page.
        </p>
        <Link to="/" className="text-indigo-600 hover:text-indigo-800">
          Go back to Dashboard
        </Link>
      </div>
    </div>
  );
}
