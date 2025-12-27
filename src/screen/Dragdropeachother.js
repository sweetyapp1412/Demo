import React, { useState } from 'react';
import { View, Image, PanResponder } from 'react-native';

const DraggableResizableBox = ({ initialX, initialY, onStartDrag }) => {
  const [layout, setLayout] = useState({ x: initialX, y: initialY, width: 120, height: 120 });
  const [cursorStyle, setCursorStyle] = useState('auto');

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderGrant: () => {
      onStartDrag();
    },
    onPanResponderMove: (evt, gestureState) => {
      const { dx, dy } = gestureState;
      setLayout((prevLayout) => ({
        ...prevLayout,
        x: prevLayout.x + dx,
        y: prevLayout.y + dy,
      }));
    },
  });

  const handleResize = (newWidth, newHeight) => {
    const sensitivity = 0.5;

    setLayout((prevLayout) => ({
      ...prevLayout,
      width: Math.max(newWidth, sensitivity),
      height: Math.max(newHeight, sensitivity),
    }));
  };

  const handleResizeStart = () => {
    setCursorStyle('se-resize');
  };

  const handleResizeEnd = () => {
    setCursorStyle('auto');
  };

  return (
    <View
      style={{
        position: 'absolute',
        left: layout.x,
        top: layout.y,
      }}
      {...panResponder.panHandlers}
    >
      <Image
        source={{ uri: 'https://via.placeholder.com/150' }} // Replace with your image URL or local asset
        style={{
          width: layout.width,
          height: layout.height,
          backgroundColor: 'lightblue',
          borderWidth: 1,
          borderColor: 'blue',
          cursor: cursorStyle,
        }}
      />
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: 20,
          height: 20,
          backgroundColor: 'blue',
          cursor: cursorStyle,
        }}
        onStartShouldSetResponder={() => true}
        onResponderGrant={handleResizeStart}
        onResponderRelease={handleResizeEnd}
        onResponderMove={(evt) => {
          const newWidth = evt.nativeEvent.pageX - layout.x;
          const newHeight = evt.nativeEvent.pageY - layout.y;
          handleResize(newWidth, newHeight);
        }}
      />
    </View>
  );
};

const App = () => {
  const [boxes, setBoxes] = useState([
    { id: 1, x: 50, y: 50 },
    { id: 2, x: 100, y: 100 },
    { id: 3, x: 200, y: 200 },
  ]);

  const bringToFront = (index) => {
    setBoxes((prevBoxes) => {
      const boxToMove = prevBoxes.splice(index, 1)[0];
      return [...prevBoxes, boxToMove];
    });
  };

  return (
    <View style={{ flex: 1 }}>
      {boxes.map((box, index) => (
        <DraggableResizableBox
          key={box.id}
          initialX={box.x}
          initialY={box.y}
          onStartDrag={() => bringToFront(index)}
        />
      ))}
    </View>
  );
};

export default App;