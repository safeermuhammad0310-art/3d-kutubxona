import bpy, sys, glob, os
args = sys.argv[sys.argv.index('--') + 1:]
src, dst = args
os.makedirs(dst, exist_ok=True)
for f in sorted(glob.glob(src + '/*.usda')):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.wm.usd_import(filepath=f)
    out = os.path.join(dst, os.path.basename(f).replace('.usda', '.glb').replace('S_', '', 1))
    bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_apply=True)
    print('OK', out)
