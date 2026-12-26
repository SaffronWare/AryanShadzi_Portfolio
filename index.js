const { useContext } = require("react");

console.log("js successful");
console.log("further testing!")


main();

function main()
{
    const canvas = document.querySelector("#canvas");

    const gl = canvas.getContext("webgl");

    if (gl == null)
    {
        alert("Unable to load WebGL Context.Device/browser doesn't support it.");
        return;
    }

    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);



}