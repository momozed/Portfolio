import * as THREE from 'three'

export function creerScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
  camera.position.z = 6
  const geometry = new THREE.TorusKnotGeometry(1.1, 0.32, 140, 20)
  const material = new THREE.MeshBasicMaterial({ color: '#ffb703', wireframe: true, transparent: true, opacity: 0.45 })
  const forme = new THREE.Mesh(geometry, material)
  scene.add(forme)

  const rendre = () => renderer.render(scene, camera)
  const redimensionner = () => {
    renderer.setSize(innerWidth, innerHeight, false)
    camera.aspect = innerWidth / innerHeight
    camera.updateProjectionMatrix()
    forme.position.x = innerWidth > 800 ? 1.8 : 0
    rendre()
  }
  addEventListener('resize', redimensionner)
  redimensionner()

  const detruire = () => {
    removeEventListener('resize', redimensionner)
    geometry.dispose()
    material.dispose()
    renderer.dispose()
  }

  return { forme, rendre, detruire }
}
