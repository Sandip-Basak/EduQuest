import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../lib/axios';
import type { Course } from '../types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

const Dashboard = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                // We populate the cover_image to get the URL
                const { data } = await api.get('/courses?populate=cover_image');
                setCourses(data.data);
            } catch (error) {
                console.error('Error fetching courses:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCourses();
    }, []);

    if (loading) {
        return (
            <div className="flex h-[50vh] w-full items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
        );
    }

    return (
        <div className="container mx-auto py-10 px-4 md:px-8 max-w-screen-2xl">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Explore Courses</h1>
                    <p className="text-muted-foreground mt-2">Discover new skills and advance your career.</p>
                </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {courses.map((course, index) => {
                    // Try to access the URL. 
                    const imageUrl = course.cover_image?.url;

                    const fullImageUrl = imageUrl
                        ? `http://localhost:1337${imageUrl}`
                        : 'https://via.placeholder.com/300';

                    return (
                        <motion.div
                            key={course.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                            <Card className="h-full overflow-hidden flex flex-col bg-card transition-shadow hover:shadow-lg">
                                <div className="aspect-video w-full overflow-hidden relative group">
                                    <img
                                        src={fullImageUrl}
                                        alt={course.title}
                                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <CardHeader className="flex-none p-5">
                                    <div className="flex justify-between items-start gap-2">
                                        <CardTitle className="line-clamp-1 text-lg">{course.title}</CardTitle>
                                        <Badge variant="secondary" className="shrink-0">${course.price}</Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-1 p-5 pt-0">
                                    <p className="line-clamp-3 text-sm text-muted-foreground">{course.description}</p>
                                </CardContent>
                                <CardFooter className="p-5 pt-0 mt-auto">
                                    <Button className="w-full" onClick={() => navigate(`/course/${course.documentId}`)}>
                                        View Course
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    );
                })}
            </div>
            {courses.length === 0 && (
                <div className="mt-20 text-center text-muted-foreground">
                    No courses available at the moment.
                </div>
            )}
        </div>
    );
};

export default Dashboard;