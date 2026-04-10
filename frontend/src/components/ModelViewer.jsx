import { useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Center, OrbitControls } from "@react-three/drei";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";
import * as THREE from "three";

function MeshPreview({ file }) {
  const [geometry, setGeometry] = useState(null);

  useEffect(() => {
    if (!file) {
      setGeometry(null);
      return;
    }

    const loader = new STLLoader();
    const reader = new FileReader();
    let nextGeometry = null;

    reader.onload = () => {
      try {
        const parsedGeometry = loader.parse(reader.result);
        parsedGeometry.computeVertexNormals();
        nextGeometry = parsedGeometry;
        setGeometry(parsedGeometry);
      } catch {
        setGeometry(null);
      }
    };

    reader.onerror = () => {
      setGeometry(null);
    };

    reader.readAsArrayBuffer(file);

    return () => {
      if (nextGeometry) {
        nextGeometry.dispose();
      }
    };
  }, [file]);

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#c75d2c",
        metalness: 0.1,
        roughness: 0.65
      }),
    []
  );

  if (!geometry) {
    return null;
  }

  return (
    <Center>
      <mesh geometry={geometry} material={material} rotation={[-Math.PI / 2, 0, 0]} />
    </Center>
  );
}

function ModelViewer({ file }) {
  return (
    <div className="viewer-shell">
      <div className="viewer-header">
        <h2>Предпросмотр STL</h2>
        <p>{file ? file.name : "Файл пока не выбран"}</p>
      </div>

      {!file ? (
        <div className="viewer-empty">Предпросмотр появится после выбора STL-файла.</div>
      ) : (
        <div className="viewer-canvas">
          <Canvas camera={{ position: [120, 90, 120], fov: 45 }}>
            <color attach="background" args={["#f8f4ee"]} />
            <ambientLight intensity={1.4} />
            <directionalLight position={[50, 80, 60]} intensity={1.5} />
            <directionalLight position={[-40, -20, -30]} intensity={0.5} />
            <gridHelper args={[200, 20, "#d5c5b8", "#eadfd6"]} />
            <axesHelper args={[80]} />
            <MeshPreview file={file} />
            <OrbitControls enableDamping />
          </Canvas>
        </div>
      )}
    </div>
  );
}

export default ModelViewer;
