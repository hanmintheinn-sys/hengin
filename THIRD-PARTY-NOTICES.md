# Third-Party Notices (hybrid libraries, Han authorized 2026-12-30)

MIT/Apache-2.0 libraries are bundled, plus one LGPL-2.1-only library
(opencascade.js, Han authorized full-libs Lane 3, 2026-12-31) kept as a
separate lazy module under the obligations below. No GPL code is copied;
no Blender code is used.

| Library | Version | License | Use | Loading |
|---|---|---|---|---|
| @dimforge/rapier3d-compat (Rapier) | 0.21.0 | Apache-2.0 | Physics adapter behind hybrid-physics contract; current solver remains fallback | Lazy chunk on selection, excluded from SW precache |
| jolt-physics (JoltPhysics.js) | 1.1.2 | MIT | Optional physics backend behind hybrid-physics contract | Lazy wasm-compat chunk 3,235,858 B on selection, excluded from SW precache |
| ammojs-typed (Bullet/ammo.js) | 1.1.0 | MIT (wrapper/types); zlib (Bullet core) | Optional physics backend behind hybrid-physics contract | Lazy JS 453,324 B + WASM 750,028 B on selection, excluded from SW precache |
| physx-js-webidl (NVIDIA PhysX 5.12) | 2.9.1 | MIT (bindings); BSD-3-Clause (PhysX SDK) | Optional physics backend behind hybrid-physics contract; web-only build | Lazy JS 4,848,848 B + WASM 5,407,752 B on selection, excluded from SW precache |
| manifold-3d (Manifold) | 4.0.0 | Apache-2.0 | Boolean/CSG adapter behind hybrid-boolean contract | Lazy chunk+WASM on click, excluded from SW precache |
| three (Three.js) incl. FBXLoader/USDLoader addons | 0.188.0 | MIT | Renderer adapter; FBX/USD import validation | Loaders lazy per format |
| fflate (bundled in three examples) | 0.8.4 | MIT | ZIP/deflate for FBX/USD loaders | Shared lazy chunk |
| @babylonjs/core | 9.40.0 | Apache-2.0 | Renderer adapter (diagnostic) | Lazy chunk |
| @babylonjs/loaders | 9.40.0 | Apache-2.0 (BVH loader MIT) | glTF/OBJ/STL/FBX/USD/BVH/SPLAT loading, Babylon Full panel | Lazy chunk on Run, excluded from SW precache |
| @babylonjs/gui | 9.40.0 | Apache-2.0 | Runtime 2D/3D GUI, Babylon Full panel | Lazy chunk on Run, excluded from SW precache |
| @babylonjs/materials | 9.40.0 | Apache-2.0 | Sky/Grid/Water/Terrain/etc materials, Babylon Full panel | Lazy chunk on Run, excluded from SW precache |
| @babylonjs/serializers | 9.40.0 | Apache-2.0 | glTF/GLB/OBJ/STL/USDZ export, Babylon Full panel | Lazy chunk on Run, excluded from SW precache |
| @babylonjs/addons | 9.40.0 | Apache-2.0 (Atmosphere: Epic/Microsoft MIT notices in package) | Atmosphere/HtmlMesh/MSDF text/Recast navigation addons | Lazy chunk on Run, excluded from SW precache |
| @babylonjs/accessibility | 9.40.0 | Apache-2.0 | HTML-twin screen-reader renderer (React bundled in package) | Lazy chunk on Run, excluded from SW precache |
| @babylonjs/ktx2decoder | 9.40.0 | Apache-2.0 (Khronos KTX/Basis Apache-2.0; zstddec BSD-3-Clause) | KTX2 texture transcoding | Lazy chunk on Run, excluded from SW precache |
| @babylonjs/smart-filters | 9.40.0 | MIT | Smart Filter post-processing blocks | Lazy chunk on Run, excluded from SW precache |
| @needle-tools/usd (OpenUSD 0.26.11 WASM) | 2.5.1 | MIT (package); bundled OpenUSD/MaterialX/OpenSubdiv/Draco notices in its THIRD_PARTY_NOTICES.txt | Real USD stage read/composition + real USDC crate authoring behind part6-usd interface (`/runtime` entry only) | Lazy chunk + WASM on first USD use, excluded from SW precache; asyncify WASM 40.8 MB (gzip 9.8 MB) or JSPI WASM 22.0 MB (gzip 5.7 MB), only the selected variant downloads |
| alembic-web | 0.4.0 | MIT | Real Alembic Ogawa (.abc) reading behind part6-alembic interface; reader only, Ogawa writing NOT IMPLEMENTED | Lazy chunk on first Alembic use, excluded from SW precache; JS 49.9 KB (gzip 15.5 KB) |
| opencascade.js (Open CASCADE Technology 7.4) | 1.1.1 | LGPL-2.1-only | CAD B-Rep adapter behind full-libs-occt contract (STEP AP214 import/export + tessellation; IGES export corrupt in this build, labelled) | Separate lazy chunk+WASM on CAD-mode click only, excluded from SW precache; WASM 65,864,037 bytes raw / ~13.9 MB gzip, JS glue ~330 KB; unpacked package 66.7 MB |

