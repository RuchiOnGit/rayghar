// The Host, rendered: a hooded figure in wine velvet whose hood rises to the Door's arch, a porcelain volto mask with a
// gold star, two red lights for eyes, and the Door with its wings as a gold clasp at the throat. Stills only.
import { AbsoluteFill, Composition, registerRoot, staticFile } from "raea";
import {
  Bloom, Camera3d, Cuboid, FogVolume, PointLight, VolumetricFog, DepthOfField, Environment, Grade, LinearRgba, Mesh3d, Sphere, SpotLight, Srgba,
  StandardMaterial, ToneMapping, Transform, crossSection, manifold, sdf, type Solid,
} from "raea/prelude";

const cache: Record<string, Solid> = {};
const once = (k: string, f: () => Solid) => (cache[k] ??= f());

// ---- cloak: shoulders and chest blended into one body, the hood a shell whose crown rises to a point (the arch) ----
const HOOD_C: [number, number, number] = [0, 0.6, 0];
const hoodOuter = () =>
  sdf.smoothUnion(0.09,
    sdf.ellipsoid(0.25, 0.31, 0.28).move(HOOD_C[0], HOOD_C[1], HOOD_C[2]),
    sdf.cone([0, 0.78, -0.04], [0, 1.0, -0.1], 0.17, 0.012),
  );
const cloak = () => {
  const opening = sdf.smoothUnion(0.04, sdf.ellipsoid(0.13, 0.2, 0.3).move(0, 0.56, 0.27), sdf.cone([0, 0.68, 0.25], [0, 0.8, 0.22], 0.085, 0.01));
  const shellHood = sdf.smoothSubtract(0.012, hoodOuter().shell(0.03), opening);
  // a rolled hem round the opening, and two soft creases down each side of the hood
  const hem: [number, number, number, number][] = [];
  for (let i = 0; i <= 28; i++) {
    const a = -Math.PI * 0.02 + (i / 28) * Math.PI * 1.04;           // round the arch, top through both sides
    const x = Math.cos(a) * 0.145, y = 0.56 + Math.sin(a) * 0.215 + (Math.sin(a) > 0.9 ? 0.02 * (Math.sin(a) - 0.9) * 10 : 0);
    hem.push([x, y, 0.235 - 0.06 * (1 - Math.sin(a)), 0.02]);
  }
  hem.reverse();
  const lower: [number, number, number, number][] = [[-0.15, 0.53, 0.2, 0.018], [-0.1, 0.38, 0.24, 0.02], [0, 0.34, 0.27, 0.02], [0.1, 0.38, 0.24, 0.02], [0.15, 0.53, 0.2, 0.018]];
  const creases = sdf.union(
    sdf.capsule([0.2, 0.75, 0.08], [0.25, 0.4, 0.14], 0.016), sdf.capsule([-0.2, 0.75, 0.08], [-0.25, 0.4, 0.14], 0.016),
    sdf.capsule([0.13, 0.86, 0.04], [0.23, 0.55, 0.16], 0.012), sdf.capsule([-0.13, 0.86, 0.04], [-0.23, 0.55, 0.16], 0.012),
  );
  const hood = sdf.smoothUnion(0.025, shellHood, sdf.tube(hem), sdf.tube(lower), creases);
  const body = sdf.smoothUnion(0.16,
    sdf.ellipsoid(0.6, 0.3, 0.32).move(0, 0.12, -0.04),          // shoulders
    sdf.ellipsoid(0.66, 0.8, 0.4).move(0, -0.55, -0.04),          // chest and fall of the cloak
    sdf.ellipsoid(0.2, 0.22, 0.2).move(0, 0.34, -0.02),           // neck under the hood
  );
  // folds: long vertical ridges falling from the clasp and the shoulders
  const folds = sdf.union(
    sdf.capsule([0.035, 0.2, 0.31], [0.12, -1.2, 0.4], 0.022),
    sdf.capsule([-0.035, 0.2, 0.31], [-0.1, -1.2, 0.4], 0.02),
    sdf.capsule([0.1, 0.18, 0.3], [0.27, -1.2, 0.38], 0.03),
    sdf.capsule([-0.1, 0.18, 0.3], [-0.29, -1.2, 0.37], 0.028),
    sdf.capsule([0.2, 0.15, 0.27], [0.44, -1.2, 0.32], 0.04),
    sdf.capsule([-0.2, 0.15, 0.27], [-0.42, -1.2, 0.33], 0.038),
    sdf.capsule([0.36, 0.1, 0.2], [0.6, -1.2, 0.22], 0.045),
    sdf.capsule([-0.36, 0.1, 0.2], [-0.62, -1.2, 0.2], 0.045),
  );
  return sdf.smoothUnion(0.06, hood, body, folds).displace(0.012, 3.5, 2, 3).displace(0.004, 16, 3, 7).solid(0.005);
};
// the dark inside of the hood: a head-sized void the mask sits on
const voidHead = () => sdf.ellipsoid(0.16, 0.21, 0.16).move(0, 0.58, -0.07).solid(0.01);

