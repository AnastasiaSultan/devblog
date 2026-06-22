export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-400 py-6 mt-auto">
            <div className="container mx-auto px-4 text-center">
                <p>&copy; {new Date().getFullYear()} Dev-Blog.</p>
            </div>
        </footer>
    );
}