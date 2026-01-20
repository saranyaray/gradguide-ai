"use client";

import Navbar from "@/components/landing/Navbar";
import RoadmapForm from "@/components/roadmap/RoadmapForm";
import RoadmapView from "@/components/roadmap/RoadmapView";
import { generateRoadmap } from "@/lib/roadmap-data";
import { useState } from "react";

export default function RoadmapPage() {
    const [roadmap, setRoadmap] = useState(null);
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerate = async (formData) => {
        setIsGenerating(true);
        try {
            const data = await generateRoadmap(formData.role, formData.level, formData.timeline);
            setRoadmap(data);
        } catch (error) {
            console.error("Failed to generate roadmap", error);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <main className="min-h-screen bg-black text-white selection:bg-blue-500/30">
            <Navbar />

            <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-[calc(100vh-80px)]">
                {!roadmap ? (
                    <RoadmapForm onSubmit={handleGenerate} isGenerating={isGenerating} />
                ) : (
                    <RoadmapView data={roadmap} onReset={() => setRoadmap(null)} />
                )}
            </div>
        </main>
    );
}
