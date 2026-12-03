# v161 preview: clean adult female body

Replaces the body adapted from a tank top and shorts with an adult MakeHuman/MPFB mesh and its natural skin UV atlas. Both existing female faces, five hair colors, character selectors, Rocketbox rig and animation names remain available. Casual clothes and coats retain their original fitted models.

Red and black lingerie, bikini and one-piece meshes are rebuilt against the new anatomy. Cup linings preserve coverage, back straps meet their bands, and the running arm path clears the fuller torso. The short head/body join is smoothed and uses a coherent spine-to-head weight blend. Skin roughness is 0.65; barefoot grounding is corrected. Ten GLBs and six external outfit maps are replaced.

## Sources and licenses

- MakeHuman/MPFB adult female base and core skin: CC0 output. Source and skin are embedded in tools/female-body/adult-female.blend. [License](https://static.makehumancommunity.org/about/license.html), [asset packs](https://static.makehumancommunity.org/assets/assetpacks.html), [MPFB export guidance](https://static.makehumancommunity.org/mpfb/docs/exporting.html).
- Existing Microsoft Rocketbox faces, hair and animation inputs: MIT. Existing notices still apply to the composite game GLBs.
- Also researched Blender Studio Human Base Meshes (CC0 anatomy reference) and MB-Lab (AGPL output terms); neither is included in this build. No paid assets were purchased.

## Validation

151 automated checks passed, 0 failed, 0 skipped:

- 128 garment fit samples: both women, red/black lingerie, bikini and one-piece, four times each in idle/walk/run/sit. The probes use the final packaged GLBs after decoding meshopt, including their quantized positions and weights. No sampled garment vertex is more than 4 mm beneath the skin; fitted surfaces remain within 20 mm. These thresholds include inner fabric thickness and do not prove every animation frame.
- 18 asset checks: finite UVs/normals, normalized weights, valid indices and four animations; new body metadata and preserved face UV spans; unchanged casual/coat hashes; four male swim assets.
- 5 runtime checks: saved female selectors, child audience coverage guards, male/female separation and existing casual/coat paths.

32 studio contact sheets cover idle/walk/run/sit in both lingerie sets, bikini, one-piece, casual clothes and coat, using the game's materials and texture switching. Before/after image: workspace/female-body-v161/before-after.png. Validation details and build scripts are in tools/female-body.

## Release status and limits

Local preview only; not pushed or deployed. Includes the pending v159 window fix and v160 Old Town exit confirmation. Publishing requires the user's approval.

The existing rear hair-card seam is still visible at close range. Physical-phone rendering and live two-player sessions have not been checked for this build. Fit checks sample poses and do not establish that clipping is impossible in every frame or future animation.
