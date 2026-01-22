import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../lib/axios';
import type { Course } from '../types';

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
                console.log(data.data)
            } catch (error) {
                console.error('Error fetching courses:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCourses();
    }, []);

    if (loading) return <div>Loading courses...</div>;

    return (
        <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h1>Available Courses</h1>
                <button onClick={() => {
                    localStorage.removeItem('jwt');
                    window.location.href = '/login';
                }}>Logout</button>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '30px'
            }}>
                {courses.map((course) => {
                    // Try to access the URL. 
                    // Note: Even in v5, images *might* still be slightly nested or flattened depending on settings.
                    // We use optional chaining (?.url) to be safe.

                    // OPTION A: If your console.log showed flat data
                    const imageUrl = course.cover_image?.url;

                    // OPTION B: If Strapi v5 returns image as an array or object
                    // const imageUrl = course.cover_image?.[0]?.url || course.cover_image?.url;

                    const fullImageUrl = imageUrl
                        ? `http://localhost:1337${imageUrl}`
                        : 'https://via.placeholder.com/300';

                    return (
                        <div
                            key={course.id}
                            // ... rest of your styling ...
                            onClick={() => navigate(`/course/${course.documentId}`)} // Use documentId for v5 routing usually
                        >
                            <img
                                src={fullImageUrl}
                                alt={course.title} // Removed .attributes
                                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                            />
                            <div style={{ padding: '20px' }}>
                                <h3 style={{ margin: '0 0 10px 0' }}>{course.title}</h3>
                                <p style={{ color: '#666', fontSize: '14px' }}>
                                    ${course.price}
                                </p>
                                {/* ... Button ... */}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Dashboard;