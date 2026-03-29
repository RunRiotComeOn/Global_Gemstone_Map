import React, { useEffect, useRef, useState, useCallback } from 'react';
import Globe, { GlobeMethods } from 'react-globe.gl';
import * as THREE from 'three';
import { Gemstone, GemstoneOrigin, gemstones } from '../data/gemstones';
import { useLanguage } from '../contexts/LanguageContext';
import { originTranslations } from '../data/translations';

interface GemstoneMapProps {
  selectedGemstoneId: string | null;
  selectedOriginId: string | null;
  onOriginSelect: (origin: GemstoneOrigin) => void;
  filteredOrigins: GemstoneOrigin[];
}

export default function GemstoneMap({ selectedGemstoneId, selectedOriginId, onOriginSelect, filteredOrigins }: GemstoneMapProps) {
  const { language } = useLanguage();
  const globeRef = useRef<GlobeMethods | undefined>(undefined);
  const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });
  
  const isHoveringGlobeRef = useRef(false);
  const isHoveringGemRef = useRef(false);

  const updateAutoRotate = useCallback(() => {
    if (globeRef.current) {
      const controls = globeRef.current.controls();
      if (controls) {
        if (selectedOriginId) {
          controls.autoRotate = false;
        } else {
          const isHovered = isHoveringGlobeRef.current || isHoveringGemRef.current;
          controls.autoRotate = !isHovered;
          controls.autoRotateSpeed = 0.5;
        }
      }
    }
  }, [selectedOriginId]);

  useEffect(() => {
    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const initInterval = setInterval(() => {
      if (globeRef.current && globeRef.current.controls()) {
        updateAutoRotate();
        clearInterval(initInterval);
      }
    }, 100);
    return () => clearInterval(initInterval);
  }, [updateAutoRotate]);

  useEffect(() => {
    if (globeRef.current && selectedOriginId) {
      const origin = filteredOrigins.find(o => o.id === selectedOriginId);
      if (origin) {
        globeRef.current.pointOfView({ lat: origin.lat, lng: origin.lng, altitude: 1.5 }, 1000);
      }
    }
    updateAutoRotate();
  }, [selectedOriginId, filteredOrigins, updateAutoRotate]);

  // Prepare data for the globe
  const pointsData = filteredOrigins.map(origin => {
    const gem = gemstones.find(g => g.id === origin.gemstoneId);
    const isSelectedGem = selectedGemstoneId === origin.gemstoneId;
    const isSelectedOrigin = selectedOriginId === origin.id;
    
    // Determine visibility and styling based on selection
    let opacity = 0.7;
    let radius = 0.6;
    
    if (selectedGemstoneId) {
      if (isSelectedGem) {
        opacity = 1;
        radius = isSelectedOrigin ? 1.5 : 1.0;
      } else {
        opacity = 0.15;
        radius = 0.3;
      }
    }

    return {
      ...origin,
      color: gem?.id === 'opal' ? '#FFA07A' : (gem?.color || '#ffffff'), // Fallback to solid color for globe points
      opacity,
      radius,
      gemName: language === 'zh' ? gem?.name : gem?.englishName,
      displayLocationName: language === 'zh' ? origin.locationName : (originTranslations[origin.id]?.locationNameEn || origin.locationName)
    };
  });

  const ringsData = pointsData.filter(p => p.opacity > 0.5).map(p => ({
    lat: p.lat,
    lng: p.lng,
    color: p.color,
    maxR: p.radius * 6,
    propagationSpeed: 2,
    repeatPeriod: 1000
  }));

  // Reusable geometry for 3D gem markers
  const gemGeometry = new THREE.OctahedronGeometry(1, 0);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!globeRef.current) return;
    
    // Get coordinates relative to the container
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Check if hovering over the globe sphere
    const coords = globeRef.current.toGlobeCoords(x, y);
    isHoveringGlobeRef.current = coords !== null;
    updateAutoRotate();
  }, [updateAutoRotate]);

  return (
    <div 
      className="absolute inset-0 z-0"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        isHoveringGlobeRef.current = false;
        isHoveringGemRef.current = false;
        updateAutoRotate();
      }}
    >
      <Globe
        ref={globeRef}
        width={dimensions.width}
        height={dimensions.height}
        // Using earth-night for clear continent outlines via city lights
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
        
        // 3D Objects for markers
        customLayerData={pointsData}
        customThreeObject={(d: any) => {
          const isOpal = d.gemstoneId === 'opal';
          const material = new THREE.MeshPhysicalMaterial({
            color: isOpal ? '#ffffff' : d.color,
            transparent: true,
            opacity: d.opacity,
            roughness: isOpal ? 0.0 : 0.1,
            metalness: isOpal ? 0.1 : 0.3,
            transmission: isOpal ? 0.9 : 0.5,
            emissive: isOpal ? '#ffffff' : d.color,
            emissiveIntensity: d.opacity > 0.5 ? (isOpal ? 0.1 : 0.8) : 0.2,
            iridescence: isOpal ? 1.0 : 0.0,
            iridescenceIOR: isOpal ? 1.5 : 1.0,
            iridescenceThicknessRange: isOpal ? [100, 400] : [100, 400]
          });
          const mesh = new THREE.Mesh(gemGeometry, material);
          const scale = d.radius * 1.5;
          mesh.scale.set(scale, scale, scale);
          return mesh;
        }}
        customThreeObjectUpdate={(obj, d: any) => {
          Object.assign(obj.position, globeRef.current?.getCoords(d.lat, d.lng, 0.02));
        }}
        
        // Rings for glowing effect
        ringsData={ringsData}
        ringLat="lat"
        ringLng="lng"
        ringColor={(d: any) => {
          if (d.gemstoneId === 'opal') {
            return (t: number) => {
              // Create a rainbow effect based on time t (0 to 1)
              const hue = (t * 360) % 360;
              return `hsl(${hue}, 100%, 70%)`;
            };
          }
          return d.color;
        }}
        ringMaxRadius="maxR"
        ringPropagationSpeed="propagationSpeed"
        ringRepeatPeriod="repeatPeriod"

        // Interaction
        onCustomLayerHover={(obj) => {
          isHoveringGemRef.current = obj !== null;
          updateAutoRotate();
        }}
        onCustomLayerClick={(point) => onOriginSelect(point as GemstoneOrigin)}
        customLayerLabel={(d: any) => `
          <div class="bg-black/80 backdrop-blur-sm text-white px-3 py-2 rounded border border-white/20 font-sans text-sm">
            <div class="font-bold mb-1" style="color: ${d.color}">${d.gemName}</div>
            <div>${d.displayLocationName}</div>
          </div>
        `}
      />
    </div>
  );
}
