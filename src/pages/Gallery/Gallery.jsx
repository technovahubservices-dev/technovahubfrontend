import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Title from "../../Components/Title";
import { getGalleryImages } from "../../api/gallaryApi";

import technologyExpo from "../../assets/gallary-img/new-events/technology-expo-2026.webp";
import aiWorkshopRecognition from "../../assets/gallary-img/new-events/ai-workshop-recognition.webp";
import exhibitionTeam from "../../assets/gallary-img/new-events/technovahub-exhibition-team.webp";
import pondicherryRecognition from "../../assets/gallary-img/new-events/pondicherry-university-recognition.webp";
import achariyaMou from "../../assets/gallary-img/new-events/achariya-mou-signing.webp";
import exhibitionBooth from "../../assets/gallary-img/new-events/technovahub-exhibition-booth.webp";
import achariyaRecognition from "../../assets/gallary-img/new-events/achariya-event-recognition.webp";
import pondicherryGroup from "../../assets/gallary-img/new-events/pondicherry-university-group.webp";
import original01 from "../../assets/gallery/existing/gallery-original-01.webp";
import original02 from "../../assets/gallery/existing/gallery-original-02.jpg";
import original03 from "../../assets/gallery/existing/gallery-original-03.webp";
import original04 from "../../assets/gallery/existing/gallery-original-04.webp";
import original05 from "../../assets/gallery/existing/gallery-original-05.webp";
import original06 from "../../assets/gallery/existing/gallery-original-06.webp";
import original07 from "../../assets/gallery/existing/gallery-original-07.webp";
import original08 from "../../assets/gallery/existing/gallery-original-08.webp";
import original09 from "../../assets/gallery/existing/gallery-original-09.webp";
import original10 from "../../assets/gallery/existing/gallery-original-10.webp";

const newGalleryImages = [
  ["technology-expo-2026", technologyExpo, "TechnovaHub technology expo 2026"],
  ["ai-workshop-recognition", aiWorkshopRecognition, "AI workshop recognition ceremony"],
  ["technovahub-exhibition-team", exhibitionTeam, "TechnovaHub exhibition team"],
  ["pondicherry-university-recognition", pondicherryRecognition, "Pondicherry University recognition event"],
  ["achariya-mou-signing", achariyaMou, "Achariya and TechnovaHub MoU signing"],
  ["technovahub-exhibition-booth", exhibitionBooth, "TechnovaHub exhibition booth"],
  ["achariya-event-recognition", achariyaRecognition, "Achariya event recognition ceremony"],
  ["pondicherry-university-group", pondicherryGroup, "Pondicherry University group photograph"],
].map(([id, imageUrl, alt]) => ({ id, imageUrl, alt, local: true }));

const existingGalleryImages = [
  ["1laXPnlHmDXYgKZHzkI2wFv1Dbs_W-ZbE", original01, "TechnovaHub gallery photograph 1"],
  ["1UA8933ZvgsBKQWDW5IDBkF2XrWNjbprE", original02, "TechnovaHub gallery photograph 2"],
  ["1FvbGUi5ohxwfOWEo1tDdPpgFJiQeH3_a", original03, "TechnovaHub gallery photograph 3"],
  ["1ietj9_3_Y4tLS2MkWBXLFZ1vrOyR5AN2", original04, "TechnovaHub gallery photograph 4"],
  ["1aLirC7dm5ARjhgMcwMQN8p5ff85__ilf", original05, "TechnovaHub gallery photograph 5"],
  ["1ApuiG0iTJ42kxFpiHvIOIQhnJ0rZwvlk", original06, "TechnovaHub gallery photograph 6"],
  ["1I8yZqOtXGndP74pvQQinyuwQ1cMP0VYw", original07, "TechnovaHub gallery photograph 7"],
  ["1xOKGIgNsBgrdSJ69Liz5zWV8KL0GyIxJ", original08, "TechnovaHub gallery photograph 8"],
  ["1zhhK5PF9lj7qL1ca0ICZJs0VOUHeBv9G", original09, "TechnovaHub gallery photograph 9"],
  ["12J1DiL0y1okhklZOKstFx5FMmFPN4Xrk", original10, "TechnovaHub gallery photograph 10"],
].map(([driveFileId, imageUrl, alt], index) => ({ id: `existing-gallery-${index + 1}`, driveFileId, imageUrl, alt, local: true }));

const localGalleryImages = [...newGalleryImages, ...existingGalleryImages];

const getGalleryImageUrl = (img, full = false) => {
  if (img.local) return img.imageUrl;
  if (img.driveFileId) return `https://lh3.googleusercontent.com/d/${img.driveFileId}=${full ? "w2000" : "w800"}`;
  return img.imageUrl || "";
};

const getImageKey = (img) => img.driveFileId || img.imageUrl || img.id || img._id;

const mergeGalleryImages = (remoteImages = []) => {
  const merged = [...localGalleryImages];
  const seen = new Set(merged.map(getImageKey));
  remoteImages.forEach((img, index) => {
    const normalized = { ...img, id: img._id || `remote-gallery-${index}` };
    const key = getImageKey(normalized);
    if (key && !seen.has(key)) {
      seen.add(key);
      merged.push(normalized);
    }
  });
  return merged;
};

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [images, setImages] = useState(localGalleryImages);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [failedImages, setFailedImages] = useState(new Set());

  useEffect(() => {
    let active = true;
    const fetchImages = async () => {
      try {
        const data = await getGalleryImages();
        if (active) setImages(mergeGalleryImages(Array.isArray(data) ? data : []));
      } catch (err) {
        if (active) setError(err.response?.data?.message || "The online gallery is temporarily unavailable. Showing local event photographs.");
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchImages();
    AOS.init({ duration: 800, once: true });
    return () => { active = false; };
  }, []);

  const handleImageError = (id) => setFailedImages((previous) => {
    const updated = new Set(previous);
    updated.add(id);
    return updated;
  });

  return (
    <section className="relative py-20 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Title text="Gallery" />
        <div className="mt-6 text-center text-blue-900" role="status">
          {loading ? "Loading online gallery…" : error ? error : `${images.length} gallery photographs`}
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img, index) => {
            const id = img.id || img._id || `gallery-${index}`;
            const imageUrl = getGalleryImageUrl(img);
            const unavailable = !imageUrl || failedImages.has(id);
            return (
              <div key={id} className="h-56 overflow-hidden rounded-lg cursor-pointer" data-aos="zoom-in" onClick={() => !unavailable && setSelectedImage(getGalleryImageUrl(img, true))}>
                {unavailable ? (
                  <div className="h-full flex items-center justify-center bg-blue-50 text-blue-900" role="status">Image unavailable</div>
                ) : (
                  <img src={imageUrl} alt={img.alt || `Gallery photograph ${index + 1}`} className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" loading="lazy" referrerPolicy="no-referrer" onError={() => handleImageError(id)} />
                )}
              </div>
            );
          })}
        </div>

        {selectedImage && (
          <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4" onClick={() => setSelectedImage(null)}>
            <img src={selectedImage} alt="Zoomed gallery photograph" referrerPolicy="no-referrer" className="max-w-[95vw] max-h-[95vh] rounded-xl shadow-2xl object-contain" onClick={(event) => event.stopPropagation()} />
            <button type="button" onClick={() => setSelectedImage(null)} className="absolute top-5 right-5 text-white text-4xl font-light" aria-label="Close image">&times;</button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