### LGPL-2.1 obligations — opencascade.js / Open CASCADE Technology

- **License:** GNU Lesser General Public License v2.1 only
  (LGPL-2.1-only), as declared in the opencascade.js 1.1.1
  package.json. Full license text ships in the package
  (`node_modules/opencascade.js/LICENSE`) and at
  https://www.gnu.org/licenses/old-licenses/lgpl-2.1.html
- **Corresponding source:** opencascade.js source (Emscripten port,
  build scripts and patches) at
  https://github.com/donalffons/opencascade.js (tag/release 1.1.1);
  upstream Open CASCADE Technology 7.4 source at
  https://dev.opencascade.org/ (OCCT is distributed under
  LGPL-2.1 with the OCCT exception; the npm package declares
  LGPL-2.1-only and we comply with the stricter reading).
  No OCCT source was modified for this integration; the stock
  published WASM binary is used unmodified.
- **Separate-module / relink notice:** OCCT is not statically
  linked into application code. It ships as a separate,
  replaceable lazy module (`opencascade.wasm.wasm` + its JS glue
  chunk, loaded by dynamic `import()` from
  `apps/pwa/src/full-libs-occt.ts` only when CAD mode is first
  used, excluded from the service-worker precache). Users may
  replace that module with a modified LGPL-2.1 build of
  opencascade.js/OCCT and relink by rebuilding the app
  (`pnpm install` with the replaced package, then the production
  build) — the app talks to it only through the documented
  `CadEngine` contract in `packages/core/src/full-libs-occt.ts`,
  so no application source changes are needed to relink against a
  modified OCCT. Reverse engineering for debugging such a
  replacement is not prohibited by this application.
- **Attribution:** "Open CASCADE Technology" is a product of
  Open Cascade SAS; "opencascade.js" is by Sebastian Alff
  (donalffons). This application is not endorsed by either.
- **Size budget (Han: 500–600 MB total OK):** CAD mode adds
  ~66.7 MB unpacked / 65.9 MB WASM raw (~13.9 MB gzip transfer)
  downloaded only on first CAD use, then runtime-cached.

Full license texts ship inside each package in node_modules (LICENSE files).
Mobile budget: initial load unchanged in kind (adapters lazy); Rapier chunk 4.34 MB (gzip 1.67 MB) downloads only when Rapier is selected; manifold WASM 602 KB only on boolean use; FBX/USD loaders ~121 KB precached for offline import.

### Render Depth Assignment (Phases R1–R7, 2026-12-30)
- **New third-party libraries added:** None (0). All Render Depth modules (`render-lighting`, `render-volumetrics`, `render-materials-depth`, `render-post`, `render-aov-pathtrace` and their Three.js adapter rigs) are clean-room TypeScript/GLSL built strictly on existing `three@0.188.0` (MIT).
- `RectAreaLightUniformsLib` (bundled inside `three@0.188.0`, MIT) is dynamically imported as a lazy chunk (`247.26 kB` raw / `103.25 kB` gzip) only when RectAreaLight is enabled.

## Animation Depth (Phases A1-A7) Notice
- **New third-party dependencies added**: `0` (clean-room TypeScript).
- **Bundled ML models**: `0` (`NOT_IMPLEMENTED_NO_BUNDLED_ML_MODEL`; adapter + synthetic pipeline only).
- **Binary FBX**: no proprietary SDK/parser (`NOT_TESTED_REQUIRES_VERIFIED_ADAPTER`; FBX ASCII only).
### Full-libs Lane 1: Pyodide + ufbx (Han authorized 2026-12-31)

Han size budget 500–600 MB acceptable, lazy-load chunks, MIT/Apache
preferred. One MPL-2.0 exception below, obligations documented.

| Library | Version | License | Use | Loading |
|---|---|---|---|---|
| pyodide | 314.0.8 | MPL-2.0 (CPython itself PSF-2.0) | Real CPython 3.14 add-on runtime behind part6-python Pyodide adapter (`apps/pwa/src/hybrid-pyodide.ts`), han.* bridge, trusted code only | Lazy dynamic import on explicit user action; runtime assets ~13.9 MB copied to `dist/pyodide/`, excluded from SW precache, runtime-cached after first use |
| ufbx | 0.25.0 @ 29903ab | MIT (chosen from dual MIT OR Unlicense; Copyright (c) 2020 Samuli Raivio) | FBX loader (binary + ASCII, animation/skinning) behind `apps/pwa/src/hybrid-ufbx.ts`; source vendored unmodified in `third_party/ufbx/` with LICENSE, SHA-256 pinned in `third_party/ufbx/README.md`, built to WASM with emscripten + original Han shim. Han approved adoption 2026-12-31. | Lazy dynamic import on explicit user action; WASM 331,960 B + JS glue 8,726 B, excluded from SW precache |

