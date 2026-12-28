import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import type { VRM, VRMHumanBoneName } from '@pixiv/three-vrm';

const rigMap: Record<string, VRMHumanBoneName> = {
  mixamorigHips: 'hips',
  mixamorigSpine: 'spine',
  mixamorigSpine1: 'chest',
  mixamorigSpine2: 'upperChest',
  mixamorigNeck: 'neck',
  mixamorigHead: 'head',
  mixamorigLeftShoulder: 'leftShoulder',
  mixamorigLeftArm: 'leftUpperArm',
  mixamorigLeftForeArm: 'leftLowerArm',
  mixamorigLeftHand: 'leftHand',
  mixamorigRightShoulder: 'rightShoulder',
  mixamorigRightArm: 'rightUpperArm',
  mixamorigRightForeArm: 'rightLowerArm',
  mixamorigRightHand: 'rightHand',
  mixamorigLeftUpLeg: 'leftUpperLeg',
  mixamorigLeftLeg: 'leftLowerLeg',
  mixamorigLeftFoot: 'leftFoot',
  mixamorigLeftToeBase: 'leftToes',
  mixamorigRightUpLeg: 'rightUpperLeg',
  mixamorigRightLeg: 'rightLowerLeg',
  mixamorigRightFoot: 'rightFoot',
  mixamorigRightToeBase: 'rightToes',
};

export async function loadMixamoAnimation(url: string, vrm: VRM): Promise<THREE.AnimationClip> {
  const asset = await new FBXLoader().loadAsync(url);
  const clip = THREE.AnimationClip.findByName(asset.animations, 'mixamo.com');
  if (!clip) {
    throw new Error(`Aucune animation dans ${url}`);
  }
  const tracks: THREE.KeyframeTrack[] = [];

  const restRotationInverse = new THREE.Quaternion();
  const parentRestWorldRotation = new THREE.Quaternion();
  const quat = new THREE.Quaternion();
  const vec = new THREE.Vector3();

  const motionHips = asset.getObjectByName('mixamorigHips');
  const vrmHips = vrm.humanoid.getNormalizedBoneNode('hips');
  if (!motionHips || !vrmHips) {
    throw new Error("Os des hanches introuvable dans le modèle ou l'animation");
  }

  const motionHipsHeight = motionHips.position.y;
  const vrmHipsY = vrmHips.getWorldPosition(vec).y;
  const vrmRootY = vrm.scene.getWorldPosition(vec).y;
  const hipsScale = Math.abs(vrmHipsY - vrmRootY) / motionHipsHeight;

  for (const track of clip.tracks) {
    const [rigName, property] = track.name.split('.');
    const boneName = rigMap[rigName];
    const vrmNodeName = boneName ? vrm.humanoid.getNormalizedBoneNode(boneName)?.name : undefined;
    const rigNode = asset.getObjectByName(rigName);
    if (!vrmNodeName || !rigNode?.parent) {
      continue;
    }

    rigNode.getWorldQuaternion(restRotationInverse).invert();
    rigNode.parent.getWorldQuaternion(parentRestWorldRotation);

    if (track instanceof THREE.QuaternionKeyframeTrack) {
      const values = track.values.slice();
      for (let i = 0; i < values.length; i += 4) {
        quat
          .fromArray(values, i)
          .premultiply(parentRestWorldRotation)
          .multiply(restRotationInverse);
        quat.toArray(values, i);
      }
      tracks.push(
        new THREE.QuaternionKeyframeTrack(`${vrmNodeName}.${property}`, track.times, values),
      );
    } else if (track instanceof THREE.VectorKeyframeTrack) {
      const values = track.values.map((v, i) => (i % 3 === 1 ? v * hipsScale : 0));
      tracks.push(new THREE.VectorKeyframeTrack(`${vrmNodeName}.${property}`, track.times, values));
    }
  }

  return new THREE.AnimationClip('dance', clip.duration, tracks);
}
