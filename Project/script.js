// ฟังก์ชันสำหรับเปิดหน้าเมนูอีกครั้ง
function showMenu() {
    const overlay = document.getElementById('menu-overlay');
    overlay.classList.remove('hidden');
}

// 1. สร้าง Map Instance (ยังไม่ต้องใส่ค่าพิกัดข้างใน)
const map = L.map('map', {
    crs: L.CRS.Simple,
    attributionControl: false,
    zoomControl: false,
    zoomSnap: 0.1
});

// 2. กำหนดขอบเขตและใส่รูปภาพ
const bounds = [[0, 0], [MAP_IMAGE.height, MAP_IMAGE.width]];
L.imageOverlay(MAP_IMAGE.url, bounds).addTo(map);

// 3. ฟังก์ชันคำนวณและตั้งค่าจุดเริ่มต้น (เรียกใช้ทันที)
function updateMapView() {
    const containerWidth = map.getSize(0).x;
    const containerHeight = map.getSize(0).y;
    
    // ป้องกันกรณีหน้าจอยังโหลดไม่เสร็จ (Size เป็น 0)
    if (containerWidth === 0) return;

    const zoomX = containerWidth / MAP_IMAGE.width;
    const zoomY = containerHeight / MAP_IMAGE.height;
    const minZoom = Math.log2(Math.max(zoomX, zoomY));

    map.setMinZoom(minZoom);
    map.setMaxBounds(bounds);
    map.options.maxBoundsViscosity = 1.0;

    // *** หัวใจสำคัญ: ตั้งค่า Center และ Zoom ทันทีที่นี่ ***
    map.setView([MAP_IMAGE.height / 2, MAP_IMAGE.width / 2], minZoom);
}

// 4. สั่งให้แผนที่เริ่มทำงาน
map.whenReady(() => {
    updateMapView();
    
    // ย้ายการปัก Marker มาไว้ในนี้ เพื่อให้มั่นใจว่า Map พร้อมแล้ว
    locations.forEach(loc => {
        L.marker([loc.y, loc.x]).addTo(map).on('click', () => {
            document.getElementById('card-title').innerText = loc.name;
            document.getElementById('card-desc').innerText = loc.desc;
            document.getElementById('info-card').style.display = 'block';
        });
    });
});

// 5. ปรับปรุงฟังก์ชันเข้าแอป
function enterApp() {
    document.getElementById('menu-overlay').classList.add('hidden');
    // หน่วงเวลาให้ Transition จบ แล้วบังคับวาดแผนที่ใหม่
    setTimeout(() => {
        map.invalidateSize();
        updateMapView();
    }, 600);
}

window.addEventListener('resize', () => {
    updateMapView();
});

// 1. กำหนดค่าพิกัดให้เป็นแบบ Simple (เพราะไม่ใช่แผนที่โลก)
var map = L.map('map', {
    crs: L.CRS.Simple,
    minZoom: -5
});

// 2. ระบุขนาดของรูปภาพคุณ [สูง, กว้าง] (หน่วยเป็น Pixel)
var w = 2000,
    h = 1500,
    url = 'path/to/your-image.jpg'; // ใส่ที่อยู่ไฟล์รูปของคุณตรงนี้

// 3. กำหนดขอบเขตของรูปภาพ (Bounds)
var southWest = map.unproject([0, h], map.getMaxZoom()-1);
var northEast = map.unproject([w, 0], map.getMaxZoom()-1);
var bounds = new L.LatLngBounds(southWest, northEast);

// 4. นำรูปภาพวางลงบนแผนที่
L.imageOverlay(url, bounds).addTo(map);

// 5. การตั้งจุดกึ่งกลาง (Center)
// ในระบบ CRS.Simple จุดกึ่งกลางคือครึ่งหนึ่งของขอบเขตภาพ
map.setMaxBounds(bounds);
map.setView(bounds.getCenter(), 1); // ตั้ง Center ไปที่กลางรูปภาพพอดี