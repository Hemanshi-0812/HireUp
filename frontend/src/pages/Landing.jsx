import { Link } from "react-router-dom";
import {
  Briefcase,
  Building2,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

const features = [
  {
    icon: Briefcase,
    title: "Smart Job Matching",
    text: "Recruiters post roles once and reach qualified candidates automatically.",
  },
  {
    icon: Building2,
    title: "Company Profiles",
    text: "Verified company pages give candidates real context before they apply.",
  },
  {
    icon: Search,
    title: "Powerful Search",
    text: "Find the right job, candidate, or company in seconds.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by Design",
    text: "Role-based access and JWT authentication keep every account protected.",
  },
];

const Landing = () => (
  <div className="min-h-screen bg-slate-50 text-slate-900">
    <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
      <span className="text-2xl font-bold text-primary-600">HireUp</span>
      <div className="flex items-center gap-3">
        <Link
          to="/login"
          className="text-sm font-medium text-slate-600 hover:text-primary-600"
        >
          Sign in
        </Link>
        <Link
          to="/register"
          className="rounded-full bg-primary-600 px-5 py-2 text-sm font-medium text-white hover:bg-primary-700"
        >
          Get Started
        </Link>
      </div>
    </header>

    <section className="max-w-6xl mx-auto px-6 py-20 text-center">
      <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 text-primary-700 text-xs font-medium px-4 py-1.5 mb-6">
        <Sparkles size={14} /> Built for modern hiring teams
      </span>
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
        Hiring, simplified from every side.
      </h1>
      <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
        HireUp connects candidates, recruiters, and companies on one platform —
        with the tools admins need to keep it all running smoothly.
      </p>
      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
        <Link
          to="/register"
          className="rounded-full bg-primary-600 px-8 py-3 text-white shadow-lg hover:bg-primary-700"
        >
          Get Started
        </Link>
        <Link
          to="/login"
          className="rounded-full border border-slate-300 px-8 py-3 text-slate-700 hover:bg-slate-100"
        >
          Sign in
        </Link>
      </div>
    </section>

    <section className="max-w-6xl mx-auto px-6 pb-24">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm"
          >
            <div className="h-11 w-11 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600 mb-4">
              <Icon size={20} />
            </div>
            <h3 className="font-semibold text-slate-900">{title}</h3>
            <p className="mt-2 text-sm text-slate-500">{text}</p>
          </div>
        ))}
      </div>
    </section>

    <footer className="text-center py-8 text-xs text-slate-400 border-t border-slate-100">
      <Users size={14} className="inline mb-0.5 mr-1" />
      © {new Date().getFullYear()} HireUp. All Rights Reserved.
    </footer>
  </div>
);

export default Landing;