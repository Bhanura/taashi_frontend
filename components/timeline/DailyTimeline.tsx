"use client";

import { useState, useEffect, useRef } from "react";
import { timeService } from "../../services/timeService";
import { TimelineResponse, TimelineItem } from "../../types/time";

export default function DailyTimeline() {
    const [timelineData, setTimelineData] = useState<TimelineResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [currentTime, setCurrentTime] = useState(new Date());
    
    // --- THE ZOOM STATE ---
    // Default is 2. Min is 1 (zoomed out), Max is 5 (zoomed in).
    const [pixelsPerMinute, setPixelsPerMinute] = useState(2);

    const scrollContainerRef = useRef<HTMLDivElement>(null);

    // Hardcoding today's date for testing. Later, we will make this dynamic!
    const targetDate = "2026-06-23";

    // The Auto-Scroll Effect
    useEffect(() => {
        if (!isLoading && scrollContainerRef.current) {
            // Calculate where the red line is right now
            const currentPosition = getCurrentTimePosition();
            
            // Scroll to that position, but subtract 200px so the red line 
            // sits nicely in the middle of the screen instead of the exact top!
            scrollContainerRef.current.scrollTo({
                top: currentPosition - 200, 
                behavior: 'smooth'
            });
        }
    }, [isLoading]);

    // Fetch data
    useEffect(() => {
        const fetchTimeline = async () => {
            try {
                const timezoneOffsetMinutes = -new Date().getTimezoneOffset(); // Get the user's timezone offset in minutes
                const data = await timeService.getDailyTimeline(targetDate, timezoneOffsetMinutes);
                setTimelineData(data);
            } catch (error) {
                console.error("Failed to load timeline:", error);
            } finally {
                setIsLoading(false);
            }
        }
        fetchTimeline();
    }, []);

    // The Live Clock
    useEffect(() => {
        const interval = setInterval(() => setCurrentTime(new Date()), 60000);
        return () => clearInterval(interval);
    }, []);

    if (isLoading) return <div className="animate-pulse">Loading Your Schedule...</div>;
    if (!timelineData) return <div>Failed to load data.</div>;

    // --- THE MATHEMATICAL HELPERS (Now using State) ---
    const getTopPosition = (dateString: string) => {
        const date = new Date(dateString);
        const minutesSinceMidnight = (date.getHours() * 60) + date.getMinutes();
        return minutesSinceMidnight * pixelsPerMinute;
    };

    const getHeight = (startString: string, endString: string) => {
        const start = new Date(startString).getTime();
        const end = new Date(endString).getTime();
        const durationMinutes = (end - start) / 60000;
        return durationMinutes * pixelsPerMinute;
    };

    const getCurrentTimePosition = () => {
        const minutesSinceMidnight = (currentTime.getHours() * 60) + currentTime.getMinutes();
        return minutesSinceMidnight * pixelsPerMinute;
    };

    // --- ZOOM HANDLERS ---
    const handleZoomIn = () => setPixelsPerMinute(prev => Math.min(prev + 0.5, 5));
    const handleZoomOut = () => setPixelsPerMinute(prev => Math.max(prev - 0.5, 1));

    // --- RENDERING ---
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col h-[85vh]">
            {/* Header section with Zoom Controls */}
            <div className="p-6 border-b border-gray-200 bg-white z-10 flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-bold text-gray-800">Timeline for {timelineData.date}</h2>
                    <p className="text-sm text-gray-500 mt-1">
                        You have <span className="font-bold text-blue-600">{Math.round(timelineData.summary.total_free_minutes)}</span> minutes of free time today.
                    </p>
                </div>
                
                {/* The Zoom Toolbar */}
                <div className="flex items-center gap-3 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Scale</span>
                    <button 
                        onClick={handleZoomOut}
                        disabled={pixelsPerMinute <= 1}
                        className="w-8 h-8 flex items-center justify-center rounded bg-white border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-50 transition-colors"
                    >
                        -
                    </button>
                    <span className="text-sm font-medium w-8 text-center">{pixelsPerMinute}x</span>
                    <button 
                        onClick={handleZoomIn}
                        disabled={pixelsPerMinute >= 5}
                        className="w-8 h-8 flex items-center justify-center rounded bg-white border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-50 transition-colors"
                    >
                        +
                    </button>
                </div>
            </div>

            {/* The Scrollable Canvas Container */}
            <div ref={scrollContainerRef} className="flex-1 overflow-y-auto relative bg-gray-50 custom-scrollbar">
                
                {/* The Actual 24-Hour Canvas (1440 mins * pixelsPerMinute) */}
                <div className="relative w-full transition-all duration-300 mt-2 mb-2" style={{ height: `${1440 * pixelsPerMinute}px` }}>
                    
                    {/* 1. Background Grid */}
                    {Array.from({ length: 24 }).map((_, i) => (
                        <div 
                            key={i} 
                            className="absolute w-full flex border-t border-gray-200 transition-all duration-300"
                            style={{ top: `${i * 60 * pixelsPerMinute}px`, height: `${60 * pixelsPerMinute}px` }}
                        >
                            <div className="w-20 pr-4 text-right text-xs text-gray-400 -mt-2 bg-gray-50">
                                {i === 0 ? '12 AM' : i < 12 ? `${i} AM` : i === 12 ? '12 PM' : `${i - 12} PM`}
                            </div>
                            <div className="flex-1 border-l border-gray-200"></div>
                        </div>
                    ))}

                    {/* 2. The Data Blocks (Tasks & Free Slots) */}
                    <div className="absolute left-20 right-4 top-0 bottom-0">
                        {timelineData.timeline.map((item: TimelineItem, index: number) => {
                            const topPx = getTopPosition(item.start_time);
                            const heightPx = getHeight(item.start_time, item.end_time);

                            if (item.type === "free_slot") {
                                return (
                                    <div 
                                        key={`free-${index}`}
                                        className="absolute w-full group cursor-pointer transition-all duration-300 hover:bg-green-50/50 flex items-center justify-center border-2 border-dashed border-transparent hover:border-green-300 rounded-lg"
                                        style={{ top: `${topPx}px`, height: `${heightPx}px` }}
                                    >
                                        <span className="text-green-600 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                                            + Schedule Here ({Math.round(item.duration_minutes)}m)
                                        </span>
                                    </div>
                                );
                            }

                            if (item.type === "task") {
                                return (
                                    <div 
                                        key={`task-${item.id}`}
                                        className="absolute w-full bg-blue-100 border border-blue-300 border-l-4 border-l-blue-600 rounded shadow-sm p-2 overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer"
                                        style={{ top: `${topPx}px`, height: `${heightPx}px` }}
                                    >
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-semibold text-blue-900 text-sm">{item.title}</h3>
                                            <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                                                item.status === 'Completed' ? 'bg-green-200 text-green-800' : 'bg-gray-200 text-gray-800'
                                            }`}>
                                                {item.status}
                                            </span>
                                        </div>
                                        {item.description && (
                                            <p className="text-xs text-blue-700 mt-1 truncate">{item.description}</p>
                                        )}
                                    </div>
                                );
                            }
                        })}
                        
                        {/* 3. The Current Time Indicator (Red Line) */}
                        <div 
                        className="absolute left-20 right-0 flex items-center z-20 pointer-events-none transition-all duration-300"
                        style={{ top: `${getCurrentTimePosition()}px` }}
                        >
                            <div className="w-2 h-2 rounded-full bg-red-500 -ml-1"></div>
                            <div className="flex-1 border-t-2 border-red-500 shadow-sm"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}