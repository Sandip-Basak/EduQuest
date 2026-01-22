import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { PlayCircle, FileText, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../lib/axios';
import type { CourseDetailData, Lesson } from '../types';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { cn } from '../lib/utils';

const CourseDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [course, setCourse] = useState<CourseDetailData | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [isPurchased, setIsPurchased] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        const query = new URLSearchParams({
          'populate[sections][populate][lessons][fields][0]': 'title',
          'populate[sections][populate][lessons][fields][1]': 'type',
          'populate[sections][populate][lessons][fields][2]': 'duration_seconds',
          'populate[sections][populate][lessons][fields][3]': 'documentId',
          'populate[cover_image][fields][0]': 'url',
        }).toString();

        const courseRes = await api.get(`/courses/${id}?${query}`);
        setCourse(courseRes.data.data);

        const accessRes = await api.get(`/lessons`, {
          params: {
            'filters[section][course][documentId][$eq]': id
          }
        });

        if (accessRes.data.data && accessRes.data.data.length > 0) {
          setIsPurchased(true);
          // Auto-select first lesson if available.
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
      const { data } = await api.post('/orders', { courseId: course?.id });

      if (data.stripeSessionUrl) {
        window.location.href = data.stripeSessionUrl;
      }
    } catch (err) {
      alert("Error starting checkout");
    }
  };

  if (loading) {
    return (
      <div className="flex h-[50vh] w-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!course) return <div className="p-8 text-center text-red-500">Course not found</div>;

  return (
    <div className="container mx-auto min-h-[calc(100vh-4rem)] max-w-screen-2xl p-4 md:p-8">
      <div className="grid gap-8 lg:grid-cols-12 h-full">

        {/* LEFT SIDE: Video Player & Context */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="relative overflow-hidden rounded-xl bg-black shadow-2xl aspect-video lg:aspect-[16/9]"
          >
            {isPurchased && activeLesson ? (
              activeLesson.type === 'video' ? (
                <iframe
                  className="h-full w-full"
                  src={activeLesson.video_url?.replace("watch?v=", "embed/")}
                  title="Video player"
                  frameBorder="0"
                  allowFullScreen
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center bg-slate-900 text-white p-8 text-center">
                  <FileText className="h-16 w-16 mb-4 text-primary" />
                  <h2 className="text-2xl font-bold">{activeLesson.title}</h2>
                  <p className="text-slate-400 mt-2">This is a non-video lesson content.</p>
                </div>
              )
            ) : (
              <div className="relative flex h-full flex-col items-center justify-center bg-slate-900 text-white">
                <img
                  src={course.cover_image?.url ? `http://localhost:1337${course.cover_image.url}` : undefined}
                  alt={course.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-30 blur-sm"
                />
                <div className="z-10 flex flex-col items-center p-6 text-center">
                  <Lock className="h-16 w-16 mb-4 text-white/80" />
                  <h2 className="text-3xl font-bold">Locked Content</h2>
                  <p className="mt-2 text-lg text-white/80">Purchase this course to unlock all lessons.</p>
                </div>
              </div>
            )}
          </motion.div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-3xl font-bold">{isPurchased && activeLesson ? activeLesson.title : course.title}</h1>
              <Badge variant="outline" className="text-base px-3 py-1">
                {isPurchased ? 'Owned' : `$${course.price}`}
              </Badge>
            </div>
            <p className="text-muted-foreground leading-relaxed text-lg">
              {course.description}
            </p>

            {!isPurchased && (
              <div className="mt-6">
                <Button size="lg" className="w-full md:w-auto text-lg px-8" onClick={handleBuy}>
                  Unlock Full Course for ${course.price}
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT SIDE: Syllabus */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <Card className="h-full border-none shadow-none bg-transparent lg:bg-card lg:border lg:shadow-sm">
            <CardHeader className="px-0 pt-0 lg:p-6 lg:pb-4">
              <CardTitle>Course Syllabus</CardTitle>
              <CardDescription>{course.sections.length} Sections</CardDescription>
            </CardHeader>
            <CardContent className="px-0 lg:p-6 lg:pt-0 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar">
              {course.sections?.map((section, idx) => (
                <div key={section.id} className="mb-6">
                  <h3 className="mb-3 font-semibold text-foreground/90 flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs text-primary">
                      {idx + 1}
                    </span>
                    {section.title}
                  </h3>
                  <div className="space-y-2">
                    {section.lessons?.map((lesson) => {
                      const isActive = activeLesson?.id === lesson.id;
                      // Note: We don't have per-lesson 'locked' status in standard response unless we try to access it,
                      // but we know if 'isPurchased' is false, everything is locked.
                      const isLocked = !isPurchased;

                      return (
                        <button
                          key={lesson.id}
                          disabled={isLocked}
                          onClick={() => isPurchased && setActiveLesson(lesson)}
                          className={cn(
                            "flex w-full items-center justify-between rounded-lg border p-3 text-left text-sm transition-all hover:bg-accent",
                            isActive && "border-primary bg-primary/5 ring-1 ring-primary",
                            isLocked && "opacity-60 cursor-not-allowed hover:bg-transparent"
                          )}
                        >
                          <div className="flex items-center gap-3">
                            {lesson.type === 'video' ? (
                              <PlayCircle className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <FileText className="h-4 w-4 text-muted-foreground" />
                            )}
                            <span className={cn("font-medium", isActive && "text-primary")}>
                              {lesson.title}
                            </span>
                          </div>
                          <div className="text-muted-foreground">
                            {isLocked ? (
                              <Lock className="h-3 w-3" />
                            ) : (
                              <span className="text-xs">
                                {lesson.duration_seconds && `${Math.floor(lesson.duration_seconds / 60)}m`}
                              </span>
                            )}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;