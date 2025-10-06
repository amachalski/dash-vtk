# AUTO GENERATED FILE - DO NOT EDIT

export vtk_geometryrepresentation

"""
    vtk_geometryrepresentation(;kwargs...)
    vtk_geometryrepresentation(children::Any;kwargs...)
    vtk_geometryrepresentation(children_maker::Function;kwargs...)


A GeometryRepresentation component.
GeometryRepresentation is responsible to convert a vtkPolyData into rendering
It takes the following set of properties:
  - actor: Properties to assign to the vtkActor
    - visibility: 0 (hidden) or 1 (visible)
    - position: [x, y, z] array
    - orientation: [x, y, z] rotation in degrees
    - scale: [x, y, z] array
    - origin: [x, y, z] array
  - mapper: Properties to assign to the vtkMapper
  - property: Properties to assign to the vtkProperty (actor.getProperty())
  - colorMapPreset: Name of the preset to use for controlling the color mapping
  - colorDataRange: Range to use for the color scale
Keyword arguments:
- `children` (Array of a list of or a singular dash component, string or numbers | a list of or a singular dash component, string or number; optional)
- `id` (String; optional): The ID used to identify this component.
- `actor` (Dict; optional): Properties to set to the actor.
Supports:
  - visibility: 0 (hidden) or 1 (visible) - default: 1
  - position: [x, y, z] array - default: [0, 0, 0]
  - orientation: [x, y, z] rotation in degrees - default: [0, 0, 0]
  - scale: [x, y, z] array - default: [1, 1, 1]
  - origin: [x, y, z] array - default: [0, 0, 0]
  - pickable: 0 or 1 - default: 1
  - dragable: 0 or 1 - default: 1
- `colorDataRange` (Array of Reals; optional): Data range use for the colorMap
- `colorMapPreset` (String; optional): Preset name for the lookup table color map
- `cubeAxesStyle` (Dict; optional): Configure cube Axes style by overriding the set of properties defined
https://github.com/Kitware/vtk-js/blob/HEAD/Sources/Rendering/Core/CubeAxesActor/index.js#L703-L719
- `mapper` (Dict; optional): Properties to set to the mapper
- `property` (Dict; optional): Properties to set to the actor.property
- `scalarBarStyle` (Dict; optional): Configure scalar bar style by overriding the set of properties defined
https://github.com/Kitware/vtk-js/blob/master/Sources/Rendering/Core/ScalarBarActor/index.js#L776-L796
- `scalarBarTitle` (String; optional): Use given string as title for scalar bar. By default it is empty (no title).
- `showCubeAxes` (Bool; optional): Show/Hide Cube Axes for the given representation
- `showScalarBar` (Bool; optional): Show hide scalar bar for that representation
"""
function vtk_geometryrepresentation(; kwargs...)
        available_props = Symbol[:children, :id, :actor, :colorDataRange, :colorMapPreset, :cubeAxesStyle, :mapper, :property, :scalarBarStyle, :scalarBarTitle, :showCubeAxes, :showScalarBar]
        wild_props = Symbol[]
        return Component("vtk_geometryrepresentation", "GeometryRepresentation", "dash_vtk", available_props, wild_props; kwargs...)
end

vtk_geometryrepresentation(children::Any; kwargs...) = vtk_geometryrepresentation(;kwargs..., children = children)
vtk_geometryrepresentation(children_maker::Function; kwargs...) = vtk_geometryrepresentation(children_maker(); kwargs...)

