import { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import { format, isSameDay, isAfter, startOfToday } from 'date-fns';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, ExternalLink, Clock, List, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import 'react-day-picker/dist/style.css';

interface Job {
    id: string;
    title: string;
    deadline?: string;
    description: string;
    status: string;
}

interface CalendarViewProps {
    jobs: Job[];
}

const CalendarView = ({ jobs }: CalendarViewProps) => {
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
    const [activeTab, setActiveTab] = useState("selected");

    // Filter jobs that have a deadline
    const deadlineJobs = jobs.filter(job => job.deadline);

    // Get dates with deadlines for highlighting
    const deadlineDates = deadlineJobs.map(job => new Date(job.deadline!));

    // 1. List for Selected Date
    const selectedDateJobs = selectedDate
        ? deadlineJobs.filter(job => isSameDay(new Date(job.deadline!), selectedDate))
        : [];

    // 2. List for All Upcoming Deadlines (Sorted)
    const allUpcomingJobs = deadlineJobs
        .filter(job => isAfter(new Date(job.deadline!), startOfToday()) || isSameDay(new Date(job.deadline!), startOfToday()))
        .sort((a, b) => new Date(a.deadline!).getTime() - new Date(b.deadline!).getTime());

    const handleAddToGoogleCalendar = (job: Job) => {
        if (!job.deadline) return;

        const deadlineDate = new Date(job.deadline);
        // Set start time to 9 AM, end time to 6 PM on the deadline day
        const startDate = new Date(deadlineDate);
        startDate.setHours(9, 0, 0);
        const endDate = new Date(deadlineDate);
        endDate.setHours(18, 0, 0);

        const text = encodeURIComponent(`Deadline: ${job.title}`);
        const details = encodeURIComponent(`Complete task: ${job.description}`);
        const location = encodeURIComponent('Work from Home');

        // Format dates as YYYYMMDDTHHmmSSZ
        const formatDate = (date: Date) => date.toISOString().replace(/-|:|\.\d\d\d/g, "");

        const dates = `${formatDate(startDate)}/${formatDate(endDate)}`;

        const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&details=${details}&location=${location}&dates=${dates}`;

        window.open(url, '_blank');
    };

    const JobCard = ({ job }: { job: Job }) => (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/80 p-4 rounded-xl border border-rose/10 shadow-sm mb-3"
        >
            <div className="flex justify-between items-start mb-2">
                <div>
                    <h4 className="font-semibold text-foreground">{job.title}</h4>
                    <div className="flex items-center gap-1 text-xs text-rose mt-1">
                        <Clock className="w-3 h-3" />
                        {format(new Date(job.deadline!), "MMMM d, yyyy")}
                    </div>
                </div>
            </div>
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {job.description}
            </p>

            <Button
                variant="outline"
                size="sm"
                className="w-full gap-2 text-rose hover:text-rose-dark hover:bg-rose/5"
                onClick={() => handleAddToGoogleCalendar(job)}
            >
                <ExternalLink className="w-4 h-4" />
                Add to Google Calendar
            </Button>
        </motion.div>
    );

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Calendar Section (Left) */}
            <Card className="border-none shadow-none bg-white/50 backdrop-blur-sm h-fit">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <CalendarIcon className="w-5 h-5 text-rose" />
                        Work Calendar
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center p-0">
                    <style>{`
            .rdp {
              --rdp-cell-size: 40px;
              --rdp-accent-color: #E11D48;
              --rdp-background-color: #FFE4E6;
              margin: 0;
            }
            .rdp-day_selected:not([disabled]) { 
              background-color: var(--rdp-accent-color); 
            }
            .rdp-day_selected:hover:not([disabled]) { 
              background-color: var(--rdp-accent-color); 
            }
          `}</style>
                    <DayPicker
                        mode="single"
                        selected={selectedDate}
                        onSelect={(date) => {
                            setSelectedDate(date);
                            setActiveTab("selected"); // Switch to specific date view on click
                        }}
                        modifiers={{
                            deadline: deadlineDates
                        }}
                        modifiersStyles={{
                            deadline: {
                                fontWeight: 'bold',
                                color: '#E11D48',
                                textDecoration: 'underline'
                            }
                        }}
                        className="p-4 bg-white rounded-xl shadow-sm border"
                    />
                </CardContent>
            </Card>

            {/* Deadlines List Section (Right) */}
            <div className="bg-white/40 backdrop-blur-md rounded-3xl p-6 h-[500px] flex flex-col">
                <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="w-full flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-lg text-foreground flex items-center gap-2">
                            <List className="w-5 h-5 text-rose" />
                            Deadlines
                        </h3>
                        <TabsList>
                            <TabsTrigger value="all">All Upcoming</TabsTrigger>
                            <TabsTrigger value="selected">Selected Date</TabsTrigger>
                        </TabsList>
                    </div>

                    {/* All Upcoming Tab */}
                    <TabsContent value="all" className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                        {allUpcomingJobs.length > 0 ? (
                            allUpcomingJobs.map(job => <JobCard key={job.id} job={job} />)
                        ) : (
                            <div className="text-center py-12">
                                <p className="text-muted-foreground">No upcoming deadlines found.</p>
                            </div>
                        )}
                    </TabsContent>

                    {/* Selected Date Tab */}
                    <TabsContent value="selected" className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                        <div className="mb-4 text-sm text-muted-foreground font-medium">
                            {selectedDate ? format(selectedDate, 'EEEE, MMMM d, yyyy') : "Select a date"}
                        </div>

                        {selectedDateJobs.length > 0 ? (
                            selectedDateJobs.map(job => <JobCard key={job.id} job={job} />)
                        ) : (
                            <div className="text-center py-12 border-2 border-dashed border-rose/10 rounded-xl">
                                <Clock className="w-8 h-8 text-muted-foreground/50 mx-auto mb-2" />
                                <p className="text-muted-foreground">No deadlines for this date.</p>
                                <Button variant="link" onClick={() => setActiveTab("all")} className="text-rose">
                                    View all upcoming
                                </Button>
                            </div>
                        )}
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
};

export default CalendarView;