Measured Pyodide sizes (npm unpacked 13,876,577 B):
`pyodide.asm.wasm` 9,597,892 B, `python_stdlib.zip` 2,545,550 B,
`pyodide.asm.mjs` 1,250,259 B, `pyodide-lock.json` 119,077 B,
JS glue `pyodide.mjs` 17,758 B (bundled into the lazy chunk).
numpy/wheels are NOT bundled (none ship in the npm package);
`loadPackage` CDN fetching is never called.

#### MPL-2.0 obligations (Pyodide)

Pyodide is distributed under the Mozilla Public License 2.0
(https://www.mozilla.org/MPL/2.0/); the CPython interpreter and
standard library inside it are under the Python Software Foundation
License 2.0. MPL-2.0 is file-level copyleft, not whole-work
copyleft: our own application code that merely uses Pyodide through
its public JS API is a "Larger Work" and is not required to be
MPL-licensed. Obligations we must keep:

1. **License notice:** recipients must be informed the Pyodide
   runtime is MPL-2.0 and how to obtain the license text — this
   file is that notice; keep it with distributions. (Note: the npm
   package itself ships no LICENSE file, only `"license": "MPL-2.0"`
   in package.json — another reason this notice must travel.)
2. **Source availability:** if we distribute Pyodide in executable
   form (the WASM/stdlib assets in `dist/pyodide/`), the
   corresponding source must be available to recipients under
   MPL-2.0 — upstream source: https://github.com/pyodide/pyodide
   (version 314.0.8). We ship Pyodide unmodified.
3. **Modifications:** if we ever modify Pyodide's own MPL-covered
   files, those modified files must be made available under
   MPL-2.0 with the license notice preserved; we currently modify
   none (assets copied verbatim by vite.config.ts).
4. **No additional restrictions / patent grant:** MPL-2.0 includes
   a patent grant from contributors and forbids imposing further
   restrictions on recipients' MPL rights in the covered files.
5. **Notices preserved:** copyright/license notices in Pyodide
   files must not be removed or altered.
### Full-libs Lane 2 (OpenUSD + Alembic, 2026-12-31)
- `@needle-tools/usd@2.5.1` declares one runtime dependency,
  `@needle-tools/materialx@1.8.2`, licensed **PolyForm-Noncommercial-1.0.0**.
  It is installed by pnpm as a transitive dependency but is **not imported**
  by the `@needle-tools/usd/runtime` entry this app uses and must not be
  bundled or shipped; the production build output is checked for its
  absence (see `docs/implementation/evidence/depth-libs-usd-alembic.md`).
  Only MIT/Apache-2.0 code ships. If a future feature needs the MaterialX
  JS package, it needs a separate license decision first.
- The OpenUSD WASM itself contains MaterialX 1.39.5 (Apache-2.0 upstream),
  OpenSubdiv 3.6.1 and Draco; their notices ship inside the package's
  `THIRD_PARTY_NOTICES.txt`.
- Alembic Ogawa writing remains NOT IMPLEMENTED (no maintained JS writer);
  the labelled HAN-ABC1 subset is original in-repo code, not Alembic format.

## Items 20 + 21 (Virtualized Geometry + Real-Time GI) Notice
- **New third-party dependencies added**: `0` (100% clean-room TypeScript and GLSL; no GPL/Blender/Unreal code).

### Item 28: MediaPipe live mocap (license-checked 2026-12-31)

| Library / model | Version | License | Use | Loading |
|---|---|---|---|---|
| @mediapipe/tasks-vision | 1.5.0 | Apache-2.0 (npm metadata + LICENSE in tarball) | Holistic Landmarker runtime behind `apps/pwa/src/item28-mocap-panel.ts` | NOT bundled, NOT in SW precache; pinned CDN runtime JS (~168 KB) + vision WASM pair (`vision_wasm_internal.js` 345,233 B, `.wasm` 13,793,926 B, gzip ~3,835,397 B) fetched lazily only after the user presses "Start camera" and grants permission |
| holistic_landmarker.task (float16 v1) | 1 | Apache-2.0 (BlazePose GHUM 3D / Face Mesh / Hands model cards) | Pose 33 + face 478 + blendshapes + both hands 21, one inference | 13,683,609 B from Google storage (`mediapipe-models/holistic_landmarker/.../float16/1/`), lazy on Start only |

Measured alternatives (float16 v1, HTTP 200, bytes): pose_landmarker_lite
5,777,746; face_landmarker 3,758,596; hand_landmarker 7,819,105 (three
models = 17,355,447 B and three inferences, rejected in favour of the
single holistic model). MoveNet/TFJS (Apache-2.0, 17 keypoints, no
face/hand/world landmarks) also evaluated and rejected. Package unpacked
size is 69,106,155 B, but only the vision WASM pair above is ever
downloaded (mask-tracker/module variants unused); first Start downloads
~28.0 MB total, zero bytes before that. Inference is on-device; video is
never uploaded. Live inference is NOT VERIFIED in the build environment
(third-party runtime execution was blocked by an execution-risk check);
the conversion/retarget/record/bake pipeline is verified with labelled
synthetic and recorded landmarks. See
`docs/implementation/evidence/item28-live-mocap.md`.
## Items 19 & 25 (Real Mesh Path Tracing + Geometry Nodes 318+ & Simulation Zones)
- Zero new third-party dependencies added. All BVH, PBR/MIS integrator, À-Trous wavelet denoiser, 234 expanded Geometry Nodes, and Simulation/Repeat Zone modules are clean-room MIT TypeScript.

## Items 22 + 23 (VSM, WebGPU RT, Marschner Hair, Shell/Fin Fur, Separable SSS)
- Zero new third-party dependencies added. All code is clean-room MIT TypeScript/GLSL/WGSL derived from published academic literature.
## HM Engine v0.16 core (proprietary, Han-owned)
- HM Engine is proprietary software of Han Min Thein /
  Theingabar Automotive Group. It is NOT open source and no
  third-party licence is granted by its inclusion here.
- Integrated as a binary module only: production WASM
  (`apps/pwa/src/hm-core/vendor/hm_engine_wasm.mjs`, embedded WASM,
  334 KB) plus the upstream L7 JS bridge
  (`hm_wasm_bridge.js`, 39 KB), both byte-identical to upstream
  HM Engine v0.16.0-step3 (HEAD bca9e83). Source provenance:
  `hm_engine_v016_full_repo_6_fd16.zip` (kept untouched; only an
  extracted copy was used). SHA-256 hashes are recorded in
  `apps/pwa/src/hm-core/README.md`.
- Generic engine pack JSON under `apps/pwa/src/hm-core/packs/`
  are generic templates, NOT OEM validated data.
- Loading: lazy Web Worker chunk (`hm-core-worker`, ~346 KB
  built), fetched only when the user loads a pack in the HM
  Engine Core panel; excluded from the service-worker precache.


### Explosion/weather depth wave (2026-12-31)
- **New third-party libraries added:** None (0). OpenVDB/NanoVDB
  (MPL-2.0) were evaluated and NOT adopted this wave: OpenVDB needs
  oneTBB/Blosc/Boost/Imath and has no official WASM build; NanoVDB
  core is header-only and is the future vendoring candidate (Han
  decision, MPL-2.0 obligations then). The sparse volume, cloud
  march, weather and blast coupling are clean-room TypeScript.
  Detail: `docs/implementation/evidence/depth-explosion-weather.md`.
## Items 26 + 27 (Simulation GPU Scale & Visual Scripting Depth)
- Zero new third-party dependencies added. All simulation kernels, WGSL sources, spatial hash, XPBD cloth, two-way coupling, visual scripting graph/VM, and UI panels are 100% clean-room TypeScript/WGSL.
### Electrical depth (ngspice evaluation, 2026-12-31)
- **New third-party libraries added:** None (0). ngspice was
  evaluated but NOT vendored: its core is Modified (3-clause) BSD
  with mixed-license exceptions (GPLv2+ `src/xspice/icm/table`,
  LGPLv2 KLU/numparam/tclspice, MPL-2.0 osdi — see
  `docs/implementation/evidence/depth-ngspice-wave.md`). The shipped
  solver is clean-room TypeScript (subset MNA, NOT ngspice). If a
  ngspice WASM build is vendored later, this file must gain its
  BSD notice plus exclusion/compliance notes for the exceptions.

## Render Scale (RS1–RS4)
No new third-party dependencies were added for Render Scale (RS1–RS4). Zero GPL/LGPL packages added.
### Skeleton/compression depth (ozz-animation + ACL evaluation, 2026-12-31)
- **New third-party libraries added:** None (0). ozz-animation
  (guillaumeblanc/ozz-animation @ `744eb9d99f606eda849acb0b1204f7a3dc20bca1`)
  and ACL (nfrechette/acl @ `a029bc34fb41cf47ec155b2007a07c58b361e1b4`)
  were verified directly upstream as **MIT** (Copyright (c) 2020
  Guillaume Blanc; Copyright (c) 2017 Nicholas Frechette & Animation
  Compression Library contributors), as is ACL's RTM dependency
  (Copyright (c) 2018 Nicholas Frechette & Realtime Math contributors).
  An execution-risk check blocked vendoring/building the cloned trees
  in this environment, so no upstream code or WASM ships; the shipped
  runtime/compression is clean-room TypeScript, labelled NOT
  ozz-animation / NOT ACL. When vendoring is approved, this file must
  gain the three MIT copyright/permission notices and the LICENSE
  files must ship with the trees. Detail:
  `docs/implementation/evidence/depth-ozz-acl-wave.md`,
  pins in `third_party/ozz-acl/README.md`.

### Sculta adoption (Han approved earlier; verified 2026-12-31)

| Library | Version | License | Use | Loading |
|---|---|---|---|---|
| Sculta (wrong-nebula/sculta) | 0.6.0 @ b7079ac | MIT (Copyright (c) 2026 wrong-nebula and Sculta contributors; verified directly from the `LICENSE` file at tag v0.6.0) | Agent-first polyhedral modeling helper behind `apps/pwa/src/hybrid-sculta.ts` (Sculta-Pipe eval, invariants, GLB/OBJ/STL/STEP/3MF/SVG/PNG export) + English-only panel + `sculta_model` agent tool descriptor | Lazy dynamic import on panel Run / agent call; WASM 3,450,340 B + JS glue 27,643 B, excluded from SW precache |

- **GPL history:** Sculta v0.5.1 and earlier (and the deprecated
  `forma-3d` npm package) are GPL-3.0-or-later and stay so. MIT
  applies from v0.6.0 onward. Only v0.6.0 files are vendored here;
  no pre-v0.6.0 code may be copied into this project.
- **Vendored unmodified, SHA-256 pinned** in
  `third_party/sculta/README.md` (LICENSE text ships in
  `third_party/sculta/LICENSE`); the adapter re-verifies the WASM
  hash at load and refuses to instantiate on mismatch.
- **Execution risk:** the WASM module has zero imports (no host,
  filesystem, network, clock or RNG access); the JS glue is the
  upstream browser/edge entry with no Node built-ins and no
  eval/Function. No npm dependency or install script is taken.
- **Fallback (labelled):** clean-room `depth-modeling` stack +
  manifold-3d boolean adapter; never silently substituted for a
  Sculta result. Canonical-scene import of Sculta output is NOT
  implemented (GLB file download / agent result only).

### NanoVDB vendoring (B09 / item 86, 2026-12-31)

| Library | Version | License | Use | Loading |
|---|---|---|---|---|
| NanoVDB (AcademySoftwareFoundation/openvdb `nanovdb/` subtree) | 32.11.0 @ v14.0.0 `ecae2bda85744412b0cd47e1b8e1e4e76beb7b88` | Apache-2.0 (verified directly from repo-root `LICENSE` + per-file SPDX headers at that commit; upstream relicensed from MPL-2.0, see `RE-LICENSE_NOTE.txt` — earlier "MPL evaluate" notes superseded). `math/HalfLite.h` also carries a BSD-3-Clause Imath notice (Copyright Contributors to the OpenEXR Project), retained in-file. | Real sparse-volume grids (fog/level-set primitives, accessor sampling, raw buffer + `.nvdb` Codec::NONE/ZIP round-trip, Full-checksum verify on load (B11)) behind `apps/pwa/src/hybrid-nanovdb.ts`; 19 headers vendored unmodified in `third_party/nanovdb/include/` with LICENSE, SHA-256 pinned in `third_party/nanovdb/README.md`, built to WASM with emscripten + original Han shim. No OpenVDB `.vdb` import, no BLOSC codec, no CUDA. ZIP via zlib (below). | Lazy dynamic import; WASM 402,364 B + JS glue 71,373 B, excluded from SW precache. Panel wiring B10; device NOT VERIFIED. |
| zlib (madler/zlib, via emscripten port `-sUSE_ZLIB=1`) | 1.4 (port tag `v1.4`, `zlibVersion()` measured) | Zlib license (permissive; notice in upstream `zlib.h`) | NanoVDB `Codec::ZIP` compression inside the NanoVDB WASM chunk only (B11); no other use. | Compiled into lazy NanoVDB WASM (+56,922 B vs B09 chunk), excluded from SW precache; device NOT VERIFIED. |

### CC0 asset libraries (Han authorized 2026-12-31)
- Poly Haven (polyhaven.com): all assets CC0; live API use credited in-app
  ("Assets from Poly Haven"). Files fetched on demand, not bundled.
- Kenney (kenney.nl): curated pack catalog, all packs CC0, attribution not
  required (credited in-app anyway). Pack binaries are not bundled; users
  download from kenney.nl and import GLB.
- ambientCG (ambientcg.com): all assets CC0 1.0 (docs.ambientcg.com/license,
  checked 2027-01-01), credit optional (shown in-app). Keyless API v2
  catalog adapter; per-resolution ZIPs fetched on user click, not bundled.
  Browser CORS NOT VERIFIED on device.
- Quaternius (quaternius.com): curated pack catalog only, binaries not
  bundled or redistributed. Most kits CC0, some kits Quaternius Asset
  License (QAL: commercial use OK, no credit, standalone redistribution
  forbidden) — license is per-pack; panel labels every pack
  "CC0/QAL check pack page" (checked 2027-01-01).
- Poly Pizza (poly.pizza): per-model licenses; adapter keeps ONLY CC0 and
  CC-BY (NC/SA/ND dropped), CC-BY attribution shown per model. Free API
  key required, held in memory only, never stored. Files fetched on user
  click, not bundled.


## Plugin wave (2026-12-31)
- three-gpu-pathtracer 0.0.31 — MIT (Garrett Johnson); three-mesh-bvh 0.10.1 — MIT. Lazy chunks, excluded from precache.
- oidn-webgpu 0.7.1 — MIT (pissang); OIDN weights Apache-2.0, not bundled yet.
- EffekseerForWebGL 1.80.8 — MIT (Copyright (c) 2011 Effekseer Project), official release binary vendored unmodified 2026-12-31 (H122): apps/pwa/src/effekseer/effekseer.min.js 168,668 B + effekseer.wasm 1,403,622 B, lazy ?url assets excluded from SW precache; LICENSE + effekseer.d.ts in third_party/effekseer/ (hashes there). Device playback NOT VERIFIED.
- ozz-animation 0.17.0 @ 744eb9d9 — MIT (Copyright (c) 2020 Guillaume Blanc); ACL 2.2.99-dev @ a029bc34 — MIT (Copyright (c) 2017 Nicholas Frechette & Animation Compression Library contributors); RTM 2.4.99-dev @ f3554f25 — MIT (Copyright (c) 2018 Nicholas Frechette). Vendored unmodified 2026-12-31 (H119), runtime sources only, LICENSE files + SHA-256 manifest in third_party/ozz-acl/, built with original Han shim to lazy WASM 587,880 B + JS 9,347 B (apps/pwa/src/plugin-ozz-acl/), excluded from SW precache. Device NOT VERIFIED.
- postprocessing 6.39.7 — Zlib (Copyright (c) 2015 Raoul van Rueschen). EffectComposer/Bloom/Vignette/SMAA/ToneMapping lazy adapter (apps/pwa/src/plugin-postprocessing.ts), peer three >=0.168.0 <0.189.0, ESM 636,860 B / gzip 158,349 B before tree-shaking, excluded from SW precache. Device NOT VERIFIED.
- cannon-es 0.20.0 — MIT (license field + LICENSE in package, checked 2027-01-01). RaycastVehicle lazy adapter (apps/pwa/src/hybrid-cloth-hair-vehicle.ts), dist ESM 346,256 B measured, excluded from SW precache (dynamic import only). Device NOT VERIFIED.
- Cloth/hair/vehicle inspire-only (NOT bundled, no code/assets taken): PositionBasedDynamics (MIT), AMD TressFX (MIT), mesh-2-hair (MIT), any-hair (Apache-2.0), DrivePhysicsLab (MIT). Catalog in packages/core/src/cloth-hair-vehicle-united.ts.
- howler 2.2.4 — MIT (Copyright (c) 2013-2020 James Simpson and GoldFire Studios, Inc.). Spatial playback lazy adapter (apps/pwa/src/plugin-battlefield.ts via plugin-battlefield-lib anchor), excluded from SW precache. Device audio NOT VERIFIED.
- tone 15.1.22 — MIT (Copyright (c) 2014-2020 Yotam Mann). Synth/effects layers lazy adapter (same anchor chunk), excluded from SW precache. Device audio NOT VERIFIED.
- Battlefield inspire-only (NOT bundled): Voro++ modified BSD (C++ Voronoi, own fracture instead), Omnitone Apache-2.0 (dormant), Resonance Audio Apache-2.0 (archived), AllWeatherJS MIT (three <0.188 conflict, not on npm). three-pinata rejected (license undetectable), FMOD/Wwise proprietary rejected.
- Remaining libraries united (2027-01-01, Han "ယူ"): OIDN weights rt_hdr_alb_nrm.tza 1,841,160 B Apache-2.0 (LICENSE.txt vendored public/weights/, sha256 e586ef2ff48d7fbb7611986405220ed8fc5c13ca79bfc40be4dc742fbf959e1a, source pissang/oidn-webgpu v0.7.1); recast-navigation/@recast-navigation/* 0.44.0 MIT (Isaac Mason, Recast/Detour zlib upstream), WASM 340,097 B lazy; @needle-tools/materialx 1.9.0 MIT (Needle Tools) + MaterialX Apache-2.0 (THIRD_PARTY_NOTICES.txt in package), WASM+data 4,872,941 B lazy — note older PolyForm flag in hybrid-usd.ts needs coordinator re-check vs 1.9.0 MIT LICENSE.txt; onnxruntime-web 1.31.1 MIT (Microsoft), WASM EP lazy ort-wasm-simd-threaded.wasm 14,848,852 B, WebGPU jsep NOT default, no model bundled; Basis transcoder Apache-2.0 (BinomialLLC/basis_universal via three 0.188.0 MIT) vendored public/basis/ 584,862 B + KTX2Loader lazy. All excluded from SW precache; device NOT VERIFIED.

## Maul Anim (animation graph / motion matching / IK)
- Maul Anim 0.14.0 @ 889caf8db3001100cd7a72a8f48eaf15ffab9c3e — MIT,
  Copyright (c) 2026 Sirac Ozmen. Vendored `third_party/maul-anim/`
  (src/include/LICENSE/LICENSES), lazy WASM chunk plugin-maul.
  Per-file third-party notices in `third_party/maul-anim/LICENSES/`
  (Apache-2.0-draco, BSD-3 go/libvpx/pytorch, MIT acl/fast_float/godot/
  meshoptimizer/motion-matching/ozz-animation/ufbx/univrm,
  SunPro-fdlibm, Zlib buss-ik/puff).
- FSR/Spark/MuJoCo united (2027-01-01, Han take-all): @pmndrs/upscaler 0.6.2 MIT (AMD FSR portions MIT) + @pmndrs/downsampler 0.1.1 MIT, WebGPU-only lazy, fallback-native labelled NOT upscaled; @sparkjsdev/spark 2.5.0 MIT Gaussian splatting WebGL2 lazy; @mujoco/mujoco 4.2.0 Apache-2.0 real WASM lazy (pendulum/settle/raycast/impulse verified Node), PBD XPBD own subset. All excluded from SW precache; device/Adreno NOT VERIFIED; NOT Unreal/Chaos/Cycles parity.

## Render libraries united (ledger 71, 2027-01-02, Han take-all)
- @bb-studio/ocio 0.0.12 — BSD-3-Clause (Copyright (c) 2026 promto-c; unofficial OpenColorIO WASM bindings, not affiliated/endorsed by the OpenColorIO project) bundling OpenColorIO 2.5.2 BSD-3-Clause (Copyright Contributors to the OpenColorIO Project) + Naga 29.0.0 MIT OR Apache-2.0 (webgpu entry only, NOT imported). No official OCIO npm package exists (checked 2027-01-02). Unpacked 6,459,337 B; ocio-wasm.wasm 4,757,333 B + glue 94,431 B lazy via plugin-lib-ocio, excluded from SW precache. ACES builtin configs; fallback sRGB labelled NOT OCIO/ACES. Device NOT VERIFIED.
- NanoVDB 32.11.0 — already taken B09/B11 (Apache-2.0 vendored, see NanoVDB vendoring section above); ledger 71 catalog entry only, not duplicated, no new bytes.
- Embree 4.5.0 / OSPRay 3.x — Apache-2.0 (RenderKit official), SPIKE BLOCKED, NOT bundled: no npm package, no official browser WASM build (native ISPC/SYCL). Typed contract + labelled three-mesh-bvh 0.10.1 MIT / three-gpu-pathtracer 0.0.31 MIT fallback; never labelled Embree/OSPRay.
- filament 1.53.4 — Apache-2.0 (Google, official npm, google/filament), unpacked 3,862,803 B; filament.wasm 3,562,806 B + filament.js 218,482 B lazy via plugin-lib-filament, excluded from SW precache; transitive gl-matrix (Apache-2.0). WebGL2 benchmark only; Three remains production renderer. Device NOT VERIFIED.

## Modeling libraries (ledger 72, Han take-all 2027-01-02)
- OpenSubdiv 3.6.1 (tag v3_6_1) — Modified Apache-2.0 (LICENSE.txt + NOTICE.txt vendored in third_party/opensubdiv/). Far/Vtr/Sdc subset vendored unmodified (71 files, 1,272,861 B) + original Han shim, built with emscripten to lazy WASM 109,019 B + JS 9,226 B (apps/pwa/src/modeling-libs/opensubdiv.*), excluded from SW precache. No npm WASM package exists (registry 404s checked). @needle-tools/usd's bundled OpenSubdiv 3.6.1 is internal-only (Hydra adaptive-subdivision toggles, no Far API, no canonical mesh in/out), so this is not a duplicate surface. Uniform refinement only; no Bfr/Hbr/OSD GPU. Device NOT VERIFIED.
- mikktspace 1.1.1 — MIT (Copyright (c) 2021 Don McCurdy), npm pinned exact. Real MikkTSpace tangents WASM 41,921 B, lazy dynamic import, excluded from precache. Device NOT VERIFIED.
- xatlas-wasm 0.2.0 — MIT (Copyright (c) 2026 Alexander Klingenbeck); upstream xatlas MIT (Copyright (c) 2018-2020 Jonathan Young, NOTICE in package), npm pinned exact. Real xatlas charting/LSCM/packing WASM 173,401 B + JS 49,938 B, lazy, excluded from precache. xatlas-three rejected as Three-coupled duplicate. Device NOT VERIFIED.
- libigl 2.5.0 @ 6ef11ac MPL2 subset + Eigen 3.4.0 MPL2 subset — MPL-2.0 (LICENSE.MPL2 / COPYING.MPL2 vendored in third_party/libigl/). 66 igl files (cotmatrix, gaussian_curvature, per_vertex_normals closure) + 247 Eigen headers actually included, vendored unmodified + original Han shim, EIGEN_MPL2_ONLY build, lazy WASM 71,837 B + JS 11,394 B, excluded from precache. igl/copyleft GPL modules (cgal/tetgen/quadprog/marching_cubes/opengl2) REJECTED — not vendored/compiled/linked. Device NOT VERIFIED.

## Mesh/format libraries (lane C, 2027-01-02, Han take-all, ledger 73)
- draco3d 1.5.9 — Apache-2.0 (Google Draco; license field in package,
  checked 2027-01-02; full Apache-2.0 text at
  https://www.apache.org/licenses/LICENSE-2.0). Encoder WASM
  360,048 B (gzip 104,579) + glue 50,019 B, decoder WASM 272,672 B
  (gzip 81,648) + glue 55,120 B, lazy via plugin-lib-draco anchor,
  excluded from SW precache. KHR_draco_mesh_compression encode on
  GLB export, decode bridge on canonical GLB import. Draco is lossy
  quantization. three 0.188 DRACOLoader superseded (decode-only, no
  GLTFLoader wiring); @needle-tools/usd bundled Draco notices are
  USD-internal, not reused. Device NOT VERIFIED.
- @gltf-transform/core 4.5.1, @gltf-transform/extensions 4.5.1,
  @gltf-transform/functions 4.5.1 — MIT (Copyright (c) 2024 Don
  McCurdy; LICENSE.md in each package, checked 2027-01-02).
  dist/index.js 209,490 / 257,940 / 230,980 B before tree-shaking,
  lazy via plugin-lib-gltf-transform anchor, excluded from SW
  precache. dedup/prune/draco transforms + ALL_EXTENSIONS import
  registration. Transitive: property-graph 4.1.0 MIT, ktx-parse
  1.1.0 MIT, ndarray 1.1.1 / ndarray-ops 1.2.2 / ndarray-lanczos
  0.3.0 / ndarray-pixels 5.2.0 MIT (plus cwise-compiler, iota-array,
  uniq, is-buffer MIT). ndarray-pixels pulls sharp 0.35.6
  (Apache-2.0, with @img/sharp-* platform binaries) as an
  install-time Node dependency only: its browser entry does not
  import sharp and sharp is not in the shipped bundle (build-output
  grep in lane evidence). Texture-resize functions are not wired.
  Device NOT VERIFIED.

## Hair depth lane (2027-01-02)
- AMD TressFX (GPUOpen-Effects/TressFX): MIT license verified 2027-01-02 via the official GPUOpen-Effects GitHub org listing (TressFX repo tagged MIT). Inspire-only in this lane: NO TressFX code or assets copied or bundled; guide/child strand approach reimplemented clean-room in `packages/core/src/hair-depth.ts` (own XPBD guides in `sim-hair.ts`, own Marschner-ish shading in `hair-shading.ts`, own WGSL/GLSL sources). If TressFX code is ever taken, its MIT copyright/permission notice must be added here first.
- Zero new third-party dependencies added in this lane.

## AI agent libraries (2027-01-02, Han take-all, ledger 78)
- ai 7.1.23 + @ai-sdk/openai-compatible 3.0.112 — Apache-2.0
  (Vercel AI SDK, primary provider/streaming/tool loop).
- zod 4.6.7 — MIT (single deduped schema copy for all peers).
- @openai/agents 0.25.0 — MIT (agent loop/handoff; sandbox and
  realtime subpaths not imported).
- @langchain/core 1.5.7 + @langchain/langgraph 1.8.2 — MIT
  (messages subpath + /web graph entry only).
- @modelcontextprotocol/sdk 1.32.3 — MIT (client + StreamableHTTP
  subpaths only; express/hono server side not bundled).
- @huggingface/transformers 4.4.0 — Apache-2.0 (offline ML;
  shares onnxruntime-web 1.31.1 MIT with existing ONNX plugin;
  model weights NOT bundled; sharp/onnxruntime-node install-time
  only, not shipped).
All lazy via plugin-ai-agent-libs panel chunk, precache-excluded.
Device NOT VERIFIED.
## Render gap C lane (ledger 78, 2027-01-02)
- Zero new third-party dependencies. New take is addons already
  inside the installed three 0.188.0 package (MIT, see three
  entry above): examples/jsm LUTPass (2,238 B source),
  BokehPass (5,532 B + BokehShader 5,934 B), SMAAPass
  (50,379 B + SMAAShader 15,014 B), EffectComposer/RenderPass/
  OutputPass, lazy via apps/pwa/src/plugin-lib-three-addons.ts
  anchor, excluded from SW precache by the "plugin-" rule.
  Device/Adreno NOT VERIFIED.