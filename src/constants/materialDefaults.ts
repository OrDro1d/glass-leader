export const MetalDefaults = {
  BASE: {
    color: "#c0c0c0",
    metalness: 1,
    roughness: 0.3,
    clearcoat: 0.5,
    clearcoatRoughness: 0.2,
  },
  SELECTED: {
    color: "#1af",
    metalness: 1,
    roughness: 0.25,
    clearcoat: 0.6,
    clearcoatRoughness: 0.15,
  },
};

export const GlassDefaults = {
  BASE: {
    color: "#fff",
    transmission: 0.9,
    roughness: 0.05,
    thickness: 0.3,
    ior: 1.52,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    transparent: true,
    opacity: 1,
    reflectivity: 0,
  },
  SELECTED: {
    color: "#1af",
    transmission: 0.1,
    roughness: 0.08,
    thickness: 0.3,
    ior: 1.52,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    transparent: false,
    opacity: 1,
    reflectivity: 0,
  },
};
