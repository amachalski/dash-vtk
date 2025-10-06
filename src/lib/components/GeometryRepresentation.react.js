import React from 'react';
import PropTypes from 'prop-types';
import { GeometryRepresentation as VtkItem } from '../AsyncReactVTK';

/**
 * GeometryRepresentation is responsible to convert a vtkPolyData into rendering
 * It takes the following set of properties:
 *   - actor: Properties to assign to the vtkActor
 *     - visibility: 0 (hidden) or 1 (visible)
 *     - position: [x, y, z] array
 *     - orientation: [x, y, z] rotation in degrees
 *     - scale: [x, y, z] array
 *     - origin: [x, y, z] array
 *   - mapper: Properties to assign to the vtkMapper
 *   - property: Properties to assign to the vtkProperty (actor.getProperty())
 *   - colorMapPreset: Name of the preset to use for controlling the color mapping
 *   - colorDataRange: Range to use for the color scale
 */
export default function GeometryRepresentation(props) {
  const { actor, ...otherProps } = props;
  
  // Merge default actor properties with user-provided ones
  const actorProps = {
    visibility: 1,  // default visible
    position: [0, 0, 0],  // default position
    orientation: [0, 0, 0],  // default rotation (in degrees)
    scale: [1, 1, 1],  // default scale
    origin: [0, 0, 0],  // default origin
    ...actor,  // user overrides
  };

  return (
    <React.Suspense fallback={null}>
      <VtkItem actor={actorProps} {...otherProps} />
    </React.Suspense>
  );
}

GeometryRepresentation.defaultProps = {
  colorMapPreset: 'erdc_rainbow_bright',
  colorDataRange: [0, 1],
  showCubeAxes: false,
  showScalarBar: false,
  scalarBarTitle: '',
  actor: {},
};

GeometryRepresentation.propTypes = {
  /**
   * The ID used to identify this component.
   */
  id: PropTypes.string,
  
  /**
   * Properties to set to the actor.
   * Supports:
   *   - visibility: 0 (hidden) or 1 (visible) - default: 1
   *   - position: [x, y, z] array - default: [0, 0, 0]
   *   - orientation: [x, y, z] rotation in degrees - default: [0, 0, 0]
   *   - scale: [x, y, z] array - default: [1, 1, 1]
   *   - origin: [x, y, z] array - default: [0, 0, 0]
   *   - pickable: 0 or 1 - default: 1
   *   - dragable: 0 or 1 - default: 1
   */
  actor: PropTypes.object,
  
  /**
   * Properties to set to the mapper
   */
  mapper: PropTypes.object,
  
  /**
   * Properties to set to the actor.property
   */
  property: PropTypes.object,
  
  /**
   * Preset name for the lookup table color map
   */
  colorMapPreset: PropTypes.string,
  
  /**
   * Data range use for the colorMap
   */
  colorDataRange: PropTypes.arrayOf(PropTypes.number),
  
  /**
   * Show/Hide Cube Axes for the given representation
   */
  showCubeAxes: PropTypes.bool,
  
  /**
   * Configure cube Axes style by overriding the set of properties defined
   * https://github.com/Kitware/vtk-js/blob/HEAD/Sources/Rendering/Core/CubeAxesActor/index.js#L703-L719
   */
  cubeAxesStyle: PropTypes.object,
  
  /**
   * Show hide scalar bar for that representation
   */
  showScalarBar: PropTypes.bool,
  
  /**
   * Use given string as title for scalar bar. By default it is empty (no title).
   */
  scalarBarTitle: PropTypes.string,
  
  /**
   * Configure scalar bar style by overriding the set of properties defined
   * https://github.com/Kitware/vtk-js/blob/master/Sources/Rendering/Core/ScalarBarActor/index.js#L776-L796
   */
  scalarBarStyle: PropTypes.object,
  
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
};