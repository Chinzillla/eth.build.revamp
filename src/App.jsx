import React, { useState } from 'react';
import { Stage, Layer, Group, Rect, Text, Arrow } from 'react-konva';

export default function App() {
  const [boxes, setBoxes] = useState([
    { id: 1, x: 50, y: 50, label: 'Box 1' },
  ]);

  const handleDragEnd = (e, id) => {
    const { x, y } = e.target.position();
    setBoxes(boxes.map(b => b.id === id ? { ...b, x, y } : b));
  };

  return (
    <Stage width={window.innerWidth} height={window.innerHeight}>
      <Layer>
        {boxes.map(b => (
          <Group
            key={b.id}
            x={b.x}
            y={b.y}
            draggable
            onDragEnd={e => handleDragEnd(e, b.id)}
          >
            <Rect
              width={120}
              height={60}
              fill="#8b2727ff"
              stroke="#912424ff"
              strokeWidth={2}
              cornerRadius={8}
            />
            <Text
              text={b.label}
              fontSize={16}
              fill="#333"
              x={10}
              y={20}
            />
          </Group>
        ))}
        {/* Example of a connection arrow */}
        {boxes.length > 1 && (
          <Arrow
            points={[
              boxes[0].x + 120, boxes[0].y + 30,
              boxes[1].x, boxes[1].y + 30
            ]}
            pointerLength={10}
            pointerWidth={10}
            stroke="#111111ff"
          />
        )}
      </Layer>
    </Stage>
  );
}
