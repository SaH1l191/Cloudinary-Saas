'use client';

import dayjs from 'dayjs';
import { filesize } from 'filesize';
import { Download } from 'lucide-react';
import { getCldImageUrl } from 'next-cloudinary';
import React, { useCallback, useRef } from 'react';

const ImageCard: React.FC<CloudinaryUploadResult> = ({ ...rest }) => {
  const imageRef = useRef<HTMLImageElement>(null);

  const getThumbnailUrl = useCallback((publicId: string) => {
    return getCldImageUrl({
      src: publicId,
      width: 400,
      height: 225,
      crop: 'fill',
      gravity: 'auto',
      format: 'jpg',
      quality: 'auto',
    });
  }, []);

  const formatSize = useCallback((sizeStr: number) => {
    const size = Number(sizeStr);
    return filesize(size);
  }, []);

  const handleDownload = () => {
    if (!imageRef.current) return;

    fetch(imageRef.current.src)
      .then((response) => response.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `image.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      });
  };

  return (
    <div className="card bg-white border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300">
      <figure>
        <img
          src={getThumbnailUrl(rest.public_id)}
          alt={rest.asset_id}
          ref={imageRef}
          className="w-full h-auto object-cover"
        />
      </figure>
      <div className="card-body p-4 text-gray-800">
        <p className="text-sm text-gray-500 mb-4">
          Uploaded {dayjs(rest.createdAt).fromNow()}
        </p>
        <div className="flex justify-between items-center mt-4">
          <div className="text-sm font-medium">
            Image size:{' '}
            <span className="text-blue-600 font-semibold">
              {formatSize(Number(rest.bytes))}
            </span>
          </div>
          <button
            className="btn btn-outline btn-sm border-gray-300 text-gray-700 hover:bg-gray-100"
            onClick={handleDownload}
          >
            <Download size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;
