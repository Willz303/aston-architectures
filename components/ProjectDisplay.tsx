
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

const generateImage = async (prompt: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '16:9',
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
    return 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop';
  }
};


const ProjectDisplay: React.FC = () => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchImage = async () => {
      setIsLoading(true);
      const prompt = "A stunning, photorealistic architectural render of a modern, luxurious villa in London, named 'The Vertex Villa'. The design emphasizes sustainable materials, clean lines, and a seamless integration with a lush, natural landscape. The scene is captured during a soft, golden hour sunset, highlighting the extensive use of glass and cantilevered structures.";
      const url = await generateImage(prompt);
      setImageUrl(url);
      setIsLoading(false);
    };

    fetchImage();
  }, []);

  return (
    <div className="flex-grow w-full flex justify-center pt-6 [transform-style:preserve-3d] z-10 overflow-y-auto">
      
      <div className="w-full p-4 border border-sky-200/50 bg-white/50 rounded-md box-shadow backdrop-blur-sm [transform:translateZ(20px)] grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="w-full h-64 lg:h-full rounded-md overflow-hidden min-h-[256px]">
             {isLoading ? (
                <div className="w-full h-full bg-gray-300 animate-pulse"></div>
             ) : (
                <img src={imageUrl!} alt="Featured Project: Modern Villa" className="w-full h-full object-cover" />
             )}
        </div>
        <div className="flex flex-col justify-center p-4">
            <h2 className="font-montserrat text-xl text-sky-800 text-shadow mb-2 tracking-wider">FEATURED PROJECT</h2>
            <h3 className="font-montserrat text-2xl font-bold text-gray-800 mb-4">The Vertex Villa</h3>
            <p className="font-roboto-mono text-sm text-gray-600 space-y-2 mb-4">
              A contemporary residential project focusing on sustainable materials and integration with the natural landscape. The design features an open-plan living space, cantilevered structures, and extensive use of glass to maximize natural light.
            </p>
             <div className="font-roboto-mono text-xs text-gray-500 grid grid-cols-2 gap-x-4 gap-y-2">
                <p><span className="font-bold text-sky-700">STATUS:</span> In Construction</p>
                <p><span className="font-bold text-sky-700">LOCATION:</span> London, UK</p>
                <p><span className="font-bold text-sky-700">AREA:</span> 4,500 sq. ft.</p>
                <p><span className="font-bold text-sky-700">ACTIVE PROJECTS:</span> 15</p>
            </div>
        </div>
      </div>

    </div>
  );
};

export default ProjectDisplay;