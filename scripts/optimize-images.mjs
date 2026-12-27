/**
 * 지도 화면용 WebP 축소본 생성. 원본은 건드리지 않는다.
 *   node scripts/optimize-images.mjs
 *
 * 명소를 추가하면: 원본을 public/spots/ 에 넣고 seoulSpots.json 의 image 를 채운 뒤 실행하고,
 * 만들어진 경로(/spots/thumb/<이름>.webp)를 같은 항목의 thumb 에 적는다. thumb 가 없으면 원본이 쓰인다.
 */
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// 카드 최대 폭 약 400px 의 2배(고해상도 화면), 마커 26px·로고 28px 의 4배 기준.
const JOBS = [
  { from: "public/spots", to: "public/spots/thumb", width: 800, quality: 78 },
  { from: "public/markers", to: "public/markers", width: 104, quality: 90 },
  { from: "public/icons", to: "public/icons", width: 112, quality: 90, only: "logo.png" },
];

for (const { from, to, width, quality, only } of JOBS) {
  await mkdir(to, { recursive: true });
  const files = (await readdir(from)).filter((f) => (only ? f === only : /\.(jpe?g|png)$/i.test(f)));
  let before = 0;
  let after = 0;
  for (const file of files) {
    const source = path.join(from, file);
    const target = path.join(to, `${path.parse(file).name}.webp`);
    const info = await sharp(source)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toFile(target);
    before += (await stat(source)).size;
    after += info.size;
  }
  console.log(`${to}: ${files.length}개 ${(before / 1e6).toFixed(1)}MB → ${(after / 1e6).toFixed(2)}MB`);
}
