"use client";
import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Header } from '../Header';
import { Footer } from '../Footer';
import { 
    ArrowRight, 
    Code, 
    Users, 
    Zap, 
    Globe, 
    MessageSquare, 
    Sparkles, 
    MapPin, 
    Compass, 
    Briefcase, 
    Trophy, 
    ExternalLink 
} from 'lucide-react';
import MentorshipModalTrigger from './MentorshipModalTrigger';
import ReviewMarquee from './ReviewMarquee';
import { getSkillContent, getLocationContent } from '../../lib/seo-content';
import { getTrainingLinksForSkill } from '../../lib/training-links';
import { REAL_REVIEWS, GOOGLE_RATING } from '../../lib/reviews';
import ProofStrip from '../public/ProofStrip';
import GoogleRatingLine from '../public/GoogleRatingLine';

const MentorshipClient = dynamic(() => import('../../mentorship/MentorshipClient'), {
    ssr: false,
    loading: () => (
        <div className="min-h-[380px] animate-pulse flex flex-col gap-4 justify-center items-center text-slate-400">
            <div className="w-10 h-10 border-2 border-brand-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-xs">Loading mentorship form...</p>
        </div>
    )
});

// TOP TECH SKILLS FOR CROSS-LINKING
const POPULAR_INTERLINK_SKILLS = [
    { id: 'react', name: 'React' },
    { id: 'nextjs', name: 'Next.js' },
    { id: 'typescript', name: 'TypeScript' },
    { id: 'javascript', name: 'JavaScript' },
    { id: 'nodejs', name: 'Node.js' },
    { id: 'python', name: 'Python' },
    { id: 'ai-frontend', name: 'AI Frontend' },
    { id: 'react-native', name: 'React Native' },
    { id: 'fullstack', name: 'Full Stack' },
    { id: 'angular', name: 'Angular' },
    { id: 'vue', name: 'Vue.js' },
    { id: 'svelte', name: 'Svelte' },
    { id: 'tailwind', name: 'Tailwind CSS' },
    { id: 'redux', name: 'Redux' },
    { id: 'playwright', name: 'Playwright' },
    { id: 'frontend-engineering', name: 'Frontend Engineering' },
    { id: 'website-design', name: 'Website Design' },
    { id: 'job-support', name: 'Job Support' },
];

// MAJOR TECH HUBS FOR WORLDWIDE CROSS-LINKING
const MAJOR_TECH_HUBS = [
    { id: 'online', name: 'Online / Remote' },
    { id: 'chicago', name: 'Chicago' },
    { id: 'new-york', name: 'New York' },
    { id: 'san-francisco', name: 'San Francisco' },
    { id: 'austin', name: 'Austin' },
    { id: 'seattle', name: 'Seattle' },
    { id: 'boston', name: 'Boston' },
    { id: 'los-angeles', name: 'Los Angeles' },
    { id: 'dallas', name: 'Dallas' },
    { id: 'silicon-valley', name: 'Silicon Valley' },
    { id: 'london', name: 'London' },
    { id: 'manchester', name: 'Manchester' },
    { id: 'toronto', name: 'Toronto' },
    { id: 'vancouver', name: 'Vancouver' },
    { id: 'montreal', name: 'Montreal' },
    { id: 'berlin', name: 'Berlin' },
    { id: 'amsterdam', name: 'Amsterdam' },
    { id: 'dublin', name: 'Dublin' },
    { id: 'paris', name: 'Paris' },
    { id: 'zurich', name: 'Zurich' },
    { id: 'stockholm', name: 'Stockholm' },
    { id: 'sydney', name: 'Sydney' },
    { id: 'singapore', name: 'Singapore' },
    { id: 'dubai', name: 'Dubai' },
    { id: 'tokyo', name: 'Tokyo' },
    { id: 'bangalore', name: 'Bangalore' },
    { id: 'pune', name: 'Pune' },
    { id: 'hyderabad', name: 'Hyderabad' },
    { id: 'gurgaon', name: 'Gurgaon' },
    { id: 'noida', name: 'Noida' },
    { id: 'mumbai', name: 'Mumbai' },
    { id: 'delhi', name: 'Delhi' },
];

const HIRE_SLUG_MAP = {
    'react': 'react-developer',
    'nextjs': 'nextjs-developer',
    'fullstack': 'full-stack-developer',
    'typescript': 'typescript-developer',
    'nodejs': 'nodejs-developer',
    'node': 'nodejs-developer',
    'vue': 'vuejs-developer',
    'vuejs': 'vuejs-developer',
    'react-native': 'react-native-developer',
    'redux': 'redux-developer',
};

