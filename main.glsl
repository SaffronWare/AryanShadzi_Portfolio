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

const highp vec3 light_dir = normalize(vec3(1,0,2));

struct Ray
{
    highp vec3 position;
    highp vec3 direction;
};


struct Hit
{
    bool hit;
    highp vec3 rp;
    highp float dst;
};

highp vec3 worldSky(Ray ray)
{
    return vec3(0);
}

highp float worldSDF(Ray ray)
{
    return length(ray.position - vec3(0,0,2)) - 1.0f;
}

const highp float normal_eps = 0.1f;
highp vec3 worldNormal(highp vec3 p)
{
    Ray ray;
    ray.position = p;
    ray.direction = vec3(0);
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


highp vec3 worldColor(Hit hit)
{
    highp vec3 normal = worldNormal(hit.rp);
    return vec3(1,0,1) * abs(dot(light_dir, normal));
}

const int max_steps = 100;
const highp float dst_ratio = 0.99f;

Hit hit(Ray ray)
{
    Hit hitva;
    hitva.hit = false;
    hitva.dst = 0.0f;

    highp float dst = 0.0f;

    
    for (int i = 0; i < max_steps; i++)
    {
        dst = worldSDF(ray);
        hitva.dst += dst;

        if (dst < hit_eps)
        {
            hitva.hit = true;
            hitva.rp = ray.position;

            hitva;
        }
        ray.position += ray.direction * dst * dst_ratio;
    }
    return hitva;
}

uniform highp float focal_length;
void main() {
    Ray ray;

    highp vec4 pos = position;
    pos.x *= aspect;
    ray.position = cposition;
    ray.direction =  normalize(front * focal + right * pos.x + up * pos.y );

    highp vec3 outc;
    Hit hitval = hit(ray);
    if (hitval.hit)
    {
        ray.position = 
        outc = worldColor(hitval);
    }
    else
    {
        outc = worldSky(ray);
    }


    fragColor = vec4(outc, 1.0f);
}