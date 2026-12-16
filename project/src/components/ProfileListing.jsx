
import { useState, useEffect } from 'react';

export function ProfileListing() {
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showMore, setShowMore] = useState(false);

    useEffect(() => {
        let isMounted = true;

        const fetchSkills = async () => {
            try {
                const response = await fetch('/data_json/hamza.json');

                if (!response.ok) {
                    throw new Error(`HTTP Error: ${response.status}`);
                }

                const data = await response.json();

                if (isMounted) {
                    setSkills(data.skills || []);
                }
            } catch (err) {
                if (isMounted) {
                    setError(err.message);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchSkills();

        return () => {
            isMounted = false;
        };
    }, []);

    // Show only 2 skills initially
    const visibleSkills = showMore
        ? skills
        : skills.slice(0, 2);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-950">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-700 border-t-blue-500"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-950">
                <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-red-400">
                    Error: {error}
                </p>
            </div>
        );
    }

    return (
        <section className="relative min-h-screen overflow-hidden bg-gray-950 px-6 py-20 text-white md:px-20">

            {/* Background Effects */}
            <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl"></div>

            <div className="absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-purple-600/20 blur-3xl"></div>

            {/* Section Heading */}
            <div className="relative z-10 mx-auto mb-14 max-w-7xl text-center">

                <p className="mb-4 inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold tracking-widest text-blue-400">
                    MY EXPERTISE
                </p>

                <h2 className="mb-4 text-4xl font-extrabold md:text-5xl">
                    My <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        Skills
                    </span>
                </h2>

                <p className="mx-auto max-w-xl leading-7 text-gray-400">
                    Explore my technical skills, expertise, and the technologies
                    I use to create modern digital experiences.
                </p>

                <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"></div>
            </div>

            {/* Skills Grid */}
            <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

                {visibleSkills.map((skill) => (
                    <div
                        key={skill.id}
                        className="group overflow-hidden rounded-2xl border border-gray-800 bg-gray-900/80 shadow-lg shadow-black/20 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10"
                    >

                        {/* Skill Image */}
                        <div className="relative h-56 overflow-hidden bg-gray-800">

                            <img
                                src={skill.image_url}
                                alt={skill.name}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                onError={(e) => {
                                    e.currentTarget.src =
                                        'https://placehold.co/600x400/111827/60A5FA?text=Skill';
                                }}
                            />

                            <span className="absolute right-4 top-4 rounded-full bg-gray-950/80 px-3 py-1 text-xs font-semibold text-blue-400 backdrop-blur-md">
                                #{skill.id}
                            </span>

                        </div>

                        {/* Skill Header */}
                        <div className="border-b border-gray-800 bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-6">

                            <div className="mb-4 flex items-center justify-between">

                                <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold capitalize text-blue-400">
                                    {skill.category}
                                </span>

                                <span className="text-xs font-medium text-gray-400">
                                    {skill.level}
                                </span>

                            </div>

                            <h3 className="text-xl font-bold text-white transition-colors group-hover:text-blue-400">
                                {skill.name}
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-gray-400">
                                {skill.description}
                            </p>

                        </div>

                        {/* Skill Details */}
                        <div className="space-y-5 p-6">

                            {/* Sub Skills */}
                            <div className="border-t border-gray-800 pt-5">

                                <h4 className="mb-4 flex items-center gap-2 font-semibold text-gray-200">

                                    <span className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-500"></span>

                                    Technologies & Expertise

                                </h4>

                                {skill.sub_items?.length > 0 ? (

                                    <div className="space-y-3">

                                        {skill.sub_items.map((item) => (

                                            <div
                                                key={item.id}
                                                className="flex items-center justify-between gap-3 rounded-xl border border-gray-800 bg-gray-950/70 p-4 transition-colors hover:border-blue-500/40"
                                            >

                                                <p className="font-medium text-gray-200">
                                                    {item.name}
                                                </p>

                                                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
                                                    {item.level}
                                                </span>

                                            </div>

                                        ))}

                                    </div>

                                ) : (

                                    <p className="rounded-xl border border-gray-800 bg-gray-950/70 px-4 py-5 text-center text-sm text-gray-500">
                                        No additional skills available
                                    </p>

                                )}

                            </div>

                        </div>

                    </div>
                ))}

            </div>

            {/* Show More / Show Less Button */}
            {skills.length > 2 && (

                <div className="relative z-10 mt-14 flex justify-center">

                    <button
                        onClick={() => setShowMore(!showMore)}
                        className="group flex items-center gap-3 rounded-full border border-blue-500/40 bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:scale-105 hover:shadow-purple-500/30 active:scale-95"
                    >

                        {showMore ? 'Show Less' : 'Show More'}

                        <svg
                            className={`h-5 w-5 transition-transform duration-300 ${
                                showMore ? 'rotate-180' : ''
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M19 9l-7 7-7-7"
                            />
                        </svg>

                    </button>

                </div>

            )}

            {/* Skills Count */}
            <p className="relative z-10 mt-6 text-center text-sm text-gray-500">
                Showing {visibleSkills.length} of {skills.length} skills
            </p>

        </section>
    );
}
