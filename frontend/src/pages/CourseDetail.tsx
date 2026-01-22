import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../lib/axios';
import type { CourseDetail, Lesson } from '../types';

const CourseDetail = () => {
  const { id } = useParams<{ id: string }>(); // This is the documentId from the URL
  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [isPurchased, setIsPurchased] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        // --- UPDATED QUERY ---
        // We use qs syntax logic here manually for Strapi v5
        // 1. Fetch Course
        // 2. Populate Sections
        // 3. Populate Lessons inside Sections, BUT ONLY select 'title', 'type', 'duration'
        // This ensures video_url is NEVER loaded in this request
        const query = new URLSearchParams({
          'populate[sections][populate][lessons][fields][0]': 'title',
          'populate[sections][populate][lessons][fields][1]': 'type',
          'populate[sections][populate][lessons][fields][2]': 'duration_seconds',
          'populate[sections][populate][lessons][fields][3]': 'documentId', // Needed for clicking
          'populate[cover_image][fields][0]': 'url',
        }).toString();

        const courseRes = await api.get(`/courses/${id}?${query}`);
        setCourse(courseRes.data.data);

        // 2. Check Access (Try to fetch protected lessons)
        // We ask: "Give me lessons for this course"
        // If our backend security works, this returns [] if unpaid, and [lessons] if paid.
        const accessRes = await api.get(`/lessons`, {
          params: {
            filters: {
              section: {
                course: {
                  documentId: id 
                }
              }
            }
          }
        });

        if (accessRes.data.data && accessRes.data.data.length > 0) {
          setIsPurchased(true);
          // Set the first lesson as active by default
          setActiveLesson(accessRes.data.data[0]); 
        }

      } catch (err) {
        console.error("Error loading course:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) loadData();
  }, [id]);

  const handleBuy = async () => {
    try {
      // Call our backend order endpoint
      const { data } = await api.post('/orders', { courseId: course?.id }); // Note: Pass internal ID if backend expects it, or documentId depending on your controller
      
      if (data.stripeSessionUrl) {
        window.location.href = data.stripeSessionUrl;
      }
    } catch (err) {
      alert("Error starting checkout");
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!course) return <div>Course not found</div>;

  return (
    <div style={{ display: 'flex', height: '100vh', flexDirection: 'row' }}>
      
      {/* LEFT SIDE: Video Player / Main Content */}
      <div style={{ flex: 3, padding: '40px', backgroundColor: '#f9f9f9' }}>
        
        {isPurchased && activeLesson ? (
          // PAID VIEW: Show Player
          <div>
            <div style={{ aspectRatio: '16/9', backgroundColor: 'black', marginBottom: '20px' }}>
              {activeLesson.type === 'video' ? (
                // This is a simple iframe example. 
                // In production, use a library like 'react-player' to handle YouTube URLs gracefully.
                <iframe 
                  width="100%" 
                  height="100%" 
                  src={activeLesson.video_url?.replace("watch?v=", "embed/")} 
                  title="Video player"
                  frameBorder="0"
                  allowFullScreen
                />
              ) : (
                <div style={{ color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                  [Non-Video Content: {activeLesson.type}]
                </div>
              )}
            </div>
            <h1>{activeLesson.title}</h1>
            <p>{course.description}</p>
          </div>
        ) : (
          // UNPAID VIEW: Show Buy Prompt
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <h1>{course.title}</h1>
            <p>Unlock this course to watch the lessons.</p>
            <div style={{ margin: '30px 0', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: 'white' }}>
               <h2>Price: ${course.price}</h2>
               <button 
                onClick={handleBuy}
                style={{ 
                  padding: '15px 40px', 
                  fontSize: '20px', 
                  backgroundColor: '#28a745', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
               >
                 Buy Now via Stripe
               </button>
            </div>
          </div>
        )}
      </div>

      {/* RIGHT SIDE: Syllabus / Navigation */}
      <div style={{ flex: 1, borderLeft: '1px solid #ddd', overflowY: 'auto', backgroundColor: 'white' }}>
        <div style={{ padding: '20px', borderBottom: '1px solid #eee' }}>
          <h3>Course Content</h3>
        </div>
        
        {course.sections?.map((section) => (
          <div key={section.id}>
            <div style={{ padding: '15px 20px', backgroundColor: '#eee', fontWeight: 'bold' }}>
              {section.title}
            </div>
            <div>
              {section.lessons?.map((lesson) => (
                <div 
                  key={lesson.id}
                  onClick={() => isPurchased && setActiveLesson(lesson)}
                  style={{ 
                    padding: '15px 20px', 
                    borderBottom: '1px solid #f0f0f0',
                    cursor: isPurchased ? 'pointer' : 'default',
                    backgroundColor: activeLesson?.id === lesson.id ? '#e3f2fd' : 'white',
                    color: isPurchased ? 'black' : '#999' // Grey out if locked
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <span style={{ marginRight: '10px' }}>
                      {lesson.type === 'video' ? '🎥' : '📄'}
                    </span>
                    {lesson.title}
                    {!isPurchased && <span style={{ marginLeft: 'auto', fontSize: '12px' }}>🔒</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseDetail;