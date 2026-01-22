import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_BASE_URL + import.meta.env.VITE_API_SLIDER_URL;

function useSliders() {
  const [sliders, setSliders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSliders = async () => {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Failed to fetch sliders");

        const data = await res.json();

        // API returns array directly
        if (Array.isArray(data)) {
          // Process each slider to ensure proper URL structure
          const processedSliders = data.map(slider => {
            // Create a clean slider object
            const processed = {
              id: slider.id,
              mediaType: slider.media_type, // 'image' or 'video'
              subtext: slider.subtext || '',
              title: slider.title || '',
              subtitle: slider.subtitle || '',
            };

            // Handle image type
            if (slider.media_type === 'image') {
              processed.imageUrl = slider.img || slider.url;
              processed.url = slider.img || slider.url;
            } 
            // Handle video type
            else if (slider.media_type === 'video') {
              processed.videoUrl = slider.video_url || slider.url;
              processed.url = slider.video_url || slider.url;
              processed.thumbnail = slider.thumbnail || '';
              processed.cloudinaryId = slider.cloudinary_id || '';
            }

            return processed;
          });

          setSliders(processedSliders);
        } else if (data.sliders) {
          setSliders(data.sliders);
        } else {
          setError("Invalid API response");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSliders();
  }, []);

  return { sliders, loading, error };
}

// Example usage component to demonstrate how to use the hook
function SliderExample() {
  const { sliders, loading, error } = useSliders();

  if (loading) return <div>Loading sliders...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Sliders ({sliders.length})</h2>
      <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
        {sliders.map((slider) => (
          <div key={slider.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px' }}>
            {/* Display badge for media type */}
            <span style={{
              display: 'inline-block',
              padding: '4px 12px',
              borderRadius: '15px',
              fontSize: '12px',
              fontWeight: '600',
              marginBottom: '10px',
              background: slider.mediaType === 'video' ? '#2196F3' : '#4CAF50',
              color: 'white',
              textTransform: 'uppercase'
            }}>
              {slider.mediaType}
            </span>

            {/* Display media */}
            {slider.mediaType === 'image' && (
              <img 
                src={slider.imageUrl} 
                alt={slider.title || `Slider ${slider.id}`}
                style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px' }}
              />
            )}

            {slider.mediaType === 'video' && (
              <div style={{ position: 'relative' }}>
                <video 
                  controls 
                  poster={slider.thumbnail}
                  style={{ width: '100%', height: '200px', borderRadius: '4px', background: '#000' }}
                >
                  <source src={slider.videoUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            )}

            {/* Display text content */}
            <div style={{ marginTop: '15px' }}>
              {slider.subtext && (
                <p style={{ margin: '0 0 8px 0', fontSize: '14px', fontStyle: 'italic', color: '#666' }}>
                  {slider.subtext}
                </p>
              )}
              {slider.title && (
                <h3 style={{ margin: '0 0 8px 0', fontSize: '20px', fontWeight: '600' }}>
                  {slider.title}
                </h3>
              )}
              {slider.subtitle && (
                <h5 style={{ margin: '0', fontSize: '16px', fontWeight: '500', color: '#777' }}>
                  {slider.subtitle}
                </h5>
              )}
            </div>

            {/* Debug info */}
            <details style={{ marginTop: '10px', fontSize: '12px', color: '#999' }}>
              <summary style={{ cursor: 'pointer' }}>Debug Info</summary>
              <pre style={{ background: '#f5f5f5', padding: '10px', borderRadius: '4px', overflow: 'auto' }}>
                {JSON.stringify(slider, null, 2)}
              </pre>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
}

export default useSliders;
export { SliderExample };