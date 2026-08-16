import React, { useMemo } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { Video, ArrowLeft, Mic, Monitor, Clock3, ShieldCheck, CheckCircle2, UserRound, BriefcaseBusiness, NotebookPen, TimerReset, MapPin } from 'lucide-react';

const LiveInterview = () => {
    const { id } = useParams();
    const location = useLocation();
    const interview = location.state?.interview;
    const isOnlineInterview = !(interview?.mode === 'In-Person' || interview?.mode === 'Offline');

    const roomName = useMemo(() => {
        const safeId = (id || 'hireup-interview').replace(/[^a-zA-Z0-9-_]/g, '-');
        return `HireUp-${safeId}`;
    }, [id]);

    const meetingUrl = `https://meet.jit.si/${roomName}?config.startWithAudioMuted=false&config.startWithVideoMuted=false&config.disableDeepLinking=true`;

    return (
        <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-600 dark:text-primary-400">
                            {isOnlineInterview ? 'Live Interview Workspace' : 'In-Person Interview'}
                        </p>
                        <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
                            {isOnlineInterview ? 'Candidate Interview Room' : 'In-Person Interview Scheduled'}
                        </h1>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <Link
                            to="/recruiter/interviews"
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-primary-500 hover:text-primary-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-primary-400 dark:hover:text-primary-400"
                        >
                            <ArrowLeft size={16} />
                            Back to Interviews
                        </Link>
                        {isOnlineInterview && (
                            <a
                                href={meetingUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-primary-700"
                            >
                                <Video size={16} />
                                Open Full Meeting
                            </a>
                        )}
                    </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium">
                    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1.5 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                        <CheckCircle2 size={14} /> {isOnlineInterview ? 'Ready to join' : 'Scheduled in person'}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                        <Clock3 size={14} /> 45 min scheduled
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                        {isOnlineInterview ? <ShieldCheck size={14} /> : <MapPin size={14} />} {isOnlineInterview ? 'Secure call' : 'On-site interview'}
                    </span>
                </div>
            </div>

            {isOnlineInterview ? (
                <div className="grid gap-6 xl:grid-cols-[1.5fr_0.7fr]">
                    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
                        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-900/60">
                            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                                <Video size={16} className="text-primary-600 dark:text-primary-400" />
                                {roomName}
                            </div>
                            <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                                <span className="inline-flex items-center gap-1"><Mic size={13} /> Audio</span>
                                <span className="inline-flex items-center gap-1"><Monitor size={13} /> Video</span>
                            </div>
                        </div>

                        <iframe
                            title="Live interview room"
                            src={meetingUrl}
                            allow="camera;microphone;fullscreen;display-capture;clipboard-write"
                            className="h-[72vh] w-full bg-slate-100 dark:bg-slate-950"
                        />
                    </div>

                <aside className="space-y-5">
                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-100 text-primary-700 dark:bg-primary-500/10 dark:text-primary-300">
                                <UserRound size={18} />
                            </div>
                            <div>
                                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Candidate</p>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Ava Thompson</h3>
                            </div>
                        </div>
                        <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                            <div className="flex items-center gap-2"><BriefcaseBusiness size={14} className="text-primary-600 dark:text-primary-400" /> Senior Frontend Engineer</div>
                            <div className="flex items-center gap-2"><TimerReset size={14} className="text-primary-600 dark:text-primary-400" /> Round: Technical Screen</div>
                        </div>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Interview Checklist</h2>
                        <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                            <li>• Test microphone and camera before joining.</li>
                            <li>• Use a quiet, well-lit environment.</li>
                            <li>• Keep notes on role expectations and key skills.</li>
                            <li>• Share your screen only when needed.</li>
                        </ul>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-primary-50 p-5 dark:border-primary-500/30 dark:bg-primary-500/10">
                        <div className="flex items-center gap-2 text-primary-700 dark:text-primary-300">
                            <NotebookPen size={16} />
                            <p className="text-xs font-semibold uppercase tracking-[0.2em]">Interview Notes</p>
                        </div>
                        <textarea
                            rows={5}
                            className="mt-3 w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-primary-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                            placeholder="Add evaluation notes..."
                            defaultValue="Strong communication, good system design thinking, and clear frontend experience."
                        />
                    </div>

                        <div className="rounded-3xl border border-slate-200 bg-primary-50 p-5 dark:border-primary-500/30 dark:bg-primary-500/10">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700 dark:text-primary-300">
                                Meeting Link
                            </p>
                            <p className="mt-3 break-all text-sm text-slate-700 dark:text-slate-200">{meetingUrl}</p>
                        </div>
                    </aside>
                </div>
            ) : (
                <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                        <div className="flex items-center gap-3 text-primary-600 dark:text-primary-400">
                            <MapPin size={20} />
                            <p className="text-xs font-semibold uppercase tracking-[0.2em]">In-person interview</p>
                        </div>
                        <p className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">
                            No Jitsi meeting will be created for this interview.
                        </p>
                        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                            {interview?.location || 'Use the recorded meeting location from the interview schedule and meet the candidate on-site.'}
                        </p>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-primary-50 p-5 dark:border-primary-500/30 dark:bg-primary-500/10">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700 dark:text-primary-300">
                            Location
                        </p>
                        <p className="mt-3 text-sm text-slate-700 dark:text-slate-200">
                            {interview?.location || 'Office address not provided'}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LiveInterview;
