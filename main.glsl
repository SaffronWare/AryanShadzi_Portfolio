#version 300 es
out lowp vec4 fragColor;
in highp vec4 pos;
uniform vec3 position;
uniform vec3 front;
uniform vec3  right;
uniform vec3 up;
uniform float aspect;
uniform float focal;



struct Ray
{
    vec3 position;
    vec3 direction;
}

uniform float focal_length;
void main() {
    Ray ray;

    pos.x *= aspect;
    ray.position = position;
    ray.direction =  normalize(front * focal + right * pos.x + up * pos.y );


    fragColor = vec4(ray.direction, 1.0);
}