// ---- the mask: a full-face volto, the front of an ellipsoid shell, brow, nose, eye holes ----
const MASK: [number, number, number] = [0, 0.57, 0.075];
const EYE_Y = 0.03, EYE_X = 0.038;
const mask = () => {
  const head = sdf.smoothUnion(0.03,
    sdf.ellipsoid(0.088, 0.118, 0.082),
    sdf.ellipsoid(0.084, 0.07, 0.078).move(0, 0.045, -0.004),            // broad forehead
    sdf.ellipsoid(0.03, 0.024, 0.026).move(0.046, -0.012, 0.055),        // cheekbones
    sdf.ellipsoid(0.03, 0.024, 0.026).move(-0.046, -0.012, 0.055),
    sdf.ellipsoid(0.032, 0.028, 0.03).move(0, -0.09, 0.052),             // chin
  );
  const nose = sdf.smoothUnion(0.008,
    sdf.cone([0, 0.03, 0.078], [0, -0.028, 0.1], 0.007, 0.012),
    sdf.ellipsoid(0.016, 0.009, 0.012).move(0, -0.032, 0.09),
  );
  const brow = sdf.capsule([-0.052, 0.046, 0.068], [0.052, 0.046, 0.068], 0.01);
  const lips = sdf.smoothUnion(0.006,
    sdf.capsule([-0.016, -0.055, 0.082], [0.016, -0.055, 0.082], 0.0065),
    sdf.capsule([-0.014, -0.066, 0.08], [0.014, -0.066, 0.08], 0.0075),
  );
  const sockets = sdf.union(sdf.sphere(0.026).move(EYE_X, EYE_Y, 0.092), sdf.sphere(0.026).move(-EYE_X, EYE_Y, 0.092));
  const face = sdf.smoothSubtract(0.014, sdf.smoothUnion(0.012, head, nose, brow, lips), sockets);
  const front = sdf.intersect(face.shell(0.004), sdf.box(0.4, 0.4, 0.2).move(0, 0, 0.1));
  const eyes = sdf.union(
    sdf.ellipsoid(0.017, 0.0075, 0.08).move(EYE_X, EYE_Y, 0.08),
    sdf.ellipsoid(0.017, 0.0075, 0.08).move(-EYE_X, EYE_Y, 0.08),
  );
  return sdf.smoothSubtract(0.003, front, eyes).solid(0.0018);
};
// a four-point star on the brow (the brand's star) in gold
const star = () => sdf.smoothUnion(0.002,
  sdf.ellipsoid(0.0045, 0.019, 0.003), sdf.ellipsoid(0.013, 0.0035, 0.003),
).solid(0.0012);

// ---- the clasp: the Door (an arch outline) with its two wings, gold, cut from flat plate ----
const archPts = (w: number, h: number, n = 24): [number, number][] => {
  const r = w / 2, pts: [number, number][] = [[-r, 0], [r, 0]];
  for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI; pts.push([Math.cos(a) * r, h - r + Math.sin(a) * r]); }
  return pts;
};
const wing = (side: 1 | -1) => {
  // three feathers fanned up and out from the arch's shoulder
  let cs = crossSection.polygon([[0, 0], [0.02, 0.0], [0.006, 0.03]]);
  const feathers: [number, number, number][] = [[0.07, 0.018, 18], [0.058, 0.015, 32], [0.044, 0.012, 46]];
  for (const [len, wd, ang] of feathers) {
    const f = crossSection.polygon([[0, -wd / 2], [len * 0.75, -wd * 0.55], [len, 0], [len * 0.75, wd * 0.55], [0, wd / 2]]).rotate(ang);
    cs = cs.union(f);
  }
  return side === 1 ? cs : cs.mirror(1, 0);
};
const clasp = () => {
  const outer = crossSection.polygon(archPts(0.06, 0.085));
  const inner = crossSection.polygon(archPts(0.044, 0.073)).move(0, 0.006);
  const ring = outer.minus(inner);
  const plate = ring
    .union(wing(1).move(0.029, 0.03))
    .union(wing(-1).move(-0.029, 0.03));
  return plate.extrude(0.006).union(crossSection.polygon(archPts(0.044, 0.073)).move(0, 0.006).extrude(0.002)).minkowski(manifold.sphere(0.0018));
};

