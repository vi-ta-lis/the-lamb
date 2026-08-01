export type Video = { title: string; type: string; drive: string };

// Replace these with your Google Drive share links. The helpers below turn file links into playable previews.
export const videos: Video[] = [
  { title: "NEON PRAYER", type: "MUSIC FILM / 2024", drive: "https://drive.google.com/file/d/164FKIuQ7uloBkTCM7YsQMS7deO6XIJtz/view?usp=drivesdk" },
  { title: "AFTER THE RAIN", type: "SHORT FILM / 2023", drive: "https://drive.google.com/file/d/164FKIuQ7uloBkTCM7YsQMS7deO6XIJtz/view?usp=drivesdk" },
  { title: "KINETIC", type: "BRAND FILM / 2024", drive: "https://drive.google.com/file/d/1iEqRS7iJHieqTngp7PuMNo7681LVAHnD/view?usp=drive_link" },
  { title: "LOW FREQUENCY", type: "EDITORIAL / 2022", drive: "https://drive.google.com/file/d/1TXhEBJRM8NWTcGA57mE8CLyumW0wFoZY/view?usp=drive_link" },
  { title: "DARK MATTER", type: "FASHION FILM / 2023", drive: "https://drive.google.com/file/d/1yqOS5LpVqGcn98HsCSq-2i1MKhVTSFU2/view?usp=drive_link" },
];

export const photos: string[] = [
  "https://drive.google.com/file/d/1_0t4zVrEpMdeQelruxSXmy1-XNqDU4Yz/view?usp=sharing",
  "https://drive.google.com/file/d/1eHVysi1EzNi2ibidc_d7Lh16RVBodKmJ/view?usp=sharing",
  "https://drive.google.com/file/d/1Gv_SnUoYj6TopKvzjqPRKJzhUFV29tCl/view?usp=sharing",
  "https://drive.google.com/file/d/1A5d1ELfk9lNv1U-qd-Tlgo2FDFRXQM62/view?usp=sharing",
  "https://drive.google.com/file/d/10M5SOJcEtfBAbRWd0_Obz5PuyXsHVjkj/view?usp=sharing",
  "https://drive.google.com/file/d/17hlHqEekK5VppXqDZGm8N5p6SW6p4PCC/view?usp=sharing",
  "https://drive.google.com/file/d/1WaF_pVkc9q_gaoiUyEUkpvnXsJAXXNzp/view?usp=sharing",
];

export const driveId = (url: string) => url.match(/\/d\/([^/]+)/)?.[1] ?? url.match(/[?&]id=([^&]+)/)?.[1];
export const asDriveEmbed = (url: string) => { const id = driveId(url); return id ? `https://drive.google.com/file/d/${id}/preview?autoplay=0` : url; };
export const asDriveImage = (url: string) => { const id = driveId(url); return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w1600` : url; };
