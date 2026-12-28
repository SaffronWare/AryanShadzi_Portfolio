
import { vec3 } from 'https://cdn.jsdelivr.net/npm/gl-matrix@3.4.4/+esm';   

console.log("js successful");
console.log("further testing!")


class Camera
{
    #front = vec3.fromValues(0,0,1);
    #right = vec3.fromValues(1,0,0);
    #up = vec3.fromValues(0,1,0);
    position = vec3.fromValues(0,0,0);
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

let cam = new Camera();
let aspect = 0;
main();




async function main()
{

    console.log(cam.getFront()[2])
    const canvas = document.querySelector("#main-canvas");
    const {width, height} = canvas.getBoundingClientRect()
    aspect = width / height;


    const gl = canvas.getContext("webgl2");

    if (gl == null)
    {
        alert("Unable to load WebGL Context.Device/browser doesn't support it.");
        return;
    }

    const vsSource = `#version 300 es
    out highp vec4 position;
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
      position = gl_Position;
    }
  `;
    

    const frag = await fetch('./main.glsl');
    const fsSource = await frag.text();
    console.log(fsSource);



    const program = initShaderProgram(gl, vsSource, fsSource);

    const program_info = {
        program: program,
        uniforms: {
            position: gl.getUniformLocation(program, "cposition"),
            aspect: gl.getUniformLocation(program, "aspect"),
            focal: gl.getUniformLocation(program, "focal"),
            front: gl.getUniformLocation(program, "front"),
            up: gl.getUniformLocation(program, "up"),
            right: gl.getUniformLocation(program, "right"),
        }

    }

    requestAnimationFrame(() => mainLoop(gl, program_info));
    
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
// this some bullSHIT


function mainLoop(gl, program_info)
{
    const canvas = gl.canvas;
    const dpr = 2 * window.devicePixelRatio;

    const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr));

    if (canvas.width !== w || canvas.height !== h)
    {
        canvas.width = w;
        canvas.height = h;
    }

    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    aspect = gl.drawingBufferWidth / gl.drawingBufferHeight;

    gl.useProgram(program_info.program);

    gl.uniform1f(program_info.uniforms.aspect, aspect);
    gl.uniform1f(program_info.uniforms.focal, cam.focal);
    gl.uniform3fv(program_info.uniforms.position, cam.position);
    gl.uniform3fv(program_info.uniforms.front, cam.getFront());
    gl.uniform3fv(program_info.uniforms.right, cam.getRight());
    gl.uniform3fv(program_info.uniforms.up, cam.getUp());

    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.drawArrays(gl.TRIANGLES, 0, 3);

    requestAnimationFrame(() => mainLoop(gl, program_info));
}