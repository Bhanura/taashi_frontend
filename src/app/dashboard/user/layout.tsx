import ProtectedRoute from "../../../../components/ProtectedRoute";

export default function UserLayout({children}: {children: React.ReactNode}) {
    return (
        <ProtectedRoute allowedRole="user">
            
            {/* The picture: Next.js automatically injects your page.tsx right here!
              Later on, we will also add our User Sidebar Navigation in this file.
            */}

            <div className="user-wrapper">
                {children}
            </div>
            
        </ProtectedRoute>
    );
}