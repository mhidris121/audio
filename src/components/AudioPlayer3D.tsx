'use client';

import { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Sphere, Text } from '@react-three/drei';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Play, Pause, Volume2, VolumeX, RotateCcw, Settings, Maximize2 } from 'lucide-react';
import * as THREE from 'three';
import Howler from 'howler';

interface AudioSource {
  id: string;
  position: [number, number, number];
  title: string;
  isPlaying: boolean;
  volume: number;
  distance: number;
}

interface AudioPlayer3DProps {
  audioUrl?: string;
  title?: string;
  autoPlay?: boolean;
}

function AudioSphere({ source, onUpdate }: { 
  source: AudioSource; 
  onUpdate: (updatedSource: AudioSource) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [isDragging, setIsDragging] = useState(false);
  
  useFrame((state) => {
    if (meshRef.current && !isDragging) {
      // Gentle floating animation
      meshRef.current.position.y = source.position[1] + Math.sin(state.clock.elapsedTime + source.id) * 0.1;
    }
  });

  const handlePointerDown = (event: any) => {
    event.stopPropagation();
    setIsDragging(true);
  };

  const handlePointerMove = (event: any) => {
    if (isDragging && meshRef.current) {
      const newPosition: [number, number, number] = [
        event.point.x,
        event.point.y,
        event.point.z
      ];
      onUpdate({ ...source, position: newPosition });
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <group position={source.position}>
      <Sphere
        ref={meshRef}
        args={[0.3, 32, 32]}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <meshStandardMaterial
          color={source.isPlaying ? '#00ffff' : '#ff00ff'}
          emissive={source.isPlaying ? '#00ffff' : '#ff00ff'}
          emissiveIntensity={source.isPlaying ? 0.3 : 0.1}
        />
      </Sphere>
      <Text
        position={[0, 0.6, 0]}
        fontSize={0.1}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {source.title}
      </Text>
      {source.isPlaying && (
        <mesh position={[0, 0, 0.5]}>
          <ringGeometry args={[0.4, 0.5, 32]} />
          <meshBasicMaterial color="#00ffff" transparent opacity={0.5} />
        </mesh>
      )}
    </group>
  );
}

function AudioScene({ sources, onUpdateSource, listenerPosition }: {
  sources: AudioSource[];
  onUpdateSource: (source: AudioSource) => void;
  listenerPosition: [number, number, number];
}) {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00ffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff00ff" />
      
      {/* Listener position */}
      <mesh position={listenerPosition}>
        <Sphere args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.2} />
      </mesh>
      
      {/* Audio sources */}
      {sources.map((source) => (
        <AudioSphere
          key={source.id}
          source={source}
          onUpdate={onUpdateSource}
        />
      ))}
      
      {/* Grid */}
      <gridHelper args={[20, 20, '#444444', '#222222']} />
      
      <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
    </>
  );
}

