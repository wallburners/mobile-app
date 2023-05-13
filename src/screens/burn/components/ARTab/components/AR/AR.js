import { useState, useEffect } from 'react';
import { View, Text } from 'react-native';

import { EngineView, useEngine } from '@babylonjs/react-native';
import {
  Scene,
  Vector3,
  SceneLoader,
  TransformNode,
  MeshBuilder,
  PointerEventTypes,
  PointerDragBehavior,
  StandardMaterial,
  WebXRTrackingState,
} from '@babylonjs/core';
import '@babylonjs/loaders';
import Loader from '../../../../../../components/Loader/Loader';
import { theme } from '../../../../../../utils/theme';

const AR = (props) => {
  const engine = useEngine();
  const [camera, setCamera] = useState();
  const [trackingState, setTrackingState] = useState();
  const [rootNode, setRootNode] = useState();
  const [scene, setScene] = useState();
  const [xrSession, setXrSession] = useState();
  const [meshLoaded, setMeshLoaded] = useState(false);

  function makeNonPickable(node) {
    node.isPickable = false;
    node.getChildMeshes().forEach((m) => { m.isPickable = false; });
  }

  function syncBoxToBoundingVectors(box, { min, max }) {
    box.setAbsolutePosition(new Vector3(
      (min.x + max.x) / 2,
      (min.y + max.y) / 2,
      (min.z + max.z) / 2,
    ));
  }

  function createBoundingBox(mesh) {
    const { min, max } = mesh.getHierarchyBoundingVectors();
    const width = max.x - min.x;
    const height = max.y - min.y;
    const depth =  max.z - min.z;
    console.log(width, height, depth);
    const box = MeshBuilder.CreateBox(
      "box",
      { width, height, depth },
      mesh.getScene(),
    );
    box.material = new StandardMaterial("mat", mesh.getScene());
    box.material.alpha = 0;
    box.parent = mesh.parent;
    const pointerDragBehavior = new PointerDragBehavior({});
    box.addBehavior(pointerDragBehavior);
    pointerDragBehavior.onDragStartObservable.add((event) => {
      box.material.alpha = props.dragBoxAlpha ?? 0;
    });
    pointerDragBehavior.onDragObservable.add((event) => {
      mesh.setAbsolutePosition(event.delta.add(mesh.getAbsolutePosition()));
    });
    pointerDragBehavior.onDragEndObservable.add((event) => {
      box.material.alpha = 0;
      syncBoxToBoundingVectors(box, mesh.getHierarchyBoundingVectors());
    });

    syncBoxToBoundingVectors(box, { min, max });
    return { box, height };
  }

  useEffect(() => {
    console.log(`use effect: ${engine}`);
    if (engine) {
      const scene = new Scene(engine);
      setScene(scene);

      console.debug('pre createDefaultXR');
      scene.createDefaultXRExperienceAsync({
        disableDefaultUI: true,
        disableTeleportation: true,
        pointerSelectionOptions: {
          enablePointerSelectionOnAllControllers: true,
        },
      }).then((xr) => {
        console.debug('pre enterXR');
        xr.baseExperience.enterXRAsync(
          'immersive-ar',
          'unbounded',
          xr.renderTarget,
        ).then((session) => {
          console.debug('pre setXrSession');
          setXrSession(session);
          session.onXRSessionEnded.add(() => {
            setXrSession(undefined);
            setTrackingState(undefined);
          })

          setTrackingState(xr.baseExperience.camera.trackingState);
          xr.baseExperience.camera.onTrackingStateChanged.add((newTrkState) => {
            setTrackingState(newTrkState);
          });

          scene.createDefaultCamera(true);
          setCamera(scene.activeCamera);
          scene.createDefaultLight(true);
          const rootNode = new TransformNode('Root Container', scene);
          setRootNode(rootNode);
   
          const cameraRay = scene.activeCamera.getForwardRay(1);
          console.debug(`importing AR file ${props.uri}`);
          SceneLoader.ImportMeshAsync('', props.uri).then((result) => {
            const mesh = result.meshes[0];
            mesh.parent = rootNode;
            makeNonPickable(mesh);
            const { box } = createBoundingBox(mesh);
            rootNode.rotate(Vector3.Down(), Math.PI);
            rootNode.position = cameraRay.origin.add(cameraRay.direction.scale(cameraRay.length)).add(Vector3.Down());

            let pinch = {};
            let rotate;
            scene.onPointerObservable.add((ptrInfo) => {
              let msg = '';
              const { pointerId, x, y } = ptrInfo.event;
              switch (ptrInfo.type) {
   	            case PointerEventTypes.POINTERDOWN:
                  msg += `PTR DWN${pointerId}`;
                  if (pointerId === 0) {
                    pinch = { x0: x, y0: y };
                    if (!ptrInfo.pickInfo.hit) {
                      rotate = x;
                    }
                  } else if (pointerId === 1) {
                    pinch.start = Math.sqrt((pinch.x0 - x) ** 2 + (pinch.y0 - y) ** 2);
                    pinch.x1 = x;
                    pinch.y1 = y;
                    pinch.originScaling = rootNode.scaling;
                  } else {
                    pinch = {};
                  }
                  break;
                case PointerEventTypes.POINTERUP:
                  msg += `PTR UP${pointerId}`;
                  pinch = {};
                  rotate = undefined;
                  break;
                case PointerEventTypes.POINTERMOVE:
                  msg += `PTR MV${pointerId} ${x} ${y}`;
                  if (pointerId === 0) {
                    pinch.x0 = x;
                    pinch.y0 = y;
                  } else if (pointerId === 1) {
                    pinch.x1 = x;
                    pinch.y1 = y;
                  }
                  if (pinch.start) {
                    const currentPinch = Math.sqrt((pinch.x0 - pinch.x1) ** 2 + (pinch.y0 - pinch.y1) ** 2);
                    const pinchRatio = currentPinch / pinch.start;
                    const newScale = pinch.originScaling.scale(pinchRatio);
                    msg += ` pinchRatio: ${pinchRatio}, originScaling: ${pinch.originScaling}`;
                    rootNode.scaling = newScale;
                  } else if (rotate) {
                    mesh.rotate(Vector3.Down(), (x - rotate) * 0.005);
                    syncBoxToBoundingVectors(
                      box,
                      mesh.getHierarchyBoundingVectors(),
                    );
                    rotate = x;
                  }
                  break;
              }
              console.debug(msg);
            });
            scene.onReadyObservable.addOnce(() => {
              scene.onAfterRenderObservable.addOnce(() => {
                setMeshLoaded(true);
              });
            });
          });
        });
      });

    }
  }, [engine]);

  return (
    <>
      <View style={props.style}>
        <View style={{flex: 1}}>
          <EngineView camera={camera} displayFrameRate={false} antiAliasing={2}/>
          { trackingState !== WebXRTrackingState.TRACKING && !meshLoaded &&
            <View style={{position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'center', alignItems: 'center'}}>
              <Loader size="large" color={theme.selectedTabColor} />
            </View>
          }
        </View>
      </View>
    </>
  );
};

export default AR;
