# How to cache shapes to reduce draw time for complex shapes

```javascript
import { Stage, Layer, Circle, Text, Group } from 'react-konva';
import { useEffect, useRef, useState } from 'react';
import Konva from 'konva';

const App = () => {
  const [circles, setCircles] = useState([]);
  const [isCached, setIsCached] = useState(false);
  const fpsTextRef = useRef(null);
  const groupRef = useRef(null);

  useEffect(() => {
    // Add initial circles
    addCircles(5000);

    // Setup animation
    const anim = new Konva.Animation((frame) => {
      if (groupRef.current) {
        groupRef.current.rotation(frame.time * 0.05);
      }
      
      // Update FPS counter
      fpsTextRef.current.text('FPS: ' + frame.frameRate.toFixed(1));
    }, fpsTextRef.current.getLayer());

    anim.start();
    return () => anim.stop();
  }, []);

  // Toggle caching
  useEffect(() => {
    if (groupRef.current) {
      if (isCached) {
        groupRef.current.cache();
      } else {
        groupRef.current.clearCache();
      }
    }
  }, [isCached]);

  // Add circles
  const addCircles = (count) => {
    const newCircles = [];
    const radius = 300;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.random() * radius;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;

      newCircles.push({
        id: circles.length + i,
        x,
        y,
        radius: 5 + Math.random() * 10,
        fill: Konva.Util.getRandomColor(),
        shadowColor: 'black',
        shadowBlur: 10,
        shadowOpacity: 0.5,
        shadowOffset: { x: 2, y: 2 },
        listening: false
      });
    }

    setCircles(prev => [...prev, ...newCircles]);
  };

  return (
    <>
      <Stage 
        width={window.innerWidth} 
        height={window.innerHeight}
        onClick={() => addCircles(1000)}
      >
        <Layer>
          <Group
            ref={groupRef}
            x={window.innerWidth / 2}
            y={window.innerHeight / 2}
          >
            {circles.map((circle) => (
              <Circle
                key={circle.id}
                {...circle}
              />
            ))}
          </Group>

          <Text
            ref={fpsTextRef}
            x={10}
            y={10}
            text="FPS: 0"
            fontSize={16}
            fill="white"
            shadowColor="black"
            shadowBlur={5}
            shadowOffset={{ x: 1, y: 1 }}
          />

          <Text
            x={10}
            y={40}
            text={`Circles: ${circles.length}`}
            fontSize={16}
            fill="white"
            shadowColor="black"
            shadowBlur={5}
            shadowOffset={{ x: 1, y: 1 }}
          />
        </Layer>
      </Stage>

      <div style={{ position: 'absolute', top: '70px', left: '10px', zIndex: 100 }}>
        <input
          type="checkbox"
          id="cache-toggle"
          checked={isCached}
          onChange={(e) => setIsCached(e.target.checked)}
        />
        <label
          htmlFor="cache-toggle"
          style={{
            color: 'white',
            textShadow: '0 0 5px black',
            marginLeft: '10px'
          }}
        >
          Enable Caching
        </label>
      </div>
    </>
  );
};

export default App;

```