export default function AudioPlayer3D({ audioUrl, title = "3D Audio Experience", autoPlay = false }: AudioPlayer3DProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [showControls, setShowControls] = useState(true);
  const [binauralEnabled, setBinauralEnabled] = useState(true);
  const [distanceModel, setDistanceModel] = useState('inverse');
  const [refDistance, setRefDistance] = useState([1]);
  const [maxDistance, setMaxDistance] = useState([10]);
  const [rolloffFactor, setRolloffFactor] = useState([1]);
  
  const [sources, setSources] = useState<AudioSource[]>([]);
  const [audioBuffers, setAudioBuffers] = useState<{ [key: string]: AudioBuffer }>({});
  const [audioSources, setAudioSources] = useState<{ [key: string]: AudioBufferSourceNode }>({});
  const [gainNodes, setGainNodes] = useState<{ [key: string]: GainNode }>({});
  
  // Initialize with default sources if no audioUrl is provided
  useEffect(() => {
    if (!audioUrl) {
      setSources([
        {
          id: '1',
          position: [3, 2, 0],
          title: 'Source 1',
          isPlaying: false,
          volume: 0.8,
          distance: 5,
        },
        {
          id: '2',
          position: [-3, 1, 2],
          title: 'Source 2',
          isPlaying: false,
          volume: 0.6,
          distance: 4,
        },
        {
          id: '3',
          position: [0, 3, -3],
          title: 'Source 3',
          isPlaying: false,
          volume: 0.7,
          distance: 6,
        },
      ]);
    }
  }, [audioUrl]);

  // Load audio file when audioUrl is provided
  useEffect(() => {
    if (audioUrl && audioContextRef.current) {
      loadAudioFile(audioUrl);
    }
  }, [audioUrl]);

  const loadAudioFile = async (url: string) => {
    if (!audioContextRef.current) return;

    try {
      // Show loading state
      setSources(prev => prev.map(s => ({ ...s, isPlaying: false })));
      
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Failed to fetch audio file: ${response.status} ${response.statusText}`);
      }
      
      const arrayBuffer = await response.arrayBuffer();
      const audioBuffer = await audioContextRef.current.decodeAudioData(arrayBuffer);
      
      // Create a single audio source for the main track
      setSources([{
        id: 'main',
        position: [0, 0, 0],
        title: title || 'Main Track',
        isPlaying: false,
        volume: 0.8,
        distance: 1,
      }]);
      
      setAudioBuffers({ main: audioBuffer });
    } catch (error) {
      console.error('Error loading audio file:', error);
      // Reset to demo mode on error
      setSources([
        {
          id: '1',
          position: [3, 2, 0],
          title: 'Demo Source 1',
          isPlaying: false,
          volume: 0.8,
          distance: 5,
        },
        {
          id: '2',
          position: [-3, 1, 2],
          title: 'Demo Source 2',
          isPlaying: false,
          volume: 0.6,
          distance: 4,
        },
        {
          id: '3',
          position: [0, 3, -3],
          title: 'Demo Source 3',
          isPlaying: false,
          volume: 0.7,
          distance: 6,
        },
      ]);
    }
  };

  const [listenerPosition, setListenerPosition] = useState<[number, number, number]>([0, 0, 0]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const listenerRef = useRef<AudioListener | null>(null);
  const pannerNodesRef = useRef<{ [key: string]: PannerNode }>({});

  useEffect(() => {
    // Initialize Web Audio API
    if (typeof window !== 'undefined') {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      audioContextRef.current = new AudioContext();
      listenerRef.current = audioContextRef.current.listener;
      
      // Set up listener position
      if (listenerRef.current) {
        listenerRef.current.positionX.value = listenerPosition[0];
        listenerRef.current.positionY.value = listenerPosition[1];
        listenerRef.current.positionZ.value = listenerPosition[2];
      }
    }

    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  useEffect(() => {
    // Update listener position in Web Audio API
    if (listenerRef.current) {
      listenerRef.current.positionX.value = listenerPosition[0];
      listenerRef.current.positionY.value = listenerPosition[1];
      listenerRef.current.positionZ.value = listenerPosition[2];
    }
  }, [listenerPosition]);

  const updateSource = (updatedSource: AudioSource) => {
    setSources(prev => prev.map(s => s.id === updatedSource.id ? updatedSource : s));
    
    // Update panner node position
    if (pannerNodesRef.current[updatedSource.id]) {
      const panner = pannerNodesRef.current[updatedSource.id];
      panner.positionX.value = updatedSource.position[0];
      panner.positionY.value = updatedSource.position[1];
      panner.positionZ.value = updatedSource.position[2];
    }
  };

  const togglePlay = async () => {
    if (!audioContextRef.current) return;

    if (isPlaying) {
      // Stop all audio sources
      Object.values(audioSources).forEach(source => {
        source.stop();
      });
      setAudioSources({});
      setIsPlaying(false);
      setSources(prev => prev.map(s => ({ ...s, isPlaying: false })));
    } else {
      // Start playing audio
      if (Object.keys(audioBuffers).length > 0) {
        const newAudioSources: { [key: string]: AudioBufferSourceNode } = {};
        const newGainNodes: { [key: string]: GainNode } = {};
        const newPannerNodes: { [key: string]: PannerNode } = {};

        sources.forEach(source => {
          if (audioBuffers[source.id]) {
            const audioSource = audioContextRef.current!.createBufferSource();
            const gainNode = audioContextRef.current!.createGain();
            const pannerNode = audioContextRef.current!.createPanner();

            // Configure panner
            pannerNode.panningModel = 'HRTF';
            pannerNode.distanceModel = distanceModel as any;
            pannerNode.refDistance = refDistance[0];
            pannerNode.maxDistance = maxDistance[0];
            pannerNode.rolloffFactor = rolloffFactor[0];
            pannerNode.coneInnerAngle = 360;
            pannerNode.coneOuterAngle = 0;
            pannerNode.coneOuterGain = 0;

            // Set positions
            pannerNode.positionX.value = source.position[0];
            pannerNode.positionY.value = source.position[1];
            pannerNode.positionZ.value = source.position[2];

            // Connect nodes
            audioSource.buffer = audioBuffers[source.id];
            audioSource.connect(gainNode);
            gainNode.connect(pannerNode);
            pannerNode.connect(audioContextRef.current!.destination);

            // Set volume
            gainNode.gain.value = isMuted ? 0 : source.volume;

            // Start playing
            audioSource.start();

            // Store references
            newAudioSources[source.id] = audioSource;
            newGainNodes[source.id] = gainNode;
            newPannerNodes[source.id] = pannerNode;

            // Handle playback end
            audioSource.onended = () => {
              setIsPlaying(false);
              setSources(prev => prev.map(s => ({ ...s, isPlaying: false })));
            };
          }
        });

        setAudioSources(newAudioSources);
        setGainNodes(newGainNodes);
        pannerNodesRef.current = newPannerNodes;
        setIsPlaying(true);
        setSources(prev => prev.map(s => ({ ...s, isPlaying: true })));
      }
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    // Update volume for all gain nodes
    Object.values(gainNodes).forEach(gainNode => {
      gainNode.gain.value = !isMuted ? 0 : volume;
    });
  };

  // Update volume when volume slider changes
  useEffect(() => {
    if (!isMuted) {
      Object.values(gainNodes).forEach(gainNode => {
        gainNode.gain.value = volume;
      });
    }
  }, [volume, isMuted, gainNodes]);

  const resetPositions = () => {
    if (audioUrl) {
      // Reset to center position for single audio file
      setSources([{
        id: 'main',
        position: [0, 0, 0],
        title: title || 'Main Track',
        isPlaying: isPlaying,
        volume: 0.8,
        distance: 1,
      }]);
      setListenerPosition([0, 0, 0]);
    } else {
      // Reset to default positions for demo mode
      setSources([
        {
          id: '1',
          position: [3, 2, 0],
          title: 'Source 1',
          isPlaying: isPlaying,
          volume: 0.8,
          distance: 5,
        },
        {
          id: '2',
          position: [-3, 1, 2],
          title: 'Source 2',
          isPlaying: isPlaying,
          volume: 0.6,
          distance: 4,
        },
        {
          id: '3',
          position: [0, 3, -3],
          title: 'Source 3',
          isPlaying: isPlaying,
          volume: 0.7,
          distance: 6,
        },
      ]);
      setListenerPosition([0, 0, 0]);
    }
  };

  return (
    <div className="w-full h-screen bg-gradient-to-br from-background via-background to-muted/20 relative">
      {/* 3D Canvas */}
      <div className="absolute inset-0">
        <Canvas camera={{ position: [10, 10, 10], fov: 75 }}>
          <AudioScene
            sources={sources}
            onUpdateSource={updateSource}
            listenerPosition={listenerPosition}
          />
        </Canvas>
      </div>

      {/* Top Controls */}
      <div className="absolute top-4 left-4 right-4 z-10">
        <div className="glass-effect rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-xl font-bold text-white">{title}</h2>
              <Badge variant="secondary" className="bg-neon-cyan/20 text-neon-cyan">
                3D Spatial Audio
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowControls(!showControls)}
                className="text-white hover:text-neon-cyan"
              >
                <Settings className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:text-neon-cyan"
              >
                <Maximize2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Playback Controls */}
      <div className="absolute bottom-4 left-4 right-4 z-10">
        <div className="glass-effect rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Button
                size="lg"
                onClick={togglePlay}
                className="bg-neon-cyan hover:bg-neon-cyan/90 text-black"
              >
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleMute}
                className="text-white hover:text-neon-cyan"
              >
                {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </Button>
              <div className="w-32">
                <Slider
                  value={[isMuted ? 0 : volume]}
                  onValueChange={(value) => setVolume(value[0])}
                  max={1}
                  min={0}
                  step={0.1}
                  className="w-full"
                />
              </div>
              <span className="text-white text-sm">
                {Math.round(volume * 100)}%
              </span>
            </div>
            <Button
              variant="outline"
              onClick={resetPositions}
              className="text-white border-white hover:bg-white hover:text-black"
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset Positions
            </Button>
          </div>

          {/* Advanced Controls */}
          {showControls && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-white/20">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Binaural Audio</label>
                <Switch
                  checked={binauralEnabled}
                  onCheckedChange={setBinauralEnabled}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Distance Model</label>
                <select
                  value={distanceModel}
                  onChange={(e) => setDistanceModel(e.target.value)}
                  className="w-full p-2 rounded bg-black/20 text-white border border-white/20"
                >
                  <option value="inverse">Inverse</option>
                  <option value="linear">Linear</option>
                  <option value="exponential">Exponential</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white">
                  Ref Distance: {refDistance[0]}
                </label>
                <Slider
                  value={refDistance}
                  onValueChange={setRefDistance}
                  max={10}
                  min={0.1}
                  step={0.1}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white">
                  Max Distance: {maxDistance[0]}
                </label>
                <Slider
                  value={maxDistance}
                  onValueChange={setMaxDistance}
                  max={50}
                  min={1}
                  step={1}
                  className="w-full"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Instructions */}
      <div className="absolute top-20 left-4 z-10">
        <Card className="glass-effect border-neon-cyan/20 w-64">
          <CardHeader>
            <CardTitle className="text-neon-cyan text-sm">Instructions</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-white/80 space-y-1">
            <p>• Drag spheres to move audio sources</p>
            <p>• Scroll to zoom in/out</p>
            <p>• Right-click + drag to rotate view</p>
            <p>• Middle-click + drag to pan</p>
            <p>• White sphere = listener position</p>
          </CardContent>
        </Card>
      </div>

      {/* Audio Source Info */}
      <div className="absolute top-20 right-4 z-10">
        <Card className="glass-effect border-neon-magenta/20 w-64">
          <CardHeader>
            <CardTitle className="text-neon-magenta text-sm">Audio Sources</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-white/80 space-y-2">
            {sources.map((source) => (
              <div key={source.id} className="flex items-center justify-between">
                <span>{source.title}</span>
                <div className="flex items-center space-x-1">
                  <div className={`w-2 h-2 rounded-full ${source.isPlaying ? 'bg-green-400' : 'bg-gray-400'}`}></div>
                  <span>{Math.round(source.volume * 100)}%</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}