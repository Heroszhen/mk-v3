import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-dancer',
  styleUrl: './dancer.scss',
  templateUrl: './dancer.html',
})
export class Dancer {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => void this.init());
  }

  private async init(): Promise<void> {
    const THREE = await import('three');
    const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
    const { VRMLoaderPlugin, VRMUtils } = await import('@pixiv/three-vrm');

    const canvas = this.canvas().nativeElement;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      30,
      canvas.clientWidth / canvas.clientHeight,
      0.1,
      20,
    );
    camera.position.set(0, 1.3, 3.2);
    camera.lookAt(0, 1, 0);
    scene.add(new THREE.AmbientLight(0xffffff, 1.5));

    const loader = new GLTFLoader();
    loader.register((parser) => new VRMLoaderPlugin(parser));
    const gltf = await loader.loadAsync('/models/blonde.vrm');
    const vrm = gltf.userData['vrm'];
    VRMUtils.rotateVRM0(vrm);
    scene.add(vrm.scene);
    const { loadMixamoAnimation } = await import('./mixamo');
    const clip = await loadMixamoAnimation('/models/dance.fbx', vrm);
    const mixer = new THREE.AnimationMixer(vrm.scene);
    mixer.clipAction(clip).play();

    const clock = new THREE.Clock();
    renderer.setAnimationLoop(() => {
      const delta = clock.getDelta();
      mixer.update(delta);
      vrm.update(delta);
      renderer.render(scene, camera);
    });

    this.destroyRef.onDestroy(() => {
      renderer.setAnimationLoop(null);
      renderer.dispose();
      VRMUtils.deepDispose(vrm.scene);
    });
  }
}