// ---- materials ----
const velvet = <StandardMaterial base_color="#2a060c" perceptual_roughness={0.82} reflectance={0.3} />;
const inside = <StandardMaterial base_color="#070304" perceptual_roughness={1} reflectance={0.05} />;
const porcelain = <StandardMaterial base_color="#ddd2c0" perceptual_roughness={0.28} clearcoat={0.8} clearcoat_perceptual_roughness={0.08} reflectance={0.5} double_sided />;
const gold = <StandardMaterial base_color="#e2b56a" metallic={1} perceptual_roughness={0.2} />;
const EYE = LinearRgba.from(Srgba.hex("#e00800")).mul(2.2);

function Host3d() {
  const [mx, my, mz] = MASK;
  return (
    <AbsoluteFill style={{ background: "#080405" }}>
      <Camera3d transform={Transform.fromXyz(0.42, 0.5, 2.05).lookingAt([0, 0.36, 0])} projection={{ Perspective: { fov: (34 * Math.PI) / 180 } }}>
        <DepthOfField focal_distance={2.05} aperture_f_stops={2.8} />
      </Camera3d>
      <Environment src={staticFile("hdri/studio_kontrast_02.hdr")} intensity={0.12} rotation={2.2} />
      <ToneMapping mode="agx" exposure={0} />
      <Bloom intensity={0.35} threshold={0.9} />
      <Grade vignette={{ intensity: 0.45, radius: 0.75, smoothness: 0.6 }} />

      {/* key: a warm narrow spot from above the camera's left onto the mask */}
      <SpotLight transform={Transform.fromXyz(-0.25, 2.5, 0.95).lookingAt([0, 0.55, 0.08])} intensity={380000} color="#ffd9b0" outer_angle={0.2} inner_angle={0.05} shadow_maps_enabled soft_shadows_enabled radius={0.12} />
      {/* red rims from behind, both shoulders and the hood's crown */}
      <SpotLight transform={Transform.fromXyz(1.4, 1.4, -1.3).lookingAt([0, 0.55, 0])} intensity={1400000} color="#ff1f2d" outer_angle={0.5} inner_angle={0.2} shadow_maps_enabled volumetric />
      <SpotLight transform={Transform.fromXyz(-1.5, 1.1, -1.2).lookingAt([0, 0.4, 0])} intensity={1100000} color="#c4101e" outer_angle={0.5} inner_angle={0.2} />
      {/* a low red wash on the backdrop */}
      <SpotLight transform={Transform.fromXyz(0, 0.7, -0.6).lookingAt([0, 0.85, -1.65])} intensity={260000} color="#a3101c" outer_angle={0.9} inner_angle={0.05} />

      {/* a glint for the gold and the porcelain, near the lens */}
      <PointLight transform={Transform.fromXyz(0.6, 0.75, 1.2)} intensity={40000} color="#fff0dc" range={4} />
      <VolumetricFog ambient={0} />
      <FogVolume name="haze" position={[0, 0.4, -1.15]} scale={[4, 3, 0.9]} density={0.012} color="#ff7070" scattering={0.35} anisotropy={0.7} />

      {/* backdrop */}
      <Mesh3d transform={Transform.fromXyz(0, 0, -1.7)}>
        <Cuboid half_size={[4, 4, 0.05]} />
        <StandardMaterial base_color="#1a0508" perceptual_roughness={0.95} />
      </Mesh3d>

      <Mesh3d name="cloak" shape={once("cloak", cloak)}>{velvet}</Mesh3d>
      <Mesh3d allowOverlap name="void" shape={once("void", voidHead)}>{inside}</Mesh3d>
      <Mesh3d name="mask" transform={Transform.fromXyz(mx, my, mz)} shape={once("mask", mask)}>{porcelain}</Mesh3d>
      <Mesh3d name="star" transform={Transform.fromXyz(mx, my + 0.082, mz + 0.083)} shape={once("star", star)}>{gold}</Mesh3d>
      {[EYE_X, -EYE_X].map((x, i) => (
        <Mesh3d key={i} name={`eye${i}`} transform={Transform.fromXyz(mx + x, my + EYE_Y, mz + 0.045)}>
          <Sphere radius={0.008} />
          <StandardMaterial base_color="#300000" emissive={EYE} />
        </Mesh3d>
      ))}
      <Mesh3d name="clasp" transform={Transform.fromXyz(0, 0.22, 0.3)} shape={once("clasp", clasp)}>{gold}</Mesh3d>
    </AbsoluteFill>
  );
}

registerRoot(() => (
  <>
    <Composition id="host3d" component={Host3d} width={1080} height={1350} fps={30} durationInFrames={1} />
    <Composition id="host3d-hi" component={Host3d} width={2160} height={2700} fps={30} durationInFrames={1} />
  </>
));
