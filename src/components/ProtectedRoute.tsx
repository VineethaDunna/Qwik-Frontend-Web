// src/components/ProtectedRoute.tsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Loader2 } from "lucide-react";
import Header from "./layout/Header";
import BottomNav from "./layout/BottomNav";

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({
	children,
}) => {
	const { user, loading } = useAuth();

	if (loading) {
		return (
			<div className='min-h-screen bg-background pb-20'>
				<Header showAuth={false} />
				<main className='container py-4 md:py-6'>
					<div className='flex items-center justify-center min-h-[60vh]'>
						<div className='text-center space-y-3'>
							<Loader2 className='h-8 w-8 animate-spin text-primary mx-auto' />
							<p className='text-sm text-muted-foreground'>
								checking authentication...
							</p>
						</div>
					</div>
				</main>
			</div>
		);
	}

	if (!user) {
		return <Navigate to='/login' replace />;
	}

	return <>{children}</>;
};

export default ProtectedRoute;
