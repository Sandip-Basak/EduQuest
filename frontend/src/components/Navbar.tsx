import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/Button";
import { BookOpen, User, LogIn } from "lucide-react";

export function Navbar() {
    const location = useLocation();
    const isAuth = localStorage.getItem("user"); // Simple check based on existing logic assumption

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 max-w-screen-2xl items-center justify-between px-4 sm:px-8">
                <Link to="/" className="flex items-center space-x-2">
                    <BookOpen className="h-6 w-6 text-primary" />
                    <span className="text-lg font-bold tracking-tight">EduQuest</span>
                </Link>

                <div className="flex flex-1 items-center justify-end space-x-4">
                    <nav className="flex items-center space-x-6 text-sm font-medium">
                        <Link
                            to="/"
                            className={`transition-colors hover:text-foreground/80 ${location.pathname === "/" ? "text-foreground" : "text-foreground/60"
                                }`}
                        >
                            Home
                        </Link>
                        <Link
                            to="/dashboard"
                            className={`transition-colors hover:text-foreground/80 ${location.pathname === "/dashboard" ? "text-foreground" : "text-foreground/60"
                                }`}
                        >
                            Courses
                        </Link>
                    </nav>

                    <div className="flex items-center space-x-2">
                        {isAuth ? (
                            <div className="flex items-center gap-2">
                                <Link to="/dashboard">
                                    <Button variant="ghost" size="icon">
                                        <User className="h-5 w-5" />
                                    </Button>
                                </Link>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                        localStorage.removeItem("jwt");
                                        localStorage.removeItem("user");
                                        window.location.href = "/";
                                    }}
                                >
                                    Logout
                                </Button>
                            </div>
                        ) : (
                            <Link to="/login">
                                <Button variant="default" size="sm" className="hidden sm:flex">
                                    Get Started
                                    <LogIn className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
