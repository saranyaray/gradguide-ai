import { Map, MessageSquare, Briefcase, Zap } from "lucide-react";

export default function Features() {
    const features = [
        {
            icon: <Map className="w-6 h-6 text-blue-400" />,
            title: "Custom Roadmaps",
            description: "Get a personalized learning path tailored to your target roles and current skill level.",
        },
        {
            icon: <MessageSquare className="w-6 h-6 text-violet-400" />,
            title: "AI Mock Interviews",
            description: "Practice with realistic AI interviewers that adapt to your responses and give instant feedback.",
        },
        {
            icon: <Briefcase className="w-6 h-6 text-emerald-400" />,
            title: "Resume Builder",
            description: "Create ATS-friendly resumes that highlight your strengths and pass automated screenings.",
        },
        {
            icon: <Zap className="w-6 h-6 text-amber-400" />,
            title: "Real-time Analytics",
            description: "Track your progress with detailed analytics and insights to identify areas for improvement.",
        },
    ];

    return (
        <section id="features" className="py-24 bg-zinc-900/50 border-y border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 mb-4">
                        Everything you need to succeed
                    </h2>
                    <p className="text-zinc-400 max-w-2xl mx-auto">
                        Comprehensive tools designed to guide you from preparation to your dream job offer.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-colors group"
                        >
                            <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                            <p className="text-zinc-400 leading-relaxed text-sm">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
