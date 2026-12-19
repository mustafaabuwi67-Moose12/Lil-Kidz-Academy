/** Shapes content. Shape facts (sides, corners) live in render/shapes.jsx (SHAPES). */
export const SHAPE_SETS = {
  basic: { label: 'Circle, square, triangle, rectangle', shapes: ['circle', 'square', 'triangle', 'rectangle'] },
  more: { label: 'Add oval, diamond, star and heart', shapes: ['circle', 'square', 'triangle', 'rectangle', 'oval', 'diamond', 'star', 'heart'] },
  all: { label: 'All 10 shapes (adds pentagon and hexagon)', shapes: ['circle', 'square', 'triangle', 'rectangle', 'oval', 'diamond', 'star', 'heart', 'pentagon', 'hexagon'] },
}

/** Shapes with straight sides, used for counting sides and corners (no curves, no "fun" shapes). */
export const POLYGONS = ['triangle', 'square', 'rectangle', 'diamond', 'pentagon', 'hexagon']

export const ACTIVITIES = {
  'trace-shapes': { label: 'Trace the shapes', note: 'A model of each shape, its name, then dotted shapes to trace.', title: 'Trace the Shapes', subtitle: 'Say the name. Trace each shape.' },
  'find-color': { label: 'Find and color', note: 'Color every shape of one kind, then count them.', title: 'Find and Color', subtitle: 'Color every one you find. Then count them.' },
  'name-shapes': { label: 'Circle the name', note: 'Look at the shape and circle its name.', title: 'Name the Shape', subtitle: 'Look at the shape. Circle its name.' },
  'sides-corners': { label: 'Count sides and corners', note: 'Count the straight sides and the corners of each shape.', title: 'Sides and Corners', subtitle: 'Count the sides. Count the corners. Write the numbers.' },
}
