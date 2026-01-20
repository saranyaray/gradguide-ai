import { Button } from "@/components/ui/Button";
import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";

export default function RoadmapForm({ onSubmit, isGenerating }) {
    const [formData, setFormData] = useState({
        role: "Frontend Developer",
        level: "Intermediate",
        timeline: "3 Months",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="w-full max-w-xl mx-auto p-6 md:p-8 bg-zinc-900/50 border border-white/5 rounded-2xl backdrop-blur-xl">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">Create Your Roadmap</h2>
                <p className="text-zinc-400">Tell us your goals, and AI will map out your path.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                        Target Role
                    </label>
                    <select
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="w-full px-4 py-3 bg-black/50 border border-zinc-800 rounded-lg focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all text-white"
                    >
                        <option>Frontend Developer</option>
                        <option>Backend Developer</option>
                        <option>Full Stack Developer</option>
                        <option>Data Scientist</option>
                        <option>Product Manager</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                        Current Skill Level
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                        {["Beginner", "Intermediate", "Advanced"].map((level) => (
                            <button
                                key={level}
                                type="button"
                                onClick={() => setFormData({ ...formData, level })}
                                className={`px-3 py-2 text-sm font-medium rounded-lg border transition-all ${formData.level === level
                                        ? "bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20"
                                        : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                                    }`}
                            >
                                {level}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                        Timeline
                    </label>
                    <select
                        value={formData.timeline}
                        onChange={(e) =>
                            setFormData({ ...formData, timeline: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-black/50 border border-zinc-800 rounded-lg focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all text-white"
                    >
                        <option>1 Month</option>
                        <option>3 Months</option>
                        <option>6 Months</option>
                    </select>
                </div>

                <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isGenerating}
                >
                    {isGenerating ? (
                        <>
                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                            Generating...
                        </>
                    ) : (
                        <>
                            Generate Roadmap <ArrowRight className="w-5 h-5 ml-2" />
                        </>
                    )}
                </Button>
            </form>
        </div>
    );
}
