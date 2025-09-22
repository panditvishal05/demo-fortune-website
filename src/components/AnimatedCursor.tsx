import { useEffect, useState } from 'react';

const AnimatedCursor = () => {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorColor, setCursorColor] = useState('hsl(45, 100%, 30%)'); // default dark golden

  useEffect(() => {
    const updateCursorPosition = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('button, a, input, textarea, select, [role="button"]');
      setIsHovering(!!isInteractive);
    };

    const handleBackgroundCheck = () => {
      // check background color of body
      const bodyBg = window.getComputedStyle(document.body).backgroundColor;
      // simple check: if light background → use dark golden, else white
      const rgb = bodyBg.match(/\d+/g)?.map(Number);
      if (rgb) {
        const brightness = (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000;
        if (brightness > 150) {
          setCursorColor('hsl(45, 100%, 30%)'); // light background → dark golden
        } else {
          setCursorColor('white'); // dark background → white
        }
      }
    };

    handleBackgroundCheck(); // initial check

    document.addEventListener('mousemove', updateCursorPosition);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('resize', handleBackgroundCheck); // optional: check on resize

    return () => {
      document.removeEventListener('mousemove', updateCursorPosition);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('resize', handleBackgroundCheck);
    };
  }, []);

  return (
    <>
      {/* Main cursor dot (adaptive color) */}
      <div
        className={`fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] transition-all duration-150 ${
          isClicking ? 'scale-75' : isHovering ? 'scale-150' : 'scale-100'
        }`}
        style={{
          transform: `translate(${cursorPosition.x - 4}px, ${cursorPosition.y - 4}px)`,
          background: cursorColor,
        }}
      />

      {/* Trailing circle (dark golden border) */}
      <div
        className={`fixed top-0 left-0 w-8 h-8 border-2 rounded-full pointer-events-none z-[9998] transition-all duration-300 ease-out ${
          isClicking ? 'scale-50 border-accent' : isHovering ? 'scale-125' : 'scale-100'
        }`}
        style={{
          transform: `translate(${cursorPosition.x - 16}px, ${cursorPosition.y - 16}px)`,
          borderColor: 'hsl(45, 100%, 30%)',
        }}
      />

      {/* Outer glow effect (dark golden) */}
      <div
        className={`fixed top-0 left-0 w-12 h-12 rounded-full pointer-events-none z-[9997] transition-all duration-500 ease-out blur-sm ${
          isHovering ? 'scale-150' : 'scale-100'
        }`}
        style={{
          transform: `translate(${cursorPosition.x - 24}px, ${cursorPosition.y - 24}px)`,
          background: isHovering
            ? 'hsla(45, 100%, 30%, 0.5)'
            : 'hsla(45, 100%, 30%, 0.3)',
        }}
      />
    </>
  );
};

export default AnimatedCursor;

// import { useEffect, useState } from 'react';

// const AnimatedCursor = () => {
//   const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
//   const [isHovering, setIsHovering] = useState(false);
//   const [isClicking, setIsClicking] = useState(false);

//   useEffect(() => {
//     const updateCursorPosition = (e: MouseEvent) => {
//       setCursorPosition({ x: e.clientX, y: e.clientY });
//     };

//     const handleMouseDown = () => setIsClicking(true);
//     const handleMouseUp = () => setIsClicking(false);

//     const handleMouseOver = (e: MouseEvent) => {
//       const target = e.target as HTMLElement;
//       const isInteractive = target.closest('button, a, input, textarea, select, [role="button"]');
//       setIsHovering(!!isInteractive);
//     };

//     document.addEventListener('mousemove', updateCursorPosition);
//     document.addEventListener('mousedown', handleMouseDown);
//     document.addEventListener('mouseup', handleMouseUp);
//     document.addEventListener('mouseover', handleMouseOver);

//     return () => {
//       document.removeEventListener('mousemove', updateCursorPosition);
//       document.removeEventListener('mousedown', handleMouseDown);
//       document.removeEventListener('mouseup', handleMouseUp);
//       document.removeEventListener('mouseover', handleMouseOver);
//     };
//   }, []);

//   return (
//     <>
//       <div
//         className={`fixed top-0 left-0 w-2 h-2 bg-slate-800 rounded-full pointer-events-none z-[9999] transition-all duration-200 ${
//           isClicking ? 'scale-75' : isHovering ? 'scale-125' : 'scale-100'
//         }`}
//         style={{
//           transform: `translate(${cursorPosition.x - 4}px, ${cursorPosition.y - 4}px)`,
//         }}
//       />
//       <div
//         className={`fixed top-0 left-0 w-8 h-8 border border-slate-400 rounded-full pointer-events-none z-[9998] transition-all duration-300 ${
//           isClicking ? 'scale-50' : isHovering ? 'scale-150 border-blue-500' : 'scale-100'
//         }`}
//         style={{
//           transform: `translate(${cursorPosition.x - 16}px, ${cursorPosition.y - 16}px)`,
//         }}
//       />
//     </>
//   );
// };

// export default AnimatedCursor;