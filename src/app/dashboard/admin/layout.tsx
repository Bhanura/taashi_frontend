import ProtectedRoute from "../../../../components/ProtectedRoute";

export default function AdminLayout({children}: {children: React.ReactNode}) {
    return (
        <ProtectedRoute allowedRole="admin">
            
            {/* The picture: Next.js automatically injects your page.tsx right here!
              Later on, we will also add our Admin Sidebar Navigation in this file.
            */}

            <div className="admin-wrapper">
                {children}
            </div>

        </ProtectedRoute>
    );
}