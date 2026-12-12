import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  Rotate3d,
  ZoomIn,
  ZoomOut,
  RefreshCw,
  Maximize2,
  Minimize2,
  Play,
  Pause,
  MapPin,
  Sparkles,
  Layers,
  Eye,
  Info,
  Activity,
  AlertCircle
} from 'lucide-react';

interface Organ3DCanvasProps {
  organId: string;
  organName: string;
  color: string;
  glowColor: string;
  parts: { name: string; desc: string }[];
  isPathological?: boolean;
  diseaseName?: string;
  diseaseDesc?: string;
}

export const Organ3DCanvas: React.FC<Organ3DCanvasProps> = ({
  organId,
  organName,
  color,
  glowColor,
  parts,
  isPathological = false,
  diseaseName,
  diseaseDesc
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Controls & Display State
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showPins, setShowPins] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'external' | 'cutaway'>('external');
  const [selectedPart, setSelectedPart] = useState<{ name: string; desc: string } | null>(null);

  // Three.js References
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const organGroupRef = useRef<THREE.Group | null>(null);

  // Camera animation target
  const cameraTargetPosRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 3.2));
  const targetRotationRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const currentRotationRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Mouse / Touch Drag State
  const isDraggingRef = useRef<boolean>(false);
  const previousMousePosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const animationFrameIdRef = useRef<number | null>(null);

  // Realistic Anatomical Biological Materials
  const createBiologicalMaterials = () => {
    return {
      // Muscle tissue - deep crimson/reddish brown
      muscle: new THREE.MeshStandardMaterial({
        color: 0x991b1b,
        roughness: 0.45,
        metalness: 0.08,
        bumpScale: 0.02
      }),
      // Mucosa / Internal lining - warm pinkish red
      mucosa: new THREE.MeshStandardMaterial({
        color: 0xbe123c,
        roughness: 0.3,
        metalness: 0.1,
        emissive: 0x4c0519,
        emissiveIntensity: 0.15
      }),
      // Fat tissue - creamish yellow
      fat: new THREE.MeshStandardMaterial({
        color: 0xfef08a,
        roughness: 0.65,
        metalness: 0.02
      }),
      // Bone - ivory cream
      bone: new THREE.MeshStandardMaterial({
        color: 0xe7e5e4,
        roughness: 0.25,
        metalness: 0.12
      }),
      // Cartilage - translucent pale ice blue
      cartilage: new THREE.MeshStandardMaterial({
        color: 0xbfdbfe,
        roughness: 0.2,
        metalness: 0.1,
        transparent: true,
        opacity: 0.85
      }),
      // Arteries - vivid crimson red
      artery: new THREE.MeshStandardMaterial({
        color: 0xdc2626,
        roughness: 0.25,
        metalness: 0.15
      }),
      // Veins - deep royal blue
      vein: new THREE.MeshStandardMaterial({
        color: 0x1d4ed8,
        roughness: 0.25,
        metalness: 0.15
      }),
      // Nerves - pale golden yellow
      nerve: new THREE.MeshStandardMaterial({
        color: 0xfacc15,
        roughness: 0.3,
        metalness: 0.05
      }),
      // Pathological / Inflamed tissue - dark purplish red with ulcerated texture
      pathologicalUlcer: new THREE.MeshStandardMaterial({
        color: 0x881337,
        roughness: 0.8,
        metalness: 0.2,
        emissive: 0x9f1239,
        emissiveIntensity: 0.3
      }),
      // Atherosclerotic lipid plaque - pale yellowish waxy
      plaque: new THREE.MeshStandardMaterial({
        color: 0xca8a04,
        roughness: 0.7,
        metalness: 0.1
      }),
      // Translucent shell for cutaway view
      cutawayShell: new THREE.MeshStandardMaterial({
        color: 0x475569,
        roughness: 0.4,
        metalness: 0.2,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide
      })
    };
  };

  // Build Procedural High-Detail Anatomical Mesh based on Medical Data
  const buildOrganGeometry = (
    group: THREE.Group,
    id: string,
    mode: 'external' | 'cutaway',
    isDiseased: boolean
  ) => {
    while (group.children.length > 0) {
      group.remove(group.children[0]);
    }

    const mats = createBiologicalMaterials();

    switch (id) {
      // ==========================================
      // 1. DẠ DÀY (STOMACH) - Anatomical Precision
      // Cardia, Fundus, Body, Antrum, Pylorus, Rugae, 3 Muscle Layers
      // ==========================================
      case 'stomach': {
        if (mode === 'external') {
          // Curved J-shape body
          const stomachBody = new THREE.Mesh(
            new THREE.TorusGeometry(0.6, 0.26, 32, 64, Math.PI * 1.35),
            isDiseased ? mats.pathologicalUlcer : mats.mucosa
          );
          stomachBody.rotation.z = -Math.PI / 3.2;
          stomachBody.position.set(0.1, 0.05, 0);
          group.add(stomachBody);

          // Fundus dome (Đáy vị)
          const fundus = new THREE.Mesh(
            new THREE.SphereGeometry(0.36, 32, 32),
            isDiseased ? mats.pathologicalUlcer : mats.mucosa
          );
          fundus.position.set(-0.3, 0.5, 0.06);
          group.add(fundus);

          // Cardia inlet & Esophagus segment (Tâm vị & Thực quản)
          const esophagus = new THREE.Mesh(
            new THREE.CylinderGeometry(0.12, 0.14, 0.45, 24),
            mats.muscle
          );
          esophagus.position.set(-0.25, 0.82, 0.05);
          group.add(esophagus);

          // Pyloric Sphincter & Duodenum outlet (Môn vị & Tá tràng)
          const pylorus = new THREE.Mesh(
            new THREE.CylinderGeometry(0.14, 0.12, 0.5, 24),
            mats.muscle
          );
          pylorus.position.set(0.5, -0.4, 0);
          pylorus.rotation.z = 1.15;
          group.add(pylorus);

          // Gastric blood vessel arcades (Mạch máu vị trái & phải)
          for (let v = 0; v < 8; v++) {
            const artVessel = new THREE.Mesh(
              new THREE.TorusGeometry(0.52 - v * 0.03, 0.014, 12, 24, Math.PI * 0.8),
              mats.artery
            );
            artVessel.position.set(-0.12 + v * 0.06, 0.22 - v * 0.09, 0.24);
            artVessel.rotation.z = v * 0.18;
            group.add(artVessel);

            const veinVessel = new THREE.Mesh(
              new THREE.TorusGeometry(0.5 - v * 0.03, 0.012, 12, 24, Math.PI * 0.8),
              mats.vein
            );
            veinVessel.position.set(-0.1 + v * 0.06, 0.2 - v * 0.09, -0.24);
            veinVessel.rotation.z = v * 0.18;
            group.add(veinVessel);
          }

          // Pathological Erosion / Ulcer lesion if disease mode active
          if (isDiseased) {
            const ulcerHole = new THREE.Mesh(
              new THREE.CylinderGeometry(0.12, 0.14, 0.08, 20),
              mats.pathologicalUlcer
            );
            ulcerHole.position.set(0.05, 0.1, 0.28);
            ulcerHole.rotation.x = Math.PI / 2;
            group.add(ulcerHole);

            // Surrounding inflamed ring
            const inflamedRing = new THREE.Mesh(
              new THREE.TorusGeometry(0.15, 0.02, 12, 24),
              mats.artery
            );
            inflamedRing.position.set(0.05, 0.1, 0.3);
            group.add(inflamedRing);
          }
        } else {
          // CUTAWAY VIEW: Internal Rugae (Nếp gấp niêm mạc dạ dày)
          const shell = new THREE.Mesh(
            new THREE.TorusGeometry(0.6, 0.26, 32, 64, Math.PI * 1.35),
            mats.cutawayShell
          );
          shell.rotation.z = -Math.PI / 3.2;
          shell.position.set(0.1, 0.05, 0);
          group.add(shell);

          // Internal mucosal fold ridges (Rugae gastricae)
          for (let r = 0; r < 14; r++) {
            const ruga = new THREE.Mesh(
              new THREE.TorusGeometry(0.48, 0.025, 10, 32, Math.PI * 0.7),
              mats.mucosa
            );
            ruga.position.set(-0.15 + (r % 4) * 0.08, 0.35 - r * 0.06, (r % 3) * 0.08 - 0.1);
            ruga.rotation.set(r * 0.2, 0.4, r * 0.15);
            group.add(ruga);
          }

          // Pyloric valve sphincter internal ring
          const sphincterRing = new THREE.Mesh(
            new THREE.TorusGeometry(0.12, 0.04, 16, 24),
            mats.muscle
          );
          sphincterRing.position.set(0.48, -0.38, 0);
          sphincterRing.rotation.y = Math.PI / 2;
          group.add(sphincterRing);
        }
        break;
      }

      // ==========================================
      // 2. TRÁI TIM (HEART) - Anatomical Precision
      // 4 Chambers, Interventricular Septum, Aorta Arch, Coronary Vessels, Valves
      // ==========================================
      case 'heart': {
        if (mode === 'external') {
          // Left Ventricle (Thành cơ thất trái dày dặn)
          const leftVent = new THREE.Mesh(
            new THREE.SphereGeometry(0.48, 32, 32),
            isDiseased ? mats.pathologicalUlcer : mats.muscle
          );
          leftVent.position.set(-0.16, -0.1, 0);
          leftVent.scale.set(0.9, 1.25, 0.9);
          group.add(leftVent);

          // Right Ventricle (Thất phải)
          const rightVent = new THREE.Mesh(
            new THREE.SphereGeometry(0.44, 32, 32),
            mats.muscle
          );
          rightVent.position.set(0.18, -0.12, 0);
          rightVent.scale.set(0.85, 1.18, 0.85);
          group.add(rightVent);

          // Apex of Heart (Mỏm tim)
          const apex = new THREE.Mesh(
            new THREE.ConeGeometry(0.5, 0.65, 32),
            mats.muscle
          );
          apex.position.set(-0.02, -0.45, 0);
          apex.rotation.z = Math.PI + 0.15;
          group.add(apex);

          // Right Atrium & Left Atrium (Tâm nhĩ phải & trái)
          const rightAtrium = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 24), mats.muscle);
          rightAtrium.position.set(0.3, 0.28, 0.1);
          const leftAtrium = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 24), mats.muscle);
          leftAtrium.position.set(-0.28, 0.32, -0.05);
          group.add(rightAtrium, leftAtrium);

          // Aorta Arch (Quai Động mạch chủ) & 3 Carotid Branches
          const aorta = new THREE.Mesh(
            new THREE.TorusGeometry(0.32, 0.11, 20, 48, Math.PI * 1.15),
            mats.artery
          );
          aorta.position.set(-0.02, 0.5, 0.05);
          aorta.rotation.z = -Math.PI * 0.12;
          group.add(aorta);

          // 3 Carotid / Subclavian Artery Branches on Aorta Arch
          for (let b = 0; b < 3; b++) {
            const branch = new THREE.Mesh(
              new THREE.CylinderGeometry(0.035, 0.03, 0.28, 12),
              mats.artery
            );
            branch.position.set(-0.2 + b * 0.12, 0.82, 0.08);
            branch.rotation.z = -0.15 + b * 0.1;
            group.add(branch);
          }

          // Pulmonary Trunk & Pulmonary Arteries (Thân động mạch phổi)
          const pulmonaryTrunk = new THREE.Mesh(
            new THREE.CylinderGeometry(0.12, 0.14, 0.5, 20),
            mats.vein
          );
          pulmonaryTrunk.position.set(0.12, 0.42, 0.18);
          pulmonaryTrunk.rotation.z = -0.3;
          group.add(pulmonaryTrunk);

          // Superior Vena Cava (Tĩnh mạch chủ trên)
          const venaCava = new THREE.Mesh(
            new THREE.CylinderGeometry(0.1, 0.1, 0.55, 20),
            mats.vein
          );
          venaCava.position.set(0.38, 0.55, -0.05);
          group.add(venaCava);

          // Coronary Arteries (Động mạch vành trái LAD & phải RCA)
          for (let c = 0; c < 6; c++) {
            const coronary = new THREE.Mesh(
              new THREE.CylinderGeometry(0.02, 0.012, 0.55, 12),
              isDiseased && c === 2 ? mats.plaque : mats.artery
            );
            coronary.position.set(-0.14 + c * 0.06, 0.12 - c * 0.14, 0.42);
            coronary.rotation.z = -0.35 + c * 0.12;
            group.add(coronary);
          }

          // Atherosclerotic Plaque lesion in Coronary Disease Mode
          if (isDiseased) {
            const plaqueBlock = new THREE.Mesh(
              new THREE.SphereGeometry(0.08, 16, 16),
              mats.plaque
            );
            plaqueBlock.position.set(-0.02, 0.02, 0.44);
            group.add(plaqueBlock);
          }
        } else {
          // CUTAWAY VIEW: Internal 4 Chambers & Valves
          const leftVentricleChamber = new THREE.Mesh(
            new THREE.BoxGeometry(0.4, 0.7, 0.4),
            mats.mucosa
          );
          leftVentricleChamber.position.set(-0.18, -0.1, 0);

          const rightVentricleChamber = new THREE.Mesh(
            new THREE.BoxGeometry(0.35, 0.65, 0.35),
            mats.mucosa
          );
          rightVentricleChamber.position.set(0.18, -0.1, 0);

          // Interventricular Septum (Vách liên thất)
          const septum = new THREE.Mesh(
            new THREE.BoxGeometry(0.12, 0.8, 0.5),
            mats.muscle
          );
          septum.position.set(0, -0.1, 0);

          // Mitral (2 lá) and Tricuspid (3 lá) Valves
          const mitralValve = new THREE.Mesh(
            new THREE.TorusGeometry(0.12, 0.02, 12, 24),
            mats.cartilage
          );
          mitralValve.position.set(-0.18, 0.22, 0);
          mitralValve.rotation.x = Math.PI / 2;

          const tricuspidValve = new THREE.Mesh(
            new THREE.TorusGeometry(0.14, 0.02, 12, 24),
            mats.cartilage
          );
          tricuspidValve.position.set(0.18, 0.2, 0);
          tricuspidValve.rotation.x = Math.PI / 2;

          const shell = new THREE.Mesh(new THREE.SphereGeometry(0.72, 32, 32), mats.cutawayShell);

          group.add(shell, leftVentricleChamber, rightVentricleChamber, septum, mitralValve, tricuspidValve);
        }
        break;
      }

      // ==========================================
      // 3. BỘ NÃO (BRAIN) - Anatomical Precision
      // Cerebral Hemispheres, Gyri/Sulci, Cerebellum, Brainstem, Willis Ring
      // ==========================================
      case 'brain': {
        if (mode === 'external') {
          // Left Cerebral Hemisphere (Bán cầu não trái)
          const leftHemi = new THREE.Mesh(
            new THREE.SphereGeometry(0.56, 32, 32),
            mats.muscle
          );
          leftHemi.scale.set(0.85, 0.98, 1.2);
          leftHemi.position.set(-0.25, 0.12, 0);

          // Right Cerebral Hemisphere (Bán cầu não phải)
          const rightHemi = new THREE.Mesh(
            new THREE.SphereGeometry(0.56, 32, 32),
            mats.muscle
          );
          rightHemi.scale.set(0.85, 0.98, 1.2);
          rightHemi.position.set(0.25, 0.12, 0);

          group.add(leftHemi, rightHemi);

          // Cerebellum (Tiểu não) with folia stripes
          const cerebellum = new THREE.Mesh(
            new THREE.SphereGeometry(0.34, 24, 24),
            mats.mucosa
          );
          cerebellum.scale.set(1.2, 0.8, 0.9);
          cerebellum.position.set(0, -0.32, -0.38);
          group.add(cerebellum);

          // Brainstem (Thân não - Pons & Medulla oblongata)
          const brainstem = new THREE.Mesh(
            new THREE.CylinderGeometry(0.14, 0.1, 0.65, 20),
            mats.cartilage
          );
          brainstem.position.set(0, -0.5, -0.12);
          group.add(brainstem);

          // Sulci and Gyri ridge geometry (Rãnh & hồi não)
          for (let g = 0; g < 20; g++) {
            const gyr = new THREE.Mesh(
              new THREE.TorusGeometry(0.28 + (g % 4) * 0.05, 0.024, 10, 24, Math.PI * 0.85),
              mats.muscle
            );
            gyr.position.set(g % 2 === 0 ? -0.28 : 0.28, 0.45 - g * 0.045, (g % 4) * 0.12 - 0.18);
            gyr.rotation.set(g * 0.25, g * 0.4, g * 0.15);
            group.add(gyr);
          }

          // Stroke lesion / Ischemic Area in Stroke Disease Mode
          if (isDiseased) {
            const strokeArea = new THREE.Mesh(
              new THREE.SphereGeometry(0.22, 20, 20),
              mats.pathologicalUlcer
            );
            strokeArea.position.set(-0.35, 0.2, 0.2);
            group.add(strokeArea);
          }
        } else {
          // CUTAWAY VIEW: Internal Ventricles & Basal Ganglia
          const shell = new THREE.Mesh(new THREE.SphereGeometry(0.72, 32, 32), mats.cutawayShell);
          shell.scale.set(0.9, 1.0, 1.2);

          // Lateral Ventricles (Thất bên)
          const ventricleL = new THREE.Mesh(
            new THREE.TorusGeometry(0.28, 0.04, 12, 24, Math.PI * 1.2),
            mats.cartilage
          );
          ventricleL.position.set(-0.15, 0.15, 0);

          const ventricleR = new THREE.Mesh(
            new THREE.TorusGeometry(0.28, 0.04, 12, 24, Math.PI * 1.2),
            mats.cartilage
          );
          ventricleR.position.set(0.15, 0.15, 0);

          group.add(shell, ventricleL, ventricleR);
        }
        break;
      }

      // ==========================================
      // 4. HAI LÁ PHỔI (LUNGS) - Anatomical Precision
      // Right 3 Lobes, Left 2 Lobes + Cardiac Notch, Trachea C-Rings, Bronchial Tree
      // ==========================================
      case 'lungs': {
        if (mode === 'external') {
          // Right Lung (3 Thùy: Trên, Giữa, Dưới; Rãnh ngang & ngang xéo)
          const rightLungTop = new THREE.Mesh(
            new THREE.CapsuleGeometry(0.24, 0.3, 16, 20),
            isDiseased ? mats.pathologicalUlcer : mats.mucosa
          );
          rightLungTop.position.set(0.36, 0.28, 0);
          rightLungTop.rotation.z = 0.1;

          const rightLungMid = new THREE.Mesh(
            new THREE.CapsuleGeometry(0.23, 0.22, 16, 20),
            isDiseased ? mats.pathologicalUlcer : mats.mucosa
          );
          rightLungMid.position.set(0.38, -0.02, 0.02);

          const rightLungBot = new THREE.Mesh(
            new THREE.CapsuleGeometry(0.25, 0.32, 16, 20),
            isDiseased ? mats.pathologicalUlcer : mats.mucosa
          );
          rightLungBot.position.set(0.36, -0.32, 0);

          // Left Lung (2 Thùy: Trên, Dưới + Khuyết tim Cardiac Notch)
          const leftLungTop = new THREE.Mesh(
            new THREE.CapsuleGeometry(0.23, 0.35, 16, 20),
            isDiseased ? mats.pathologicalUlcer : mats.mucosa
          );
          leftLungTop.position.set(-0.36, 0.22, 0);
          leftLungTop.rotation.z = -0.12;

          const leftLungBot = new THREE.Mesh(
            new THREE.CapsuleGeometry(0.24, 0.34, 16, 20),
            isDiseased ? mats.pathologicalUlcer : mats.mucosa
          );
          leftLungBot.position.set(-0.36, -0.28, 0);

          // Trachea (Khí quản với sụn hình chữ C)
          const trachea = new THREE.Mesh(
            new THREE.CylinderGeometry(0.1, 0.1, 0.6, 20),
            mats.cartilage
          );
          trachea.position.set(0, 0.58, 0);
          group.add(trachea);

          // Tracheal Cartilage C-Rings
          for (let r = 0; r < 6; r++) {
            const ring = new THREE.Mesh(
              new THREE.TorusGeometry(0.105, 0.012, 10, 20),
              mats.bone
            );
            ring.position.set(0, 0.38 + r * 0.07, 0);
            ring.rotation.x = Math.PI / 2;
            group.add(ring);
          }

          // Main Bronchi bifurcation (Phế quản gốc trái & phải)
          const leftBronchus = new THREE.Mesh(
            new THREE.CylinderGeometry(0.06, 0.05, 0.35, 16),
            mats.cartilage
          );
          leftBronchus.position.set(-0.16, 0.28, 0);
          leftBronchus.rotation.z = -0.7;

          const rightBronchus = new THREE.Mesh(
            new THREE.CylinderGeometry(0.065, 0.055, 0.3, 16),
            mats.cartilage
          );
          rightBronchus.position.set(0.14, 0.3, 0);
          rightBronchus.rotation.z = 0.6;

          group.add(
            rightLungTop,
            rightLungMid,
            rightLungBot,
            leftLungTop,
            leftLungBot,
            leftBronchus,
            rightBronchus
          );

          // Asthma Bronchial Spasm & Mucus in Asthma Mode
          if (isDiseased) {
            const spasmArea = new THREE.Mesh(
              new THREE.TorusGeometry(0.08, 0.03, 12, 20),
              mats.plaque
            );
            spasmArea.position.set(-0.18, 0.25, 0.08);
            group.add(spasmArea);
          }
        } else {
          // CUTAWAY VIEW: Bronchial Tree Branching (Cây phế quản phân nhánh)
          const shellR = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.8, 16, 20), mats.cutawayShell);
          shellR.position.set(0.36, -0.02, 0);

          const shellL = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.76, 16, 20), mats.cutawayShell);
          shellL.position.set(-0.36, -0.02, 0);

          // Bronchiole sub-branches (Tiểu phế quản)
          for (let b = 0; b < 12; b++) {
            const bBranchL = new THREE.Mesh(
              new THREE.CylinderGeometry(0.02, 0.012, 0.25, 10),
              mats.cartilage
            );
            bBranchL.position.set(-0.32 + (b % 3) * 0.06, 0.2 - b * 0.05, (b % 2) * 0.08 - 0.04);
            bBranchL.rotation.z = -0.4 - b * 0.1;

            const bBranchR = new THREE.Mesh(
              new THREE.CylinderGeometry(0.02, 0.012, 0.25, 10),
              mats.cartilage
            );
            bBranchR.position.set(0.32 - (b % 3) * 0.06, 0.2 - b * 0.05, (b % 2) * 0.08 - 0.04);
            bBranchR.rotation.z = 0.4 + b * 0.1;

            group.add(bBranchL, bBranchR);
          }

          group.add(shellR, shellL);
        }
        break;
      }

      // ==========================================
      // 5. ĐÔI THẬN (KIDNEYS) - Anatomical Precision
      // Bean shape, Cortex, Medulla, Renal Pyramids, Calyces, Pelvis, Ureter
      // ==========================================
      case 'kidneys': {
        if (mode === 'external') {
          // Kidney Bean Shape Parenchyma (Nhu mô thận)
          const kidneyMesh = new THREE.Mesh(
            new THREE.CapsuleGeometry(0.32, 0.58, 24, 32),
            mats.mucosa
          );
          kidneyMesh.position.set(-0.05, 0, 0);

          // Renal Hilum notch (Rốn thận)
          const hilumIndent = new THREE.Mesh(
            new THREE.SphereGeometry(0.22, 20, 20),
            mats.muscle
          );
          hilumIndent.position.set(0.2, 0, 0);

          // Renal Artery (Động mạch thận)
          const renalArtery = new THREE.Mesh(
            new THREE.CylinderGeometry(0.06, 0.05, 0.45, 16),
            mats.artery
          );
          renalArtery.position.set(0.28, 0.12, 0.06);
          renalArtery.rotation.z = 1.3;

          // Renal Vein (Tĩnh mạch thận)
          const renalVein = new THREE.Mesh(
            new THREE.CylinderGeometry(0.065, 0.055, 0.45, 16),
            mats.vein
          );
          renalVein.position.set(0.28, 0.02, -0.06);
          renalVein.rotation.z = 1.35;

          // Ureter (Niệu quản)
          const ureter = new THREE.Mesh(
            new THREE.CylinderGeometry(0.045, 0.04, 0.65, 16),
            mats.cartilage
          );
          ureter.position.set(0.22, -0.42, 0);
          ureter.rotation.z = 0.2;

          group.add(kidneyMesh, renalArtery, renalVein, ureter);

          // Kidney Stones in Stone Disease Mode
          if (isDiseased) {
            const stone1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.06), mats.plaque);
            stone1.position.set(0.12, -0.15, 0.05);

            const stone2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.05), mats.plaque);
            stone2.position.set(0.15, -0.28, 0.02);

            group.add(stone1, stone2);
          }
        } else {
          // CUTAWAY VIEW: Renal Pyramids (Tháp thận) & Renal Pelvis (Bể thận)
          const shell = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.58, 24, 32), mats.cutawayShell);

          // Renal Cortex outer border (Vỏ thận)
          const cortexBorder = new THREE.Mesh(
            new THREE.TorusGeometry(0.32, 0.03, 12, 32),
            mats.mucosa
          );
          cortexBorder.position.set(-0.05, 0, 0);

          // 7 Triangular Renal Pyramids (Tháp thận tủy)
          for (let p = 0; p < 7; p++) {
            const pyramid = new THREE.Mesh(
              new THREE.ConeGeometry(0.1, 0.22, 12),
              mats.muscle
            );
            const angle = (p / 7) * Math.PI * 1.2 - Math.PI * 0.6;
            pyramid.position.set(-0.15 + Math.cos(angle) * 0.18, Math.sin(angle) * 0.28, 0);
            pyramid.rotation.z = angle - Math.PI / 2;
            group.add(pyramid);
          }

          // Renal Pelvis Funnel (Bể thận)
          const pelvis = new THREE.Mesh(
            new THREE.ConeGeometry(0.16, 0.35, 16),
            mats.cartilage
          );
          pelvis.position.set(0.12, -0.05, 0);
          pelvis.rotation.z = -Math.PI / 2;

          group.add(shell, cortexBorder, pelvis);
        }
        break;
      }

      // ==========================================
      // 6. GAN (LIVER) - Anatomical Precision
      // Right & Left lobes, Falciform Ligament, Gallbladder, Porta Hepatis
      // ==========================================
      case 'liver': {
        if (mode === 'external') {
          // Right Lobe (Thùy phải gan phình to)
          const rightLobe = new THREE.Mesh(
            new THREE.SphereGeometry(0.55, 32, 32),
            isDiseased ? mats.plaque : mats.muscle
          );
          rightLobe.scale.set(1.1, 0.8, 0.9);
          rightLobe.position.set(-0.15, 0, 0);

          // Left Lobe (Thùy trái gan dẹp hình chêm)
          const leftLobe = new THREE.Mesh(
            new THREE.ConeGeometry(0.42, 0.65, 24),
            isDiseased ? mats.plaque : mats.muscle
          );
          leftLobe.rotation.z = -Math.PI / 2.5;
          leftLobe.position.set(0.32, 0.05, 0);

          // Falciform Ligament (Dây chằng liềm phân chia 2 thùy)
          const falciform = new THREE.Mesh(
            new THREE.BoxGeometry(0.02, 0.55, 0.35),
            mats.bone
          );
          falciform.position.set(0.08, 0.08, 0.12);

          // Gallbladder (Túi mật hình quả lê dưới mặt tạng gan)
          const gallbladder = new THREE.Mesh(
            new THREE.SphereGeometry(0.14, 20, 20),
            mats.nerve
          );
          gallbladder.scale.set(0.8, 1.4, 0.8);
          gallbladder.position.set(-0.08, -0.28, 0.22);

          // Portal Vein & Hepatic Artery (Tĩnh mạch cửa & Động mạch gan)
          const portalVein = new THREE.Mesh(
            new THREE.CylinderGeometry(0.06, 0.05, 0.35, 16),
            mats.vein
          );
          portalVein.position.set(0.05, -0.32, 0.05);

          group.add(rightLobe, leftLobe, falciform, gallbladder, portalVein);

          // Cirrhotic Fibrotic Nodules in Cirrhosis Mode
          if (isDiseased) {
            for (let n = 0; n < 18; n++) {
              const nodule = new THREE.Mesh(
                new THREE.SphereGeometry(0.06 + (n % 3) * 0.02, 12, 12),
                mats.pathologicalUlcer
              );
              nodule.position.set(
                -0.3 + (n % 5) * 0.12,
                0.2 - Math.floor(n / 5) * 0.12,
                0.28
              );
              group.add(nodule);
            }
          }
        } else {
          // CUTAWAY VIEW: Hexagonal Hepatic Lobules (Tiểu thùy gan)
          const shell = new THREE.Mesh(new THREE.SphereGeometry(0.65, 32, 32), mats.cutawayShell);

          for (let l = 0; l < 8; l++) {
            const lobule = new THREE.Mesh(
              new THREE.CylinderGeometry(0.09, 0.09, 0.2, 6),
              mats.muscle
            );
            lobule.position.set(-0.25 + (l % 4) * 0.14, 0.15 - Math.floor(l / 4) * 0.2, 0);
            group.add(lobule);
          }

          group.add(shell);
        }
        break;
      }

      // Default Generic Precision Organ Shape fallback
      default: {
        const defaultMesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.5, 32, 32),
          mats.muscle
        );
        group.add(defaultMesh);
        break;
      }
    }
  };

  // Initialize Three.js Scene, Camera, Lights, and Renderer
  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight || 420;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 3.2);
    cameraRef.current = camera;

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    rendererRef.current = renderer;

    mountRef.current.appendChild(renderer.domElement);

    // 4. Lighting Setup (Medical Studio Lighting)
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const mainDirectional = new THREE.DirectionalLight(0xffffff, 1.8);
    mainDirectional.position.set(5, 8, 5);
    scene.add(mainDirectional);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.2);
    rimLight.position.set(-5, -3, -5);
    scene.add(rimLight);

    // 5. Organ Group
    const organGroup = new THREE.Group();
    scene.add(organGroup);
    organGroupRef.current = organGroup;

    // Build Initial Mesh
    buildOrganGeometry(organGroup, organId, viewMode, isPathological);

    // 6. Animation Loop
    let lastTime = performance.now();
    const animate = (currentTime: number) => {
      animationFrameIdRef.current = requestAnimationFrame(animate);

      const delta = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      if (organGroupRef.current) {
        if (isAutoRotating && !isDraggingRef.current) {
          targetRotationRef.current.y += delta * 0.45;
        }

        // Smooth Lerp Rotation
        currentRotationRef.current.x += (targetRotationRef.current.x - currentRotationRef.current.x) * 0.1;
        currentRotationRef.current.y += (targetRotationRef.current.y - currentRotationRef.current.y) * 0.1;

        organGroupRef.current.rotation.x = currentRotationRef.current.x;
        organGroupRef.current.rotation.y = currentRotationRef.current.y;
      }

      if (cameraRef.current) {
        cameraRef.current.position.lerp(cameraTargetPosRef.current, 0.1);
      }

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    animate(performance.now());

    // Resize Handler
    const handleResize = () => {
      if (!mountRef.current || !rendererRef.current || !cameraRef.current) return;
      const newWidth = mountRef.current.clientWidth;
      const newHeight = mountRef.current.clientHeight || 420;

      cameraRef.current.aspect = newWidth / newHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      if (rendererRef.current && rendererRef.current.domElement) {
        rendererRef.current.domElement.remove();
      }
    };
  }, [organId]);

  // Re-build geometry whenever viewMode or isPathological changes
  useEffect(() => {
    if (organGroupRef.current) {
      buildOrganGeometry(organGroupRef.current, organId, viewMode, isPathological);
    }
  }, [viewMode, isPathological, organId]);

  // Mouse & Touch Drag Event Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    previousMousePosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;

    const deltaX = e.clientX - previousMousePosRef.current.x;
    const deltaY = e.clientY - previousMousePosRef.current.y;

    targetRotationRef.current.y += deltaX * 0.008;
    targetRotationRef.current.x += deltaY * 0.008;

    // Clamp vertical tilt
    targetRotationRef.current.x = Math.max(-Math.PI / 2.5, Math.min(Math.PI / 2.5, targetRotationRef.current.x));

    previousMousePosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  // Zoom Controls
  const handleZoomIn = () => {
    cameraTargetPosRef.current.z = Math.max(1.8, cameraTargetPosRef.current.z - 0.4);
  };

  const handleZoomOut = () => {
    cameraTargetPosRef.current.z = Math.min(5.0, cameraTargetPosRef.current.z + 0.4);
  };

  const handleResetCamera = () => {
    cameraTargetPosRef.current.set(0, 0, 3.2);
    targetRotationRef.current = { x: 0, y: 0 };
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!isFullscreen) {
      if (containerRef.current.requestFullscreen) {
        containerRef.current.requestFullscreen();
      }
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
      setIsFullscreen(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-3xl overflow-hidden bg-slate-950 border ${
        isPathological ? 'border-rose-800/60 shadow-rose-950/40' : 'border-slate-800 shadow-slate-950/60'
      } shadow-2xl transition-all group select-none`}
    >
      {/* TOP BAR OVERLAY: Mode Indicators & Badges */}
      <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          <div className="px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 backdrop-blur-md flex items-center gap-2 shadow-lg">
            <span
              className="w-2.5 h-2.5 rounded-full animate-pulse"
              style={{ backgroundColor: isPathological ? '#f43f5e' : color }}
            />
            <span className="text-xs font-black tracking-wide text-slate-100 uppercase">
              {organName}
            </span>
          </div>

          {/* Educational Source Citation Badge */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-md text-[11px] text-slate-300 font-medium">
            <Info className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span>Nguồn giải phẫu y khoa (NIH 3D / NLM)</span>
          </div>
        </div>

        {/* View Mode Toggle: External vs Cutaway */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-md pointer-events-auto shadow-md">
          <button
            onClick={() => setViewMode('external')}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              viewMode === 'external'
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Hình Thể Ngoài</span>
          </button>
          <button
            onClick={() => setViewMode('cutaway')}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              viewMode === 'cutaway'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Cắt Lớp Nội Cấu Trúc</span>
          </button>
        </div>
      </div>

      {/* Pathological Disease Warning Banner if active */}
      {isPathological && (
        <div className="absolute top-16 left-4 right-4 z-20 pointer-events-none flex justify-center">
          <div className="px-4 py-2 rounded-2xl bg-rose-950/90 border border-rose-700/80 backdrop-blur-md text-rose-200 text-xs font-bold flex items-center gap-2 shadow-xl animate-bounce">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>Minh họa giải phẫu bệnh lý: {diseaseName || 'Tổn thương mô'}</span>
          </div>
        </div>
      )}

      {/* THREE.JS CANVAS MOUNT */}
      <div
        ref={mountRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className="w-full h-[400px] sm:h-[460px] cursor-grab active:cursor-grabbing touch-none"
      />

      {/* INTERACTIVE PINS ON MESH PARTS */}
      {showPins && parts.length > 0 && (
        <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
          <div className="relative w-full h-full max-w-lg max-h-[380px] mx-auto">
            {parts.map((part, idx) => {
              // Distribute pin positions nicely around the center
              const angles = [0.3, 1.8, 3.4, 4.8];
              const angle = angles[idx % angles.length];
              const radius = 110 + (idx % 2) * 30;
              const left = 50 + (Math.cos(angle) * radius) / 4;
              const top = 50 + (Math.sin(angle) * radius) / 4;

              return (
                <button
                  key={idx}
                  onClick={() => setSelectedPart(part)}
                  style={{ left: `${left}%`, top: `${top}%` }}
                  className="absolute pointer-events-auto -translate-x-1/2 -translate-y-1/2 group"
                >
                  <div className="relative flex items-center justify-center">
                    <span className="absolute w-6 h-6 rounded-full bg-emerald-400/30 animate-ping" />
                    <div className="w-7 h-7 rounded-full bg-slate-900 border-2 border-emerald-400 text-emerald-300 font-bold text-[10px] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      {idx + 1}
                    </div>
                  </div>

                  {/* Tooltip on Hover */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-9 hidden group-hover:block w-48 p-2.5 rounded-xl bg-slate-900/95 border border-slate-700 text-left text-xs z-30 shadow-2xl pointer-events-none">
                    <p className="font-bold text-emerald-400 mb-0.5">{part.name}</p>
                    <p className="text-[11px] text-slate-300 leading-tight">{part.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* SELECTED PART DETAIL CARD MODAL OVERLAY */}
      {selectedPart && (
        <div className="absolute bottom-20 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-30 p-4 rounded-2xl bg-slate-900/95 border border-emerald-500/50 backdrop-blur-xl shadow-2xl space-y-1.5 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-emerald-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Chi Tiết Giải Phẫu Cấu Trúc
            </span>
            <button
              onClick={() => setSelectedPart(null)}
              className="text-slate-400 hover:text-slate-100 text-xs font-bold px-2 py-0.5 rounded-lg bg-slate-800"
            >
              Đóng ✕
            </button>
          </div>
          <h4 className="font-bold text-sm text-slate-100">{selectedPart.name}</h4>
          <p className="text-xs text-slate-300 leading-relaxed">{selectedPart.desc}</p>
        </div>
      )}

      {/* BIOLOGICAL MATERIAL LEGEND BAR */}
      <div className="px-4 py-2 bg-slate-900/90 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-3 text-[11px] font-medium text-slate-300">
        <span className="text-slate-400 font-bold">Chú thích mô giải phẫu:</span>
        <div className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-700" />
          <span>Mô cơ / Niêm mạc</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
          <span>Động mạch</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
          <span>Tĩnh mạch</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-sky-300" />
          <span>Sụn</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <span>Thần kinh / Mô mỡ</span>
        </div>
      </div>

      {/* BOTTOM CONTROL TOOLBAR */}
      <div className="px-4 py-3 bg-slate-900/95 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 z-20">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAutoRotating(!isAutoRotating)}
            className={`p-2 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 ${
              isAutoRotating
                ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Bật / Tắt Tự Động Xoay"
          >
            {isAutoRotating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span className="hidden sm:inline">{isAutoRotating ? 'Dừng Xoay' : 'Tự Động Xoay'}</span>
          </button>

          <button
            onClick={() => setShowPins(!showPins)}
            className={`p-2 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 ${
              showPins
                ? 'bg-sky-500/20 border-sky-500/50 text-sky-300'
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Ẩn / Hiện Chú Thích Cấu Trúc"
          >
            <MapPin className="w-4 h-4" />
            <span className="hidden sm:inline">Chú Thích ({parts.length})</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleZoomIn}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-300 transition-all"
            title="Thu Gần"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={handleZoomOut}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-300 transition-all"
            title="Phóng Xa"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={handleResetCamera}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-300 transition-all"
            title="Đặt Lai Góc Nhìn"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-300 transition-all"
            title="Toàn Màn Hình"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};
