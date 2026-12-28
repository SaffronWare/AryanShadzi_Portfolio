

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
    out highp vec4 pos;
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
      pos = gl_Position;
    }
  `;
    

    const frag = await fetch('./main.glsl');
    const fsSource = frag.text;
    console.log(fsSource);



    const program = initShaderProgram(gl, vsSource, fsSource);

    program_info = {
        program: program,
        uniforms: {
            aspect: gl.getUniformLocation(program, "aspect"),
            focal: gl.getUniformLocation(program, "focal"),
            front: gl.getUniformLocation(program, "front"),
            up: gl.getUniformLocation(program, "up"),
            right: gl.getUniformLocation(program, "right"),
        }

    }

    while (true)
    {
        mainLoop(gl, program_info);
    }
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

class Camera
{
    #front = vec3(0,0,1);
    #right = vec3(1,0,0);
    #up = vec3(0,1,0);
    position = vec3(0);
    focal = 1.0;


    getFront()
    {
        return this.#front;
    }
    getRight()
    {
        return this.#right;
    }

    getUp()
    {
        return this.#up;
    }

}

let cam = Camera();
// this some bullSHIT
globalThis(cam);

function mainLoop(gl, program_info)
{

    gl.useProgram(program_info.program);

    gl.uniform1f(program_info.uniforms.aspect);
    gl.uniform1f(program_info.uniforms.focal, cam.focal);
    gl.uniform3f(program_info.uniforms.position, cam.position );
    gl.uniform3f(program_info.uniforms.front, cam.getUp() );
    gl.uniform3f(program_info.uniforms.right, cam.getRight() );
    gl.uniform3f(program_info.uniforms.up, cam.Up() );
    


    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);

    pause(10);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 3);
}