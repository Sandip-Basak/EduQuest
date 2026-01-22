import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Users, Award, CheckCircle2 } from 'lucide-react';
import api from '../lib/axios';
import type { Course } from '../types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

const Home = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCourses = async () => {
            try {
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

    const scrollToCourses = () => {
        document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative py-20 lg:py-32 overflow-hidden bg-slate-900 text-white">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
                <div className="container relative z-10 px-4 md:px-8 max-w-screen-2xl mx-auto flex flex-col items-center text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm bg-primary/20 text-primary-foreground border-primary/50 backdrop-blur-sm">
                            New: Advanced React Patterns Course
                        </Badge>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                            Master Your Future <br className="hidden md:block" /> with <span className="text-primary">EduQuest</span>
                        </h1>
                        <p className="max-w-2xl text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
                            Unlock your potential with expert-led courses in coding, design, and technology.
                            Learn at your own pace and build a portfolio that stands out.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                            <Button size="lg" className="text-lg px-8 py-6" onClick={scrollToCourses}>
                                Explore Courses
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                            <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white">
                                View Our Mission
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 bg-slate-50 border-b">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { label: 'Active Students', value: '10k+', icon: Users },
                            { label: 'Total Courses', value: '50+', icon: BookOpen },
                            { label: 'Expert Instructors', value: '25+', icon: CheckCircle2 },
                            { label: 'Satisfaction Rate', value: '4.9/5', icon: Award },
                        ].map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex flex-col items-center p-4"
                            >
                                <div className="mb-4 p-3 rounded-full bg-primary/10 text-primary">
                                    <stat.icon className="h-6 w-6" />
                                </div>
                                <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
                                <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Us Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-8 max-w-screen-2xl">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900">
                                Transforming Online Education into Real-World Skills.
                            </h2>
                            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                                At EduQuest, we believe education should be accessible, engaging, and directly applicable to your career goals.
                                Our platform connects you with industry experts who have "been there, done that."
                            </p>
                            <ul className="space-y-4 mb-8">
                                {[
                                    "Hand-picked curriculum for modern tech roles.",
                                    "Project-based learning with instant feedback.",
                                    "Community support and mentorship."
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-slate-700">
                                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Button variant="secondary" size="lg">Read Our Story</Button>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl bg-slate-100">
                                <img
                                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop"
                                    alt="Team working"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border max-w-xs hidden md:block">
                                <div className="flex items-center gap-4 mb-3">
                                    <div className="h-10 w-10 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600 font-bold">★</div>
                                    <div>
                                        <div className="font-bold text-slate-900">Top Rated</div>
                                        <div className="text-xs text-muted-foreground">Trusted by thousands</div>
                                    </div>
                                </div>
                                <p className="text-sm text-slate-600">"The best investment I've made in my career transition."</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Course Grid Section */}
            <section id="courses" className="py-24 bg-slate-50/50">
                <div className="container mx-auto px-4 md:px-8 max-w-screen-2xl">
                    <div className="text-center mb-16">
                        <Badge variant="outline" className="mb-4">Class of 2026</Badge>
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Latest Courses</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                            Explore our most popular programs and start learning today.
                        </p>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-20">
                            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                        </div>
                    ) : (
                        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {courses.map((course, index) => {
                                const imageUrl = course.cover_image?.url;
                                const fullImageUrl = imageUrl
                                    ? `http://localhost:1337${imageUrl}`
                                    : 'https://via.placeholder.com/300';

                                return (
                                    <motion.div
                                        key={course.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: index * 0.1 }}
                                    >
                                        <Card className="h-full overflow-hidden flex flex-col bg-white border-none shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                            <div className="aspect-video w-full overflow-hidden relative group cursor-pointer" onClick={() => navigate(`/course/${course.documentId}`)}>
                                                <img
                                                    src={fullImageUrl}
                                                    alt={course.title}
                                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                />
                                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                    <Button variant="secondary" className="translate-y-4 group-hover:translate-y-0 transition-transform">
                                                        View Details
                                                    </Button>
                                                </div>
                                            </div>
                                            <CardHeader className="flex-none p-5 pb-2">
                                                <div className="flex justify-between items-start gap-2 mb-2">
                                                    <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200">Featured</Badge>
                                                    <span className="font-bold text-lg text-primary">${course.price}</span>
                                                </div>
                                                <CardTitle className="line-clamp-2 text-xl hover:text-primary transition-colors cursor-pointer" onClick={() => navigate(`/course/${course.documentId}`)}>
                                                    {course.title}
                                                </CardTitle>
                                            </CardHeader>
                                            <CardContent className="flex-1 p-5 pt-0">
                                                <p className="line-clamp-3 text-sm text-muted-foreground leading-relaxed">
                                                    {course.description}
                                                </p>
                                            </CardContent>
                                            <CardFooter className="p-5 pt-0 mt-auto border-t bg-slate-50/50 p-4">
                                                <div className="flex items-center justify-between w-full text-sm text-muted-foreground">
                                                    <div className="flex items-center gap-1">
                                                        <BookOpen className="h-4 w-4" />
                                                        <span>12 Lessons</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <Users className="h-4 w-4" />
                                                        <span>1.2k Students</span>
                                                    </div>
                                                </div>
                                            </CardFooter>
                                        </Card>
                                    </motion.div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Home;
