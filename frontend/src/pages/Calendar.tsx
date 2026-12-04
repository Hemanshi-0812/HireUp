import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, startOfWeek, endOfWeek } from 'date-fns';
import { cn } from '@/lib/utils';

// Events empty for now to show empty state
const mockEvents: any[] = [];

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const dateFormat = "d";
  const days = eachDayOfInterval({ start: startDate, end: endDate });

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const getDayEvents = (day: Date) => {
    return mockEvents.filter(e => 
      e.date.getDate() === day.getDate() && 
      e.date.getMonth() === day.getMonth() && 
      e.date.getFullYear() === day.getFullYear()
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Placement Calendar</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Track company visits, deadlines, and your interviews.</p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl">
          <Download className="w-4 h-4 mr-2" />
          Export .ics
        </Button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        {/* Calendar Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            {format(currentDate, "MMMM yyyy")}
          </h2>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={prevMonth} className="rounded-lg h-9 w-9">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => setCurrentDate(new Date())} className="rounded-lg h-9">
              Today
            </Button>
            <Button variant="outline" size="icon" onClick={nextMonth} className="rounded-lg h-9 w-9">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 text-sm">
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-blue-500" /> Drive Dates</div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-orange-500" /> Deadlines</div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-green-500" /> Results</div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-purple-500" /> My Interviews</div>
        </div>

        {mockEvents.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4 border border-slate-200 dark:border-slate-700">
              <CalendarIcon className="w-8 h-8 text-slate-400 dark:text-slate-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">No data yet</h3>
            <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-md">
              There are no upcoming placement drives, deadlines, or interviews scheduled at the moment. Check back later!
            </p>
          </div>
        ) : (
          <>
            {/* Calendar Grid */}
            <div className="grid grid-cols-7 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="py-3 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
                  {day}
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-7 auto-rows-fr bg-slate-200 dark:bg-slate-800 gap-px">
              {days.map((day) => {
                const dayEvents = getDayEvents(day);
                return (
                  <div 
                    key={day.toString()} 
                    className={cn(
                      "min-h-[120px] bg-white dark:bg-slate-900 p-2 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50 group",
                      !isSameMonth(day, monthStart) && "text-slate-400 dark:text-slate-600 bg-slate-50 dark:bg-slate-900/50"
                    )}
                  >
                    <div className="flex justify-between items-start">
                      <span className={cn(
                        "w-7 h-7 flex items-center justify-center rounded-full text-sm font-medium",
                        isToday(day) ? "bg-indigo-600 text-white" : "text-slate-700 dark:text-slate-300"
                      )}>
                        {format(day, dateFormat)}
                      </span>
                    </div>
                    
                    <div className="mt-2 flex flex-col gap-1">
                      {dayEvents.map((event: any) => (
                        <div 
                          key={event.id}
                          className={cn(
                            "text-xs px-2 py-1 rounded truncate cursor-pointer transition-transform hover:scale-[1.02]",
                            event.type === 'drive' && "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
                            event.type === 'deadline' && "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
                            event.type === 'result' && "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
                            event.type === 'interview' && "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300"
                          )}
                          title={`${event.title} at ${event.time}`}
                        >
                          {event.title}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
