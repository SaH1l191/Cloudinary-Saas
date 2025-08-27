'use client';

import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import VideoCard from '@/app/components/VideoCard';
import ImageCard from '@/app/components/ImageCard';
import { Sparkles, Video, ImageIcon, Upload, Zap } from "lucide-react"
const HomePage = () => {
    const [videos, setVideos] = useState<Video[]>([]);
    const [images, setImages] = useState<CloudinaryUploadResult[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchVideos = useCallback(async () => {
        try {
            const response = await axios.get('/api/gallery');
            if (Array.isArray(response.data.videos) && Array.isArray(response.data.images)) {
                setVideos(response.data.videos);
                setImages(response.data.images);
            } else {
                throw new Error(' Unexpected response format');
            }
        } catch (error) {
            console.log(error);
            setError('Failed to fetch videos');
        } finally {
            setLoading(false);
            console.log('videos ', videos)
        }
    }, []);

    useEffect(() => {
        fetchVideos();
    }, [fetchVideos]);

    const handleDownload = useCallback((url: string, title: string) => {
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `${title}.mp4`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className=' container mx-auto p-4'>
            <div className="relative overflow-hidden bg-slate-100 rounded-full">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
                <div className="relative container mx-auto px-4 py-16">
                    <div className="max-w-4xl mx-auto text-center space-y-6">
                        <div className="flex items-center justify-center space-x-2 mb-4">
                            <div className="p-3 bg-blue-600 rounded-full">
                                <Sparkles className="w-8 h-8 text-white" />
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Cloudinary AI-Powered SaaS
                            </h1>
                        </div>

                        <p className="text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
                            Transform your media with intelligent AI compression and optimization. Experience smart video previews and
                            seamless image processing powered by Cloudinary's cutting-edge technology.
                        </p>

                        <div className="flex flex-wrap justify-center gap-6 mt-8">
                            <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                                <Zap className="w-5 h-5 text-blue-600" />
                                <span className="text-sm font-medium text-gray-700">AI Compression</span>
                            </div>
                            <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                                <Video className="w-5 h-5 text-purple-600" />
                                <span className="text-sm font-medium text-gray-700">Smart Previews</span>
                            </div>
                            <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                                <Upload className="w-5 h-5 text-green-600" />
                                <span className="text-sm font-medium text-gray-700">Instant Upload</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <h1 className='text-2xl font-bold mb-4'>Videos</h1>
            {videos.length === 0 ? (
                <div className='text-lg text-gray-500'>No videos available</div>
            ) : (
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {videos.map((video) => (
                        <VideoCard key={video.id} video={video} onDownload={handleDownload} />
                    ))}
                </div>
            )}

            <h1 className='text-2xl font-bold my-4'>images</h1>
            {images.length === 0 ? (
                <div className='text-lg text-gray-500'>No images available</div>
            ) : (
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {images.map((img) => (
                        <ImageCard key={img.public_id} {...img} />
                    ))}
                </div>
            )}

            {/* error handle */}
            {error && <p className='text-danger py-5'>{error}</p>}
        </div>
    );
};

export default HomePage;
