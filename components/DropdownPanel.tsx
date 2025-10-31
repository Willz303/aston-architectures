
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

interface DropdownPanelProps {
  activeTab: 'projects' | 'clients' | 'contact' | null;
}

const generateImage = async (prompt: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '4:3',
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    }
    throw new Error("No image generated");
  } catch (error) {
    console.error("Error generating image:", error);
    // Return a fallback image on error
    return 'https://images.unsplash.com/photo-1542361345-89e58247f2d5?q=80&w=2670&auto=format&fit=crop';
  }
};

const projectPrompts = [
    "A photorealistic render of a modern, luxurious coastal mansion with a stunning infinity pool that blends seamlessly into the ocean horizon, captured at sunset with warm, golden light.",
    "A secluded, contemporary villa nestled deep within a lush, green forest. The architecture features natural wood, dark stone, and large glass walls that reflect the surrounding trees.",
    "A sprawling, classic European-style estate with meticulously manicured gardens, a grand circular driveway, and elegant, symmetrical architecture under a clear, bright sky.",
    "A minimalist desert villa in a vast, arid landscape. The design emphasizes clean, horizontal lines, a neutral color palette, and expansive windows that frame the stark beauty of the desert."
];

const ProjectsContent: React.FC = () => {
    const [images, setImages] = useState<(string | null)[]>(Array(4).fill(null));
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchImages = async () => {
            const imagePromises = projectPrompts.map(prompt => generateImage(prompt));
            const generatedUrls = await Promise.all(imagePromises);
            setImages(generatedUrls);
            setIsLoading(false);
        };

        fetchImages();
    }, []); // This will run once when the component mounts (i.e., when the tab is first opened)

    return (
        <div className="p-6">
            <h2 className="font-montserrat text-2xl font-bold text-gray-800 mb-4 text-shadow">Projects Showcase</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {(isLoading ? Array(4).fill(null) : images).map((src, index) => (
                    <div key={index} className="overflow-hidden rounded-lg shadow-lg group bg-gray-200">
                        {isLoading || !src ? (
                            <div className="w-full h-40 bg-gray-300 animate-pulse"></div>
                        ) : (
                            <img src={src} alt={`Project ${index + 1}`} className="w-full h-40 object-cover transform group-hover:scale-105 transition-transform duration-300" />
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

const testimonials = [
    {
        quote: "Aston Architectures transformed our vision into a breathtaking reality. Their attention to detail is unparalleled.",
        author: "James & Eleanor, Kensington"
    },
    {
        quote: "The team's innovative approach to sustainable design was exactly what we were looking for. A seamless process from start to finish.",
        author: "Ben Carter, Shoreditch"
    },
    {
        quote: "Truly exceptional work. They respected the historical character of our property while introducing a bold, modern aesthetic.",
        author: "The Holloway Group, Mayfair"
    },
    {
        quote: "Their professionalism and creativity are second to none. We couldn't be happier with our new London office space.",
        author: "Sarah Chen, CEO of Innovate UK"
    },
    {
        quote: "A truly bespoke service that listened to our needs and delivered a home that exceeds all expectations.",
        author: "David and Laura, Richmond"
    }
];

const ClientsContent: React.FC = () => (
    <div className="p-6">
        <h2 className="font-montserrat text-2xl font-bold text-gray-800 mb-4 text-shadow">Client Testimonials</h2>
        <div className="space-y-4 font-roboto-mono text-sm text-gray-700">
            {testimonials.map((testimonial, index) => (
                <div 
                    key={index} 
                    className="p-4 bg-white/50 rounded-md border border-sky-200/50 animate-fade-in-up"
                    style={{ animationDelay: `${index * 150}ms` }}
                >
                    <p>"{testimonial.quote}"</p>
                    <p className="text-right font-bold text-sky-800 mt-2">- {testimonial.author}</p>
                </div>
            ))}
        </div>
    </div>
);

const ContactContent: React.FC = () => (
    <div className="p-6">
        <h2 className="font-montserrat text-2xl font-bold text-gray-800 mb-4 text-shadow">Get In Touch</h2>
        <form className="max-w-xl mx-auto font-roboto-mono text-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                    <label htmlFor="name" className="block text-gray-700 mb-1">Full Name</label>
                    <input type="text" id="name" className="w-full p-2 rounded-md bg-white/80 border border-sky-200/50 focus:ring-2 focus:ring-sky-400 focus:outline-none transition-shadow" />
                </div>
                 <div>
                    <label htmlFor="email" className="block text-gray-700 mb-1">Email Address</label>
                    <input type="email" id="email" className="w-full p-2 rounded-md bg-white/80 border border-sky-200/50 focus:ring-2 focus:ring-sky-400 focus:outline-none transition-shadow" />
                </div>
            </div>
            <div className="mb-4">
                <label htmlFor="message" className="block text-gray-700 mb-1">Project Details</label>
                <textarea id="message" rows={4} className="w-full p-2 rounded-md bg-white/80 border border-sky-200/50 focus:ring-2 focus:ring-sky-400 focus:outline-none transition-shadow"></textarea>
            </div>
             <div className="mb-6">
                <label htmlFor="callback" className="block text-gray-700 mb-1">Preferred date for a call back</label>
                <input type="date" id="callback" className="w-full p-2 rounded-md bg-white/80 border border-sky-200/50 focus:ring-2 focus:ring-sky-400 focus:outline-none transition-shadow" />
            </div>
            <button type="submit" className="w-full p-3 bg-sky-600 text-white font-bold rounded-md hover:bg-sky-700 transition-colors text-shadow">
                Submit Inquiry
            </button>
        </form>
    </div>
);


const DropdownPanel: React.FC<DropdownPanelProps> = ({ activeTab }) => {
  return (
    <div className={`absolute top-[88px] left-0 right-0 h-[calc(100%-88px)] bg-white/70 backdrop-blur-lg transition-transform duration-500 ease-in-out z-10 overflow-y-auto
      ${activeTab ? 'translate-y-0' : '-translate-y-full'}`}
    >
        {activeTab === 'projects' && <ProjectsContent />}
        {activeTab === 'clients' && <ClientsContent />}
        {activeTab === 'contact' && <ContactContent />}
    </div>
  );
};

export default DropdownPanel;