import React from 'react';
import Spline from '@splinetool/react-spline';

interface SplineSceneProps {
  sceneUrl: string;
}

const SplineScene: React.FC<SplineSceneProps> = ({ sceneUrl }) => {
  return (
    <div style={{ width: '100%', height: '500px' }}>
      <Spline scene={sceneUrl} />
    </div>
  );
};

export default SplineScene;