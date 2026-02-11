"use client";

import { useState, useEffect } from "react";
import { Post } from "@/schemas/PostSchema";
import { AdvancedMarker, APIProvider, InfoWindow, Map, Pin, useMap } from "@vis.gl/react-google-maps";
import Image from "next/image";
import { formatDate } from "@/lib/date";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

function HeatmapLayer({ posts, enabled }: { posts?: Post[]; enabled: boolean }) {
  const map = useMap();

  useEffect(() => {
    if (!map || !posts || !enabled) return;

    // Load the visualization library
    const google = window.google;
    if (!google?.maps?.visualization) {
      return;
    }

    const heatmapData = posts.map(post =>
      new google.maps.LatLng(
        post.location.coordinates.latitude,
        post.location.coordinates.longitude
      )
    );

    const heatmap = new google.maps.visualization.HeatmapLayer({
      data: heatmapData,
      radius: 30,
      opacity: 0.6,
    });

    heatmap.setMap(map);

    return () => {
      heatmap.setMap(null);
    };
  }, [map, posts, enabled]);

  return null;
}

export default function PostsMap({ posts }: { posts?: Post[] }) {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [showHeatmap, setShowHeatmap] = useState(false);

  return (
    <APIProvider
      apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string}
      libraries={['visualization']}
    >
      <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 p-3 flex items-center gap-3 transition-all hover:shadow-xl w-fit mb-4">
        <Switch
          id="heatmap-toggle"
          checked={showHeatmap}
          onCheckedChange={setShowHeatmap}
        />
        <Label htmlFor="heatmap-toggle" className="cursor-pointer text-sm font-medium text-gray-700">
          Heatmap View
        </Label>
      </div>
      <div className="w-full h-175 rounded-lg shadow-lg border border-gray-200 overflow-hidden relative">
        <Map
          defaultZoom={16}
          defaultCenter={{ lat: 14.306943, lng: 121.047623 }}
          mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID}
          gestureHandling={'greedy'}
        >
          <HeatmapLayer posts={posts} enabled={showHeatmap} />

          {!showHeatmap && posts?.map((post) => (
            <AdvancedMarker
              key={post.id}
              position={{ lat: post.location.coordinates.latitude, lng: post.location.coordinates.longitude }}
              onClick={() => setSelectedPost(post)}
            >
              <Pin />
            </AdvancedMarker>
          ))}

          {selectedPost && (
            <InfoWindow
              position={{ lat: selectedPost.location.coordinates.latitude, lng: selectedPost.location.coordinates.longitude }}
              onCloseClick={() => setSelectedPost(null)}
              headerDisabled={true}
              maxWidth={320}
            >
              <div className="max-w-xs pl-1 py-1">
                <button
                  onClick={() => setSelectedPost(null)}
                  className="absolute top-2 right-2 z-10 bg-black/50 hover:bg-black/70 text-white w-7 h-7 flex items-center justify-center rounded-full transition-colors backdrop-blur-sm"
                  aria-label="Close"
                >
                  <span className="block text-lg">&times;</span>
                </button>
                {selectedPost.images && selectedPost.images.length > 0 && (
                  <div className="flex gap-2 mb-2 overflow-x-auto">
                    <div className="w-full shrink-0">
                      <Image
                        src={typeof selectedPost.images[0].uri === 'string' ? selectedPost.images[0].uri : ''}
                        alt={selectedPost?.title || "Image"}
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto rounded"
                        style={{ width: '100%', height: 'auto' }} // This preserves the natural ratio
                      />
                    </div>
                  </div>
                )}
                <h3 className="font-semibold text-lg mb-2">{selectedPost.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{selectedPost.description}</p>
                <div className="text-xs text-gray-500 space-y-1">
                  <p><strong>Location:</strong> {selectedPost.location.address}</p>
                  <p><strong>Author:</strong> {selectedPost.authorName}</p>
                  <p><strong>Posted:</strong> {formatDate(selectedPost.createdAt)}</p>
                </div>
              </div>
            </InfoWindow>
          )}
        </Map>
      </div>
    </APIProvider>
  )
}