function StarRating({ count = 5 }) {
    return (
        <div className="flex text-yellow-400 text-sm tracking-widest mb-4" aria-label={`${count} stars`}>
            {"★".repeat(count)}
        </div>
    );
}

function getFirstSentence(text) {
    if (!text || typeof text !== 'string') return '';
    const trimmed = text.trim();
    const match = trimmed.match(/^[^.!?]+[.!?]/);
    return (match ? match[0] : trimmed).trim();
}

export function MentorshipLanding({ skill, location, suffix, prefix, currentSlug, matchedExpertsSection, freeGuideSlug = null }) {
    const skillContent = getSkillContent(skill.id);
    const locationContent = getLocationContent(location.id, location.name);
    const matchingHireSlug = HIRE_SLUG_MAP[skill.id];
    const isIndexablePage = !skillContent.isFallback && !locationContent.isFallback;
    const trainingLinks = isIndexablePage ? getTrainingLinksForSkill(skill.id) : [];

    const trainingLinksRow =
        trainingLinks.length > 0 ? (
            <div
                className={
                    skill.id === 'playwright'
                        ? 'mt-10 pt-6 border-t border-slate-200 dark:border-dark-800 flex flex-wrap items-center justify-center gap-3 text-sm'
                        : 'flex flex-wrap items-center justify-center gap-3 text-sm'
                }
            >
                <span className="font-semibold text-slate-700 dark:text-gray-300">
                    Structured training programs:
                </span>
                {trainingLinks.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        prefetch={false}
                        data-source={`mentor-page:${skill.id}`}
                        className="px-3.5 py-1.5 rounded-lg bg-slate-100 dark:bg-dark-800 text-slate-800 dark:text-slate-200 hover:text-brand-primary font-semibold transition-colors"
                    >
                        {item.label}
                    </Link>
                ))}
            </div>
        ) : null;

    const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

    const midPoint = Math.ceil(REAL_REVIEWS.length / 2);
    const row1 = REAL_REVIEWS.slice(0, midPoint);
    const row2 = REAL_REVIEWS.slice(midPoint);

    // Related format slugs for the current skill + location
    const formatVariations = [
        { label: `1:1 ${skill.name} Tutors`, href: `/mentors/one-to-one-${skill.id}-tutors-in-${location.id}`, desc: "Personalized private coaching" },
        { label: `1:1 ${skill.name} Teachers`, href: `/mentors/one-to-one-${skill.id}-teachers-in-${location.id}`, desc: "Dedicated 1-on-1 teaching sessions" },
        { label: `${skill.name} Job Support`, href: `/mentors/${skill.id}-job-support-in-${location.id}`, desc: "Sprint assistance & debugging" },
        { label: `${skill.name} Interview Prep`, href: `/mentors/${skill.id}-interview-help-in-${location.id}`, desc: "Mock interviews & system design" },
        { label: `Hire ${skill.name} Developers`, href: `/mentors/hire-${skill.id}-developers-in-${location.id}`, desc: "1-on-1 sessions led by Ramkumar Khubchandani, 12+ years of industry experience" },
        { label: `Freelance ${skill.name} Experts`, href: `/mentors/freelance-${skill.id}-experts-in-${location.id}`, desc: "On-demand architecture consulting" },
        { label: `${skill.name} Mentors & Coaches`, href: `/mentors/${skill.id}-mentors-in-${location.id}`, desc: "Long-term career roadmap" },
    ];

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-dark-900 dark:text-light-100 font-sans selection:bg-brand-primary/30 transition-colors duration-500">
            <Header />

            {/* Hero Section */}
            <section className="relative pt-32 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white dark:bg-dark-900 transition-colors duration-500">
                {/* Dual Mode Gradients */}
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-primary/10 dark:bg-brand-primary/20 rounded-full blur-[120px] -z-10 animate-pulse mix-blend-multiply dark:mix-blend-screen" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/10 dark:bg-purple-600/20 rounded-full blur-[100px] -z-10 animate-pulse delay-1000 mix-blend-multiply dark:mix-blend-screen" />
                <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-30 dark:opacity-20 pointer-events-none" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="flex-1 text-center lg:text-left">
                            <div
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100/50 dark:bg-white/10 backdrop-blur-md border border-slate-200 dark:border-white/10 text-brand-primary font-bold mb-8 shadow-xl"
                            >
                                <Users size={18} className="animate-bounce" />
                                <span className="text-slate-800 dark:text-white">World-class experts available for {location.name}</span>
                            </div>

                            <h1
                                className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-tight text-slate-900 dark:text-white"
                            >
                                Master <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-purple-500 dark:to-purple-400">{skill.name}</span> <br />
                                with Premium {cap(suffix).replace(/-/g, ' ')}.
                            </h1>

                            <p
                                className="text-lg md:text-xl text-slate-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
                            >
                                Accelerate your career with elite 1-on-1 {skill.name} coaching, live code reviews, and on-demand sprint debugging in {location.name}. Custom syllabus, job support, and zero fluff.
                            </p>

                            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                                <MentorshipModalTrigger
                                    skill={skill}
                                    className="px-8 py-4 rounded-xl font-bold text-slate-950 bg-brand-primary hover:bg-emerald-400 shadow-xl shadow-brand-primary/20 transition-all flex items-center gap-2 cursor-pointer"
                                >
                                    <Zap size={18} />
                                    <span>Connect with a {skill.name} Mentor</span>
                                    <ArrowRight size={18} />
                                </MentorshipModalTrigger>
                                <a
                                    href={`https://wa.me/918237320942?text=Hi%20Ram%2C%20I%20am%20looking%20for%20a%20${encodeURIComponent(skill.name)}%20mentor%20in%20${encodeURIComponent(location.name)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-6 py-4 rounded-xl font-bold text-slate-800 dark:text-white bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 transition-all flex items-center gap-2"
                                >
                                    <MessageSquare size={18} className="text-[#25D366]" />
                                    <span>Chat on WhatsApp</span>
                                </a>
                                {freeGuideSlug && (
                                    <Link
                                        href={`/blogs/${freeGuideSlug}`}
                                        prefetch={false}
                                        className="px-6 py-4 rounded-xl font-bold text-slate-800 dark:text-white bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 border border-slate-200 dark:border-white/10 transition-all flex items-center gap-2"
                                    >
                                        <span>Free guide</span>
                                        <ArrowRight size={18} className="text-brand-primary" />
                                    </Link>
                                )}
                            </div>

                            {((prefix === 'hire' || prefix === 'freelance') && matchingHireSlug) && (
                                <div className="mt-8 p-4 rounded-2xl bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 shadow-sm text-left max-w-xl">
                                    <p className="text-[11px] text-slate-500 dark:text-gray-400 font-bold uppercase tracking-wider mb-1">Looking for direct project development?</p>
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                        <div>
                                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                                                Hire Ramkumar Khubchandani ({skill.name})
                                            </h4>
                                            <p className="text-xs text-slate-600 dark:text-gray-400">12+ years experience • Starting from $30/hr</p>
                                        </div>
                                        <Link
                                            href={`/hire/${matchingHireSlug}`}
                                            prefetch={false}
                                            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-900 bg-brand-primary hover:bg-emerald-400 transition-colors shrink-0 inline-flex items-center gap-1 justify-center"
                                        >
                                            <span>View Profile & Hire</span>
                                            <ArrowRight size={13} />
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Right Form Card */}
                        <div className="w-full lg:w-[480px]">
                            <div className="bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
                                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold uppercase mb-4">
                                    <Sparkles size={13} />
                                    1:1 Matchmaker
                                </div>
                                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">
                                    Find Your {skill.name} Mentor in {location.name}
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-gray-400 mb-6">
                                    Tell us your current challenge or learning goal. We'll match you within 15 minutes.
                                </p>
                                <MentorshipClient prefill={{ stack: [skill.id] }} isInModal={true} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Proof Strip (Social Proof & Google Rating) */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <ProofStrip skillId={skill.id} />
            </div>

            {matchedExpertsSection}

            {/* How It Works (AI Matching Process) */}
            <section className="py-24 bg-white dark:bg-[#080b14] relative overflow-hidden transition-colors duration-500">
                <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-brand-primary/10 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="text-center mb-20">
                        <span className="inline-block py-1 px-4 rounded-full bg-brand-primary/15 text-brand-primary border border-brand-primary/30 font-bold text-xs uppercase tracking-wider mb-4">
                            How OutlineDev Works
                        </span>
                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight">
                            Get Matched with an Expert <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-emerald-400 to-teal-300">
                                {skill.name} Engineer in 15 Minutes
                            </span>
                        </h2>
                        <p className="mt-4 text-base md:text-lg text-slate-600 dark:text-gray-400 max-w-2xl mx-auto">
                            No endless browsing. Our platform pairs you directly with engineers who work with your exact tech stack.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                        {/* Step 1 */}
                        <div className="step-card">
                            <div className="w-12 h-12 bg-brand-primary text-slate-950 font-black text-xl rounded-2xl flex items-center justify-center mb-6 shadow-md shadow-brand-primary/30">
                                1
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Share Your Challenge</h3>
                            <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed">
                                Tell us whether you need 1-on-1 coaching, sprint debugging help, code reviews, or senior interview preparation.
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="step-card">
                            <div className="w-12 h-12 bg-blue-500 text-white font-black text-xl rounded-2xl flex items-center justify-center mb-6 shadow-md shadow-blue-500/30">
                                2
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Instant Mentor Pairing</h3>
                            <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed">
                                We match you with senior engineers who have already solved production problems in {skill.name}.
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="step-card">
                            <div className="w-12 h-12 bg-emerald-500 text-white font-black text-xl rounded-2xl flex items-center justify-center mb-6 shadow-md shadow-emerald-500/30">
                                3
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Live Pair-Programming</h3>
                            <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed">
                                Jump into a 1-on-1 session with screen share, live terminal debugging, and clear architectural feedback.
                            </p>
                        </div>
                    </div>

                    {/* Vetting / Trust Card */}
                    <div className="mt-16 p-8 md:p-10 bg-slate-100 dark:bg-dark-850 border border-slate-200 dark:border-dark-700 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 text-xs font-bold uppercase mb-3">
                                <Trophy size={14} />
                                1-on-1 Industry Mentorship
                            </div>
                            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">
                                1-on-1 sessions led by Ramkumar Khubchandani, 12+ years of industry experience
                            </h3>
                            <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed">
                                Live code reviews and hands-on projects in every session to ensure you receive practical guidance on modern architecture, security, and best practices.
                            </p>
                        </div>
                        <MentorshipModalTrigger
                            skill={skill}
                            className="px-8 py-4 rounded-xl font-bold text-slate-950 bg-brand-primary hover:bg-emerald-400 transition-all shrink-0 shadow-lg shadow-brand-primary/25 cursor-pointer"
                        >
                            Find a {skill.name} Mentor Now
                        </MentorshipModalTrigger>
                    </div>
                </div>
            </section>

            {/* Wall of Love (Social Proof) */}
            <section className="py-20 bg-slate-100/60 dark:bg-dark-850 overflow-hidden border-y border-slate-200 dark:border-dark-800 transition-colors duration-500">
                <div className="max-w-7xl mx-auto px-4 mb-10 text-center">
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white">Wall of Love</h2>
                    <p className="text-sm text-slate-500 dark:text-gray-400 mt-2">Real reviews from our Google profile</p>
                    <div className="mt-4 flex justify-center">
                        <GoogleRatingLine />
                    </div>
                </div>

                {/* Row 1 */}
                <ReviewMarquee className="mb-6">
                    {row1.map((review, i) => (
                        <div key={i} className="review-card">
                            <StarRating count={review.stars} />
                            <p className="review-text">"{review.text}"</p>
                            <div className="review-meta">
                                <img src={review.img} alt={review.name} className="review-avatar" />
                                <div><h4 className="review-name">{review.name}</h4><p className="review-role">{review.role} @ {review.company}</p></div>
                            </div>
                        </div>
                    ))}
                </ReviewMarquee>

                {/* Row 2 */}
                <ReviewMarquee reverse={true}>
                    {row2.map((review, i) => (
                        <div key={i} className="review-card">
                            <StarRating count={review.stars} />
                            <p className="review-text">"{review.text}"</p>
                            <div className="review-meta">
                                <img src={review.img} alt={review.name} className="review-avatar" />
                                <div><h4 className="review-name">{review.name}</h4><p className="review-role">{review.role} @ {review.company}</p></div>
                            </div>
                        </div>
                    ))}
                </ReviewMarquee>

                {/* Direct Google Review Link */}
                <div className="mt-10 text-center">
                    <a
                        href={GOOGLE_RATING.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-white dark:bg-dark-800 text-slate-800 dark:text-white border border-slate-200 dark:border-dark-700 hover:border-brand-primary hover:text-brand-primary shadow-sm transition-all"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-yellow-400">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        <span>Leave us a review on Google</span>
                        <ExternalLink size={14} className="text-slate-400" />
                    </a>
                </div>
            </section>

            {/* SEO Content Block */}
            <section className="py-20 px-4 bg-slate-50 dark:bg-dark-900 transition-colors duration-500">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-black mb-4 text-slate-900 dark:text-white">Why find a {skill.name} mentor in {location.name}?</h2>
                        <p className="text-lg text-slate-600 dark:text-gray-400 max-w-3xl mx-auto">{location.name} has a rapidly expanding tech ecosystem. Build production-grade skills aligned with modern engineering requirements.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="seo-card">
                            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6"><Globe size={24} /></div>
                            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">{location.name} Tech Ecosystem</h3>
                            <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed">{locationContent.techHubDescription} {locationContent.referralNetwork}</p>
                        </div>

                        <div className="seo-card">
                            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center text-purple-600 dark:text-purple-400 mb-6"><Users size={24} /></div>
                            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">{skill.name} Core Roadmap</h3>
                            <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed">Our structured milestones cover: {skillContent.modules.map(m => m.title).join(', ')}. Each module includes building production-ready apps.</p>
                        </div>

                        <div className="seo-card">
                            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 mb-6"><Code size={24} /></div>
                            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Technical Interview Prep</h3>
                            <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed"><strong>{skillContent.faq.question}</strong> {skillContent.faq.answer.substring(0, 140)}...</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Playwright by language (Playwright pages only) */}
            {skill.id === 'playwright' && Array.isArray(skillContent.stacks) && skillContent.stacks.length > 0 && (
                <section className="py-20 px-4 bg-white dark:bg-[#080b14] border-t border-slate-200 dark:border-dark-800 transition-colors duration-500">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-4">
                                Playwright by language
                            </h2>
                            <p className="text-base md:text-lg text-slate-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                                {(() => {
                                    const firstSentence = getFirstSentence(locationContent.techHubDescription);
                                    return firstSentence
                                        ? `Sessions for ${location.name} are arranged in your timezone (${firstSentence})`
                                        : `Sessions for ${location.name} are arranged in your timezone.`;
                                })()}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {skillContent.stacks.map((stack) => (
                                <div
                                    key={stack.id}
                                    className="rounded-2xl border border-slate-200 dark:border-dark-700 bg-slate-50 dark:bg-dark-900 p-6 flex flex-col justify-between gap-5 shadow-sm"
                                >
                                    <div className="space-y-4 min-w-0">
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                            {stack.name}
                                        </h3>
                                        <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed">
                                            {stack.summary}
                                        </p>
                                        <ul className="space-y-1.5 text-sm text-slate-700 dark:text-gray-300 list-disc pl-5">
                                            {stack.topics.map((topic, idx) => (
                                                <li key={idx}>{topic}</li>
                                            ))}
                                        </ul>
                                        <pre className="w-full max-w-full overflow-x-auto rounded-xl bg-slate-900 text-slate-100 p-4 text-xs leading-relaxed font-mono">
                                            <code>{stack.snippet}</code>
                                        </pre>
                                    </div>
                                    <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-gray-300 pt-3 border-t border-slate-200 dark:border-dark-800">
                                        {stack.bestFor}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {trainingLinksRow}
                    </div>
                </section>
            )}

            {skill.id !== 'playwright' && trainingLinksRow && (
                <section className="py-10 px-4 bg-white dark:bg-[#080b14] border-t border-slate-200 dark:border-dark-800 transition-colors duration-500">
                    <div className="max-w-7xl mx-auto">
                        {trainingLinksRow}
                    </div>
                </section>
            )}

            {/* FAQ Section */}
            <section className="py-20 bg-slate-100/70 dark:bg-dark-850 border-t border-slate-200 dark:border-dark-800 transition-colors duration-500">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl font-black text-center text-slate-900 dark:text-white mb-12">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        {[
                            { q: skillContent.faq.question, a: skillContent.faq.answer },
                            { q: `How does 1-on-1 ${skill.name} mentorship in ${location.name} work?`, a: `You are matched directly with a Senior ${skill.name} mentor. Every session is 100% interactive, featuring live pair programming, architectural design, debugging assistance, and interview preparation.` },
                            { q: "Is the first diagnostic chat free?", a: "Yes. You can chat with your mentor, discuss your blockers or goals, and ensure they are a great fit before committing to paid coaching." },
                            { q: "Do you provide on-the-job sprint support?", a: "Yes! If you are currently working on a production project and need confidential, senior guidance on tricky bugs or architecture, we offer flexible job support packages." },
                            ...(skill.id === 'playwright' && Array.isArray(skillContent.extraFaqs)
                                ? skillContent.extraFaqs.map((item) => ({ q: item.question, a: item.answer }))
                                : [])
                        ].map((faq, i) => (
                            <details key={i} className="group faq-item">
                                <summary className="faq-summary">{faq.q}<span className="text-brand-primary group-open:rotate-180 transition-transform"><ArrowRight size={20} className="rotate-90" /></span></summary>
                                <div className="faq-body">{faq.a}</div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* DYNAMIC SEO INTERLINKING MESH (Google Discovery & Internal Authority Network) */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-dark-900 border-t border-slate-200 dark:border-dark-800">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-14">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold uppercase tracking-wider mb-3">
                            <Compass size={14} />
                            Explore Global Mentorship Network
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
                            More Developer Tutors & Mentors in {location.name}
                        </h2>
                        <p className="mt-3 text-sm text-slate-600 dark:text-gray-400">
                            Browse verified 1-on-1 coding tutors, job support engineers, and technical interview coaches across popular stacks and global hubs.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Cluster 1: Other Tech Stacks in Current Location */}
                        <div className="mesh-card">
                            <div className="mesh-header">
                                <div className="w-8 h-8 rounded-lg bg-brand-primary/15 text-brand-primary flex items-center justify-center">
                                    <MapPin size={18} />
                                </div>
                                <h3 className="font-bold text-base">Top Tutors in {location.name}</h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {POPULAR_INTERLINK_SKILLS.map((item) => (
                                    <Link
                                        key={item.id}
                                        href={`/mentors/one-to-one-${item.id}-tutors-in-${location.id}`}
                                        prefetch={false}
                                        className={`mesh-badge ${item.id === skill.id ? 'mesh-badge-active' : ''}`}
                                    >
                                        1:1 {item.name} in {location.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Cluster 2: Current Tech Stack in Worldwide Global Hubs */}
                        <div className="mesh-card">
                            <div className="mesh-header">
                                <div className="w-8 h-8 rounded-lg bg-blue-500/15 text-blue-500 flex items-center justify-center">
                                    <Globe size={18} />
                                </div>
                                <h3 className="font-bold text-base">{skill.name} Tutors Worldwide</h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {MAJOR_TECH_HUBS.map((hub) => (
                                    <Link
                                        key={hub.id}
                                        href={`/mentors/one-to-one-${skill.id}-tutors-in-${hub.id}`}
                                        prefetch={false}
                                        className={`mesh-badge ${hub.id === location.id ? 'mesh-badge-hub-active' : ''}`}
                                    >
                                        {skill.name} in {hub.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Cluster 3: Alternative Formats for this Skill & Location */}
                        <div className="mesh-card">
                            <div className="mesh-header">
                                <div className="w-8 h-8 rounded-lg bg-purple-500/15 text-purple-500 flex items-center justify-center">
                                    <Briefcase size={18} />
                                </div>
                                <h3 className="font-bold text-base">{skill.name} Formats in {location.name}</h3>
                            </div>
                            <div className="space-y-2.5">
                                {formatVariations.map((v, idx) => (
                                    <Link
                                        key={idx}
                                        href={v.href}
                                        prefetch={false}
                                        className="group mesh-format-card"
                                    >
                                        <div>
                                            <span className="mesh-format-title">
                                                {v.label}
                                            </span>
                                            <span className="mesh-format-desc">
                                                {v.desc}
                                            </span>
                                        </div>
                                        <span className="mesh-format-arrow" aria-hidden="true">&rarr;</span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="py-6 px-4 text-center border-t border-slate-200 dark:border-dark-800 text-xs text-slate-500 dark:text-gray-400">
                Last updated: November 12, 2026 • Curated by{" "}
                <Link href="/about" className="font-semibold text-slate-700 dark:text-slate-300 hover:text-brand-primary underline">
                    Ramkumar Khubchandani, Principal Engineer
                </Link>
            </div>

            <Footer />
        </div>
    );
}
