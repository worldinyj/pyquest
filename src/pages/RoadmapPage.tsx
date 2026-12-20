import { useNavigate } from 'react-router-dom';
import { useProgressStore } from '@/features/progress/progressStore';
import { RoadmapGrid } from '@/features/roadmap/RoadmapGrid';

export function RoadmapPage() {
  const navigate = useNavigate();
  const progress = useProgressStore((s) => s.progress);

  return (
    <RoadmapGrid
      progress={progress}
      onSelectDay={(day) => navigate(`/lesson/${day}`)}
    />
  );
}
