#version 300 es
out lowp vec4 fragColor;
in highp vec4 position;
uniform highp vec3 cposition;
uniform highp vec3 front;
uniform highp vec3  right;
uniform highp vec3 up;
uniform highp float aspect;
uniform highp float focal;

const highp float hit_eps = 0.0001f;
const highp float hit_off = 0.005f;
const int max_bounces = 100;

struct Ray
{
    highp vec3 position;
    highp vec3 direction;
};

highp vec3 worldSky(Ray ray)
{
    return vec3(0);
}

highp float worldSDF(Ray ray)
{
    return length(ray.position - vec3(0,0,2)) - 1.0f;
}

const highp float normal_eps = 0.001f;
highp vec3 worldNormal(Ray ray)
{
    Ray rx = ray;
    rx.position.x += normal_eps;
    Ray ry = ray;
    ry.position.y += normal_eps;
    Ray rz = ray;
    rz.position.z += normal_eps;
    
    highp float baseSDF = worldSDF(ray);
    return normalize(vec3(
        worldSDF(rx) - baseSDF,
        worldSDF(ry) - baseSDF,
        worldSDF(rz) - baseSDF
    ));
}


highp vec3 worldColor(Ray ray)
{
    highp vec3 normal = worldNormal(ray);
    return vec3(0,0,1);
}

const int max_steps = 100;
const highp float dst_ratio = 0.99f;
bool hit(Ray ray)
{
    highp float dst = 0.0f;
    for (int i = 0; i < max_steps; i++)
    {
        dst = worldSDF(ray);

        if (dst < hit_eps)
        {
            return true;
        }
        ray.position += ray.direction * dst * dst_ratio;
    }
    return false;
}

uniform highp float focal_length;
void main() {
    Ray ray;

    highp vec4 pos = position;
    pos.x *= aspect;
    ray.position = cposition;
    ray.direction =  normalize(front * focal + right * pos.x + up * pos.y );

    highp vec3 outc;
    if (hit(ray))
    {
        outc = worldColor(ray);
    }
    else
    {
        outc = worldSky(ray);
    }


    fragColor = vec4(outc, 1.0f);
}