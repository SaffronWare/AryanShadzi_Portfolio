

console.log("js successful");
console.log("further testing!")


main();

function main()
{


    const canvas = document.querySelector("#main-canvas");

    const gl = canvas.getContext("webgl2");

    if (gl == null)
    {
        alert("Unable to load WebGL Context.Device/browser doesn't support it.");
        return;
    }

    const vsSource = `#version 300 es
    void main() {
      if (gl_VertexID == 0)
      {
        gl_Position = vec4(-2.0f, -4.0f, 0.0f, 1.0f);
      }
      else if (gl_VertexID == 1)
      {
        gl_Position = vec4(2.0f, -4.0f, 0.0f, 1.0f);
      }
      else
      {
        gl_Position = vec4(0.0f, 10.0f, 0.0f, 1.0f);
      }
    }
  `;
    const fsSource = `#version 300 es
    out lowp vec4 fragColor;
    void main() {
      fragColor = vec4(1.0f, 0.0f, 1.0f, 1.0f);
    }
  `;

    const program = initShaderProgram(gl, vsSource, fsSource);

    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.useProgram(program);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 3);
}

function initShaderProgram(gl, vsSource, fsSource)
{
    const vertexShader = loadShader(gl, gl.VERTEX_SHADER, vsSource);
    const fragmentShader = loadShader(gl, gl.FRAGMENT_SHADER, fsSource);


    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    {
        alert(`Error occured linking program ${gl.getProgramInfoLog(program)}`);
        return null;
    }

    return program;

}


function loadShader(gl, type, source)
{
    const shader = gl.createShader(type);

    gl.shaderSource(shader, source);

    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
    {
        alert(`Error occured compiling shader ${gl.getShaderInfoLog(shader)}`);
        gl.deleteShader(shader);
        return null;
    }

    return shader;

}