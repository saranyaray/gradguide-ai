import { CheckCircle2, BookOpen, Video } from "lucide-react";

export default function RoadmapView({ data, onReset }) {
    if (!data) return null;

    return (
        <div className="w-full max-w-4xl mx-auto space-y-8 animate-fade-in-up">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-white mb-2">{data.targetRole} Roadmap</h2>
                    <p className="text-zinc-400">
                        {data.weeks.length} weeks • {data.level} Level
                    </p>
                </div>
                <button
                    onClick={onReset}
                    className="text-sm text-zinc-500 hover:text-white transition-colors"
                >
                    Create New
                </button>
            </div>

            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-blue-500/20 before:to-transparent">
                {data.weeks.map((week, index) => (
                    <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                        {/* Timeline Dot */}
                        <div className="absolute left-0 w-10 h-10 rounded-full border border-blue-500/30 bg-black flex items-center justify-center -translate-x-1/2 md:translate-x-0 md:left-1/2 shadow-lg shadow-blue-500/20 z-10">
                            <span className="text-sm font-bold text-blue-400">{week.week}</span>
                        </div>

                        {/* Content Card */}
                        <div className="ml-12 md:max-w-md md:w-[calc(50%-2.5rem)] md:mx-0 p-6 bg-zinc-900/40 border border-white/5 rounded-xl backdrop-blur-sm hover:bg-zinc-900/60 hover:border-blue-500/30 transition-all duration-300">
                            <h3 className="text-xl font-semibold text-white mb-3">{week.title}</h3>

                            <div className="space-y-4">
                                <div>
                                    <h4 className="text-xs uppercase tracking-wider text-zinc-500 mb-2">Key Topics</h4>
                                    <ul className="space-y-2">
                                        {week.topics.map((topic, i) => (
                                            <li key={i} className="flex items-center gap-2 text-sm text-zinc-300">
                                                <CheckCircle2 className="w-4 h-4 text-emerald-500/70" />
                                                {topic}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {week.resources.length > 0 && (
                                    <div>
                                        <h4 className="text-xs uppercase tracking-wider text-zinc-500 mb-2">Resources</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {week.resources.map((res, i) => (
                                                <a
                                                    key={i}
                                                    href="#"
                                                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-medium text-blue-300 hover:bg-blue-500/20 transition-colors"
                                                >
                                                    {res.type === "Video" ? <Video className="w-3 h-3" /> : <BookOpen className="w-3 h-3" />}
                                                    {res.title}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
