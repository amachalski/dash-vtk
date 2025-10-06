import dash
from dash import html, dcc
from dash.dependencies import Input, Output
import dash_vtk

app = dash.Dash(__name__)

app.layout = html.Div([
    html.H1("Test Visibility, Position & Rotation"),
    
    html.Div([
        html.Label("Visibility:"),
        dcc.RadioItems(
            id='visibility',
            options=[{'label': 'Show', 'value': 1}, {'label': 'Hide', 'value': 0}],
            value=1
        ),
        
        html.Label("Position X:"),
        dcc.Slider(id='pos-x', min=-2, max=2, step=0.2, value=0, marks={i: str(i) for i in range(-2, 3)}),
        
        html.Label("Rotation Z:"),
        dcc.Slider(id='rot-z', min=0, max=360, step=45, value=0, marks={i: str(i) for i in range(0, 361, 90)}),
    ], style={'width': '300px', 'padding': '20px', 'float': 'left'}),
    
    html.Div(id='vtk-view', style={'width': '70%', 'float': 'right'})
])

@app.callback(
    Output('vtk-view', 'children'),
    [Input('visibility', 'value'),
     Input('pos-x', 'value'),
     Input('rot-z', 'value')]
)
def update_view(visibility, pos_x, rot_z):
    return dash_vtk.View([
        # Moving triangle (RED)
        dash_vtk.GeometryRepresentation(
            actor={
                'visibility': visibility,
                'position': [pos_x, 0, 0],
                'orientation': [0, 0, rot_z]
            },
            property={'color': [1, 0, 0]},
            children=[
                dash_vtk.PolyData(
                    points=[0, 0, 0, 1, 0, 0, 0.5, 1, 0],
                    polys=[3, 0, 1, 2]
                )
            ]
        ),
        # Static reference triangle (BLUE) - always at position [0,0,0]
        dash_vtk.GeometryRepresentation(
            actor={'position': [0, 0, 0]},
            property={'color': [0, 0, 1], 'opacity': 0.3},
            children=[
                dash_vtk.PolyData(
                    points=[0, 0, 0, 1, 0, 0, 0.5, 1, 0],
                    polys=[3, 0, 1, 2]
                )
            ]
        ),
    ], style={"width": "100%", "height": "600px"})

if __name__ == '__main__':
    app.run(debug=True, port=8050)