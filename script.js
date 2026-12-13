let currentSlide = 0;
let totalSlides = 0;
let currentImgIndex = 0;
let currentImgList = [];

function initF2BrokenBadges() {
    const brokenCards = document.querySelectorAll('#f2 .room-card.is-broken');
    brokenCards.forEach(card => {
        if (card.querySelector('.room-broken')) return;
        const brokenEl = document.createElement('div');
        brokenEl.className = 'room-broken broken-right';
        brokenEl.innerText = '고장';
        card.appendChild(brokenEl);
    });
}

window.onload = () => {
    buildArchitectLayout();
    initF2BrokenBadges();
    [5, 6, 7, 8, 9].forEach(floorNo => {
        renderMapForFloor(floorNo);
    });
};

const floorData = {
    5: {
        title: "5TH FLOOR",
        riverRooms: [5101, 5102, 5103, 5105, 5106, {no: 5107, type: "IDT", info : "2 Single Beds\n악취O-O-O(12/8~12/31)", broken: true}, {no: 5108, type: "IDT", info : "2 Single Beds\n하수구 악취O-O-O(12/9~12/31)", broken: true}, 5109, 5110, 5111, 5112, 5113, 5115, 5116, 5117, 5118, 5119, 5120, 5121, 5122, 5123, 5125, 5126, 5127, 5128],
        parkRooms: [
            {no: 5159, type: "IES", info: "King Bed\n욕실타입 : 샤워부스"}, {no: 5158, type: "IDD", info: "Handicapped Room"}, 
            {no: 5157, type: "IDT", info: "2 Single Beds"}, {no: 5156, type: "IDT", info: "2 Single Beds"}, {no: 5155, type: "IDT", info: "2 Single Beds"}, 
            {no: 5153, type: "IDT", info: "2 Single Beds"}, {no: 5152, type: "IDT", info: "2 Single Beds"}, {no: 5151, type: "IDT", info: "2 Single Beds"}, 
            {no: 5150, type: "IDT", info: "2 Single Beds"}, {no: 5139, type: "IDT", info: "2 Single Beds"}, {no: 5138, type: "IDT", info: "2 Single Beds"}, 
            {no: 5137, type: "IDT", info: "2 Single Beds"}, {no: 5136, type: "IDT", info: "2 Single Beds"}, {no: 5135, type: "IJS", info: "Double Bed\n욕실타입 : 욕조"},
            {no: 5133, type: "ISD", info: "Double Bed"}, {no: 5132, type: "ISD", info: "Double Bed"}, {no: 5131, type: "ISD", info: "Double Bed"}, 
            {no: 5130, type: "ISD", info: "Double Bed"}, {no: 5129, type: "ISD", info: "Double Bed"}
        ]
    },
    6: {
        title: "6TH FLOOR",
        riverRooms: [6101, 6102, 6103, 6105, 6106, 6107, 6108, 6109, 6110, 6111, 6112, 6113, 6115, 6116, 6117, 6118, {no: 6119, type: "IDT", info : "2 Single Beds\n커피머신기 고장(12/13~12/15)", broken: true}, 6120, 6121, 6122, 6123, 6125, 6126, 6127, 6128],
        parkRooms: [
            {no: 6159, type: "IES", info: "King Bed\n욕실타입 : 샤워부스\n비데리모컨고장O-O-O, as 신청중", broken: true}, {no: 6158, type: "IDD", info: "Handicapped Room"}, 
            {no: 6157, type: "IDT", info: "2 Single Beds"}, {no: 6156, type: "IDT", info: "2 Single Beds"}, {no: 6155, type: "IDT", info: "2 Single Beds"}, 
            {no: 6153, type: "IDT", info: "2 Single Beds"}, {no: 6152, type: "IDT", info: "2 Single Beds"}, {no: 6151, type: "IDT", info: "2 Single Beds"}, 
            {no: 6150, type: "IDT", info: "2 Single Beds"}, {no: 6139, type: "IDT", info: "2 Single Beds"}, {no: 6138, type: "IDT", info: "2 Single Beds"}, 
            {no: 6137, type: "IDT", info: "2 Single Beds"}, {no: 6136, type: "IDT", info: "2 Single Beds"}, {no: 6135, type: "IJS", info: "King Bed\n욕실타입 : 욕조"},
            {no: 6133, type: "ISD", info: "Double Bed"}, {no: 6132, type: "ISD", info: "Double Bed"}, {no: 6131, type: "ISD", info: "Double Bed"}, 
            {no: 6130, type: "ISD", info: "Double Bed"}, {no: 6129, type: "ISD", info: "Double Bed"}
        ]
    },
    7: {
        title: "7TH FLOOR",
        riverRooms: [
            {no: 7101, type: "IDT", info: "2 Single Beds"}, {no: 7102, type: "IDT", info: "2 Single Beds"}, {no: 7103, type: "IDT", info: "2 Single Beds"}, 
            {no: 7105, type: "IDT", info: "2 Single Beds"}, {no: 7106, type: "IDT", info: "2 Single Beds"}, {no: 7107, type: "IDT", info: "2 Single Beds\n악취O-O-O(12/12~12/31)", broken: true}, 
            {no: 7108, type: "IDT", info: "2 Single Beds"}, {no: 7109, type: "IDT", info: "2 Single Beds"}, {no: 7110, type: "IDT", info: "2 Single Beds"}, 
            {no: 7111, type: "IDD", info: "Queen Bed"}, {no: 7112, type: "IDD", info: "Queen Bed"}, 
            {no: 7113, type: "IDT", info: "2 Single Beds"}, {no: 7115, type: "IDT", info: "2 Single Beds"}, {no: 7116, type: "IDT", info: "2 Single Beds\n악취O-O-O(12/6-12/11)"}, 
            {no: 7117, type: "IDT", info: "2 Single Beds"}, {no: 7118, type: "IDT", info: "2 Single Beds"}, {no: 7119, type: "IDT", info: "2 Single Beds"}, 
            {no: 7120, type: "IDT", info: "2 Single Beds"}, {no: 7121, type: "IDT", info: "2 Single Beds"}, {no: 7122, type: "IDT", info: "2 Single Beds\n26/8/31 객실 누수로 O-O-O"}, 
            {no: 7123, type: "IDT", info: "2 Single Beds"}, {no: 7125, type: "IDT", info: "2 Single Beds\n세면대 밑 목재 불량(판매지양)"}, {no: 7126, type: "IDT", info: "2 Single Beds"}, 
            {no: 7127, type: "IDT", info: "2 Single Beds"}, {no: 7128, type: "IDT", info: "2 Single Beds"}
        ],
        parkRooms: [
            {no: 7159, type: "IES", info: "King Bed\n욕실타입 : 샤워부스"}, 
            {no: 7158, type: "IDT", info: "2 Single Beds"}, {no: 7157, type: "IDT", info: "2 Single Beds"}, {no: 7156, type: "IDT", info: "2 Single Beds"}, 
            {no: 7155, type: "IDT", info: "2 Single Beds"}, {no: 7153, type: "IDT", info: "2 Single Beds"}, {no: 7152, type: "IDT", info: "2 Single Beds"}, 
            {no: 7151, type: "IDT", info: "2 Single Beds"}, {no: 7150, type: "IDT", info: "2 Single Beds"}, {no: 7139, type: "IDT", info: "2 Single Beds"}, 
            {no: 7138, type: "IDT", info: "2 Single Beds"}, {no: 7137, type: "IDT", info: "2 Single Beds"}, {no: 7136, type: "IDT", info: "2 Single Beds"}, 
            {no: 7135, type: "IJS", info: "King Bed\n욕실타입 : 욕조"}, 
            {no: 7133, type: "ISD", info: "Double Bed"}, {no: 7132, type: "ISD", info: "Double Bed"}, {no: 7131, type: "ISD", info: "Double Bed"}, 
            {no: 7130, type: "ISD", info: "Double Bed"}, {no: 7129, type: "ISD", info: "Double Bed"}
        ]
    },
    8: {
        title: "8TH FLOOR",
        riverRooms: [
            {no: 8101, type: "IFT", info: "Double + Single"}, {no: 8102, type: "IFT", info: "Double + Single"}, {no: 8103, type: "IFT", info: "Double + Single"}, 
            {no: 8105, type: "IFT", info: "Double + Single"}, {no: 8106, type: "IFT", info: "Double + Single"}, {no: 8107, type: "IFT", info: "Double + Single\n악취O-O-O(12/7~12/11)"}, 
            {no: 8108, type: "IFT", info: "Double + Single"}, {no: 8109, type: "IFT", info: "Double + Single"}, {no: 8110, type: "IFT", info: "Double + Single"}, 
            {no: 8111, type: "IDD", info: "Queen Bed"}, {no: 8112, type: "IDD", info: "Queen Bed\n악취O-O-O(12/5-12/11)"}, {no: 8113, type: "IDD", info: "Queen Bed"},
            {no: 8115, type: "IDD", info: "Queen Bed"}, {no: 8116, type: "IDD", info: "Queen Bed"}, {no: 8117, type: "IDD", info: "Queen Bed"}, 
            {no: 8118, type: "IDD", info: "Queen Bed"}, {no: 8119, type: "IDD", info: "Queen Bed\n세면대볼 상태불량 판매지양12/31"}, {no: 8120, type: "IDD", info: "Queen Bed"}, 
            {no: 8121, type: "IDD", info: "Queen Bed"}, {no: 8122, type: "IDD", info: "Queen Bed"}, {no: 8123, type: "IDD", info: "Queen Bed"}, 
            {no: 8125, type: "IDD", info: "Queen Bed"}, {no: 8126, type: "IDS", info: "King Bed\n욕실타입 : 욕조"}],
        parkRooms: [
            {no: 8155, type: "IFS", info: "1 Double + 2 Singles"}, {no: 8153, type: "IFT", info: "Double + Single"}, {no: 8152, type: "IFT", info: "Double + Single"}, 
            {no: 8151, type: "IFT", info: "Double + Single"}, {no: 8150, type: "ISS", info: "King Bed\n욕실타입 : 욕조\n전기나감 시설신고완료O-O-O", broken: true}, {no: 8139, type: "IFT", info: "Double + Single"},
            {no: 8138, type: "IFT", info: "Double + Single"}, 
            {no: 8137, type: "IFT", info: "Double + Single"}, {no: 8136, type: "IFT", info: "Double + Single"}, {no: 8135, type: "IFT", info: "Double + Single"}, {no: 8133, type: "IFT", info: "Double + Single"}, {no: 8132, type: "IJS", info: "King Bed\n욕실타입 : 욕조"}, {no: 8131, type: "ISD", info: "Double Bed"}, {no: 8130, type: "ISD", info: "Double Bed"}, {no: 8129, type: "ISD", info: "Double Bed"}, {no: 8128, type: "ISD", info: "Double Bed"}, {no: 8127, type: "ISD", info: "Double Bed"}
        ]
    },
    9: {
        title: "9TH FLOOR",
        riverRooms: [
            {no: 9101, type: "IPD", info: "Queen Bed\n복사열 심함(판매지양)"}, {no: 9102, type: "IPD", info: "Queen Bed"}, {no: 9103, type: "IPD", info: "Queen Bed"}, 
            {no: 9105, type: "IPD", info: "Queen Bed\n넷플릭스X"}, {no: 9106, type: "IPD", info: "Queen Bed\n넷플릭스X"}, {no: 9107, type: "IPD", info: "Queen Bed"}, 
            {no: 9108, type: "IPD", info: "Queen Bed\n넷플릭스X\n변기물빠짐LS판매금지(12/12~12/20)"}, {no: 9109, type: "IPD", info: "Queen Bed"}, {no: 9110, type: "IPD", info: "Queen Bed"}, 
            {no: 9111, type: "IPD", info: "Queen Bed"}, {no: 9112, type: "IPD", info: "Queen Bed\n음식냄새 판매금지(당직객실)", broken: true}, {no: 9113, type: "IPD", info: "Queen Bed"},
            {no: 9115, type: "IPD", info: "Queen Bed"}, {no: 9116, type: "IPD", info: "Queen Bed"}, {no: 9117, type: "IPD", info: "Queen Bed\n세면대볼 상태불량 판매지양12/31"}, 
            {no: 9118, type: "IPD", info: "Queen Bed"}, {no: 9119, type: "IPD", info: "Queen Bed\n26/8/31 객실 누수로 O-O-O"}, {no: 9120, type: "IPD", info: "Queen Bed"}, 
            {no: 9121, type: "IPD", info: "Queen Bed"}, {no: 9122, type: "IPD", info: "Queen Bed"}, {no: 9123, type: "IPD", info: "Queen Bed"}, 
            {no: 9125, type: "IPD", info: "Queen Bed"}
        ],
        parkRooms: [
            {no: 9152, type: "IES", info: "King Bed\n욕실타입 : 샤워부스"}, {no: 9151, type: "IDD", info: "Queen Bed"}, {no: 9150, type: "IDD", info: "Queen Bed"},
            {no: 9139, type: "IDD", info: "Queen Bed"}, {no: 9138, type: "IDD", info: "Queen Bed"}, {no: 9137, type: "ISS", info: "King Bed\n욕실타입 : 욕조"}, {no: 9136, type: "IDT", info: "2 Single Beds"}, {no: 9135, type: "IDT", info: "2 Single Beds"}, {no: 9133, type: "IDT", info: "2 Single Beds"}, {no: 9132, type: "IDD", info: "Queen Bed"}, {no: 9131, type: "IDD", info: "Queen Bed"}, {no: 9130, type: "IDD", info: "Queen Bed"}, {no: 9129, type: "IJS", info: "King Bed\n욕실타입 : 욕조"}, {no: 9128, type: "ISD", info: "Double Bed"}, {no: 9127, type: "ISD", info: "Double Bed\n복사열 심함(판매지양)"}, {no: 9126, type: "IPS", info: "King Bed\n욕실타입 : 월풀"}
        ]
    }
};

function openFloor(floorId, btn) {
    document.querySelectorAll('.floor-plan').forEach(plan => plan.classList.remove('active'));
    document.querySelectorAll('sidebar .menu-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(floorId).classList.add('active');
    if (btn) btn.classList.add('active');
}

function openHotelFloor(floorNo, btn) {
    document.querySelectorAll('.floor-plan').forEach(plan => plan.classList.remove('active'));
    document.querySelectorAll('sidebar .menu-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(`hotel-view-${floorNo}`).classList.add('active');
    if (btn) btn.classList.add('active');
}

function renderMapForFloor(floorNo) {
    const data = floorData[floorNo];
    if (!data) return;

    const riverContainer = document.getElementById(`riverView-${floorNo}`);
    const parkContainer = document.getElementById(`parkView-${floorNo}`);
    if (!riverContainer || !parkContainer) return;

    riverContainer.innerHTML = '';
    parkContainer.innerHTML = '';

    const wideTypes = ["ISS", "IFS", "IDS", "IPS"];
    let totalAngleSpan = 0;
    
    data.riverRooms.forEach((roomItem, idx) => {
        if (idx === data.riverRooms.length - 1) return;
        const isObject = typeof roomItem === 'object';
        const defaultType = (isObject ? roomItem.no : roomItem) >= 9100 ? "IPD" : "IDT";
        const roomData = isObject ? roomItem : { type: defaultType };
        const isWide = wideTypes.includes(roomData.type.toUpperCase());
        totalAngleSpan += isWide ? 9.7 : 5.2;
    });

    let currentAngle = -(totalAngleSpan / 2); 

    data.riverRooms.forEach((roomItem) => {
        const isObject = typeof roomItem === 'object';
        const defaultType = (isObject ? roomItem.no : roomItem) >= 9100 ? "IPD" : "IDT";
        const roomData = isObject ? roomItem : { no: roomItem, type: defaultType, info: "2 Single Beds" };
        
        const roomNumStr = String(roomData.no);
        const lastTwoDigits = parseInt(roomNumStr.slice(-2), 10);

        const room = document.createElement('div');
        room.className = 'room curve-room';

        // 객실 번호에 따른 PARK / RIVER VIEW 구분 클래스 (이전에 정의된 내용 유지)
        if (lastTwoDigits >= 1 && lastTwoDigits <= 16) {
            room.classList.add('park-view-zone-room');
        } else if (lastTwoDigits >= 17 && lastTwoDigits <= 28) {
            room.classList.add('river-view-zone-room');
        }

        const upperType = roomData.type.toUpperCase();
        const isWide = wideTypes.includes(upperType);

        if (upperType.endsWith('S')) room.classList.add(`type-${upperType.toLowerCase()}`);
        if (isWide) room.classList.add('wide-room');

        room.innerHTML = `<span>${roomData.type}</span><span>${roomData.no}</span>`;
        
        if (isWide) currentAngle += 1.5; 
        room.style.transform = `rotate(${currentAngle}deg)`;
        currentAngle += isWide ? 9.2 : 5.4; 

        room.onclick = () => showHotelInfoModal(roomData); 
        // [추가] 고장 여부가 true면 카드 안에 배지 추가
        if (roomData.broken) {
            const brokenTag = document.createElement('div');
            brokenTag.className = 'hotel-room-broken';
            brokenTag.innerText = '고장';
            room.appendChild(brokenTag);
        }
        riverContainer.appendChild(room);
    });

    let currentX = 0; 
    data.parkRooms.forEach((roomData) => {
        const room = document.createElement('div');
        room.className = `room park-room`;
        const upperType = roomData.type.toUpperCase();
        if (upperType.endsWith('S')) room.classList.add(`type-${upperType.toLowerCase()}`);
        
        const isWide = wideTypes.includes(upperType);
        if (isWide) room.classList.add('wide-room');

        room.innerHTML = `<span>${roomData.type}</span><span>${roomData.no}</span>`;
        room.style.left = `${currentX}px`; 
        currentX += isWide ? 80 : 40; 

        room.onclick = () => showHotelInfoModal(roomData); 
        // [추가] 고장 여부가 true면 카드 안에 배지 추가
        if (roomData.broken) {
            const brokenTag = document.createElement('div');
            brokenTag.className = 'hotel-room-broken';
            brokenTag.innerText = '고장';
            room.appendChild(brokenTag);
        }
        parkContainer.appendChild(room);
    });
}

function showHotelInfoModal(roomData) {
    document.getElementById('room-no').innerText = `Room No. ${roomData.no}`;
    document.getElementById('room-type-display').innerText = `Type: ${roomData.type}`;
    document.getElementById('room-info').innerText = `Details: ${roomData.info || " "}`;
    
    const track = document.getElementById('slider-track');
    const dotsContainer = document.getElementById('slider-dots');
    track.innerHTML = '';
    dotsContainer.innerHTML = '';
    currentSlide = 0; 
    totalSlides = 0; 

    if (roomData.type) {
        const imageType = roomData.type.toLowerCase();
        let loadedCount = 0;

        for (let i = 1; i <= 5; i++) {
            const testImg = new Image();
            const srcPath = `images/${imageType}_${i}.jpg`;

            testImg.onload = function() {
                loadedCount++;
                totalSlides = loadedCount;

                const img = document.createElement('img');
                img.src = srcPath;
                img.className = "slider-img";
                track.appendChild(img);

                const dot = document.createElement('span');
                dot.className = `dot ${loadedCount === 1 ? 'active' : ''}`;
                const idx = loadedCount - 1;
                dot.onclick = () => jumpToSlide(idx);
                dotsContainer.appendChild(dot);

                updateHotelSlider();
            };
            testImg.src = srcPath;
        }
    }
    document.getElementById('info-modal').classList.remove('hidden');
}

function moveHotelSlide(direction) {
    if (totalSlides <= 1) return; 
    currentSlide = (currentSlide + direction + totalSlides) % totalSlides;
    updateHotelSlider();
}

function jumpToSlide(index) {
    currentSlide = index;
    updateHotelSlider();
}

function updateHotelSlider() {
    const track = document.getElementById('slider-track');
    if (!track) return;
    track.style.transform = `translateX(-${currentSlide * 260}px)`;
    
    document.querySelectorAll('.slider-dots .dot').forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentSlide);
    });
}

function closeHotelModal() {
    document.getElementById('info-modal').classList.add('hidden');
}

function showPvModal(num, type, desc, imgList) {
    document.getElementById('modalNum').innerText = num;
    document.getElementById('modalType').innerText = type;
    document.getElementById('modalDesc').innerText = desc || '정보 없음';
    
    currentImgList = imgList || [];
    currentImgIndex = 0;
    renderPvImage();
    document.getElementById('roomModal').style.display = 'block';
}

function renderPvImage() {
    const modalImg = document.getElementById('modalImg');
    if (currentImgList.length > 0) {
        modalImg.src = currentImgList[currentImgIndex];
        modalImg.style.display = 'block';
    } else {
        modalImg.style.display = 'none';
    }
}

function movePvSlide(direction) {
    if (currentImgList.length === 0) return;
    currentImgIndex = (currentImgIndex + direction + currentImgList.length) % currentImgList.length;
    renderPvImage();
}

function closePvModal() { 
    document.getElementById('roomModal').style.display = 'none'; 
}

const complexFloorData = {
    'dynamic-grid-3f': [
        { num: '3010', type: 'pst', r: 15, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '3011', type: 'pes', r: 16, c: 4, d: '1 Double + 2 Singles', img: ['images/pes_1.jpg', 'images/pes_2.jpg'] }, 
        { num: '3012', type: 'pst', r: 16, c: 2, d: '1 Double + 1 Single', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '3013', type: 'pst', r: 15, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'], terrace: 'left' },
        { num: '3009', type: 'pst', r: 14, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, 
        { num: '3015', type: 'pst', r: 14, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'], terrace: 'left' },
        { num: '3008', type: 'pst', r: 13, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, 
        { num: '3016', type: 'pst', r: 13, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'], terrace: 'left' },
        { num: '3007', type: 'psd', r: 12, c: 4, d: 'Double Bed', img: ['images/psd_1.jpg', 'images/psd_2.jpg'] }, 
        { num: '3017', type: 'psd', r: 12, c: 2, d: 'Double Bed', img: ['images/psd_1.jpg', 'images/psd_2.jpg'] },
        { num: '3006', type: 'psd', r: 11, c: 4, d: 'Double Bed', img: ['images/psd_1.jpg', 'images/psd_2.jpg'] }, 
        { num: '3018', type: 'pst', r: 11, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '3005', type: 'pst', r: 8, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },  
        { num: '3019', type: 'pst', r: 10, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'], terrace: 'left' },
        { num: '3003', type: 'pst', r: 7, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },  
        { num: '3020', type: 'pst', r: 9, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'], terrace: 'left' },
        { num: '3002', type: 'pst', r: 6, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },  
        { num: '3021', type: 'pst', r: 8, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'], terrace: 'left' },
        { num: '3001', type: 'pst', r: 5, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },  
        { num: '3022', type: 'pst', r: 7, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'], terrace: 'left' },
        { num: '3023', type: 'pst', r: 6, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'], terrace: 'left' }, 
        { num: '3025', type: 'pst', r: 5, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '3026', type: 'pst', r: 4, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, 
        { num: '3027', type: 'psd', r: 3, c: 2, d: 'Double Bed', img: ['images/psd_1.jpg', 'images/psd_2.jpg'] },
        { num: '3028', type: 'pst', r: 2, c: 2, d: '2 Single Beds\n악취O-O-O(12/9~12/31)', img: ['images/pst_1.jpg', 'images/pst_2.jpg'], broken: 'right' }, 
        { num: '3029', type: 'pfs', r: 1, c: 2, d: '1 Double + 2 Singles', img: ['images/pfs_1.jpg', 'images/pfs_2.jpg'] },
        { num: '3030', type: 'pst', r: 1, c: 4, d: '2 Single Beds\n우천시 누수 발생', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, 
        { num: '3031', type: 'pst', r: 1, c: 5, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, 
        { num: '3032', type: 'pst', r: 1, c: 6, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '3033', type: 'plt', r: 1, c: 7, d: '2 Double Beds\n에어컨 실외기 소음(2단까지만 사용)', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3035', type: 'plt', r: 1, c: 8, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3036', type: 'plt', r: 1, c: 9, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] },
        { num: '3037', type: 'plt', r: 1, c: 10, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3038', type: 'plt', r: 1, c: 11, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3039', type: 'plt', r: 1, c: 12, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] },
        { num: '3050', type: 'plt', r: 1, c: 13, d: '2 Double Beds\n실외기 소음', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3051', type: 'plt', r: 1, c: 14, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3052', type: 'plt', r: 1, c: 15, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] },
        { num: '3053', type: 'plt', r: 1, c: 16, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] },
        { num: '3066', type: 'plt', r: 4, c: 6, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3065', type: 'plt', r: 4, c: 7, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3063', type: 'plt', r: 4, c: 8, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] },
        { num: '3062', type: 'plt', r: 4, c: 9, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3061', type: 'plt', r: 4, c: 10, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3060', type: 'plt', r: 4, c: 11, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] },
        { num: '3059', type: 'plt', r: 4, c: 12, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3058', type: 'plt', r: 4, c: 13, d: '2 Double Beds\n실외기 소음', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3057', type: 'plt', r: 4, c: 14, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] },
        { num: '3056', type: 'plt', r: 4, c: 15, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3055', type: 'plt', r: 4, c: 16, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }
    ],
    'dynamic-grid-5f': [
        { num: '5011', type: 'psd', r: 17, c: 4, d: 'Double Bed\n온수불량', img: ['images/psd_1.jpg', 'images/psd_2.jpg'] }, { num: '5012', type: 'pst', r: 17, c: 2, d: '2 Single Beds\n온수불량', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '5010', type: 'pst', r: 16, c: 4, d: '2 Single Beds\n온수불량', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, { num: '5013', type: 'pst', r: 16, c: 2, d: '2 Single Beds\n온수불량', img: ['images/pst_1.jpg', 'images/pst_2.jpg'], terrace: 'left' },
        { num: '5009', type: 'pst', r: 15, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, { num: '5015', type: 'pst', r: 15, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'], terrace: 'left' },
        { num: '5008', type: 'pst', r: 14, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, { num: '5016', type: 'pst', r: 14, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'], terrace: 'left' },
        { num: '5007', type: 'pst', r: 13, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, { num: '5017', type: 'pst', r: 13, c: 2, d: '2 Single Beds\n우천시 누수 발생 확인 후 판매', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '5006', type: 'psd', r: 12, c: 4, d: 'Double Bed', img: ['images/psd_1.jpg', 'images/psd_2.jpg'] }, { num: '5018', type: 'pst', r: 12, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '5005', type: 'pst', r: 9, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, { num: '5019', type: 'pst', r: 11, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'], terrace: 'left' },
        { num: '5003', type: 'pst', r: 8, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, { num: '5020', type: 'pst', r: 10, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'], terrace: 'left' },
        { num: '5002', type: 'pst', r: 7, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, { num: '5021', type: 'pst', r: 9, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'], terrace: 'left' },
        { num: '5001', type: 'pst', r: 6, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, { num: '5022', type: 'pst', r: 8, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'], terrace: 'left' },
        { num: '5023', type: 'pst', r: 7, c: 2, d: '2 Single Beds\n우천시 누수 발생 확인 후 판매', img: ['images/pst_1.jpg', 'images/pst_2.jpg'], terrace: 'left' }, { num: '5025', type: 'pst', r: 6, c: 2, d: '2 Single Beds\n우천시 누수 발생 확인 후 판매', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '5026', type: 'pst', r: 5, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, { num: '5027', type: 'pst', r: 4, c: 2, d: '2 Single Beds\n우천시 누수 발생', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '5028', type: 'pst', r: 3, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, { num: '5029', type: 'pst', r: 2, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '5031', type: 'psd', r: 1, c: 4, d: 'Double Bed', img: ['images/psd_1.jpg', 'images/psd_2.jpg'] }, { num: '5030', type: 'pds', r: 1, c: 2, d: '대표님객실', broken: 'right' },
        { num: '5032', type: 'pbn', r: 1, c: 7, d: '\n층 타입 : 단층\n침대타입 : King Bed\n욕실타입 : 샤워부스', img: ['images/5032_1.jpg', 'images/5032_2.jpg', 'images/5032_3.jpg', 'images/5032_4.jpg'] }, 
        { num: '5033', type: 'pbd', r: 1, c: 9, d: '\n층 타입 : 복층\n침대타입 : King Bed + 복층에 2 Single Beds\n욕실타입 : 샤워부스', img: ['images/5033_1.jpg', 'images/5033_2.jpg', 'images/5033_3.jpg', 'images/5033_4.jpg', 'images/5033_5.jpg'] },
        { num: '5035', type: 'pbd', r: 1, c: 11, d: '\n층 타입 : 복층\n침대타입 : King Bed + 복층에 2 Single Beds\n욕실타입 : 샤워부스', img: ['images/5033_1.jpg', 'images/5033_2.jpg', 'images/5033_3.jpg', 'images/5033_4.jpg', 'images/5033_5.jpg'] }, 
        { num: '5036', type: 'pbl', r: 1, c: 13, d: '\n층 타입 : 복층\n침대타입 : King Bed\n욕실타입 : 월풀', img: ['images/5036_1.jpg', 'images/5036_2.jpg', 'images/5036_3.jpg', 'images/5036_4.jpg', 'images/5036_5.jpg'] },
        { num: '5037', type: 'pbd', r: 4, c: 13, d: '\n층 타입 : 복층\n침대타입 : King Bed + 복층에 2 Single Beds\n욕실타입 : 샤워부스\n안전기 고장(판매지양)', img: ['images/5037_1.jpg', 'images/5037_2.jpg', 'images/5037_3.jpg', 'images/5037_4.jpg'] }, 
        { num: '5038', type: 'pbd', r: 4, c: 11, d: '\n층 타입 : 복층\n침대타입 : King Bed + 복층에 2 Single Beds\n욕실타입 : 샤워부스\n비데커버파손O-O-O(12/8~12/11)', img: ['images/5038_1.jpg', 'images/5038_2.jpg', 'images/5038_3.jpg', 'images/5038_4.jpg'] },
        { num: '5039', type: 'pbs', r: 4, c: 9, d: '\n층 타입 : 단층\n침대타입 : 2 Single Beds\n욕실타입 : 욕조', img: ['images/5039_1.jpg', 'images/5039_2.jpg', 'images/5039_3.jpg', 'images/5039_4.jpg'] }, 
        { num: '5050', type: 'pbr', r: 4, c: 7, d: '\n층 타입 : 복층\n침대타입 : 2 Double Beds\n욕실타입 : 월풀', img: ['images/5050_1.jpg', 'images/5050_2.jpg', 'images/5050_3.jpg', 'images/5050_4.jpg'] }
    ],
    'dynamic-grid-6f': [
        { num: '6010', type: 'pbn', r: 1, c: 2, d: '\n층 타입 : 단층\n침대타입 : King Bed\n욕실타입 : 샤워부스', img: ['images/6010_1.jpg', 'images/6010_2.jpg', 'images/6010_3.jpg'] }, 
        { num: '6009', type: 'pbs', r: 3, c: 2, d: '\n층 타입 : 복층\n침대타입 : King Bed\n욕실타입 : 샤워부스', img: ['images/6009_1.jpg', 'images/6009_2.jpg', 'images/6009_3.jpg', 'images/6009_4.jpg'] },
        { num: '6008', type: 'pbp', r: 5, c: 2, d: '\n층 타입 : 단층\n침대타입 : King Bed\n욕실타입 : 월풀', img: ['images/6008_1.jpg', 'images/6008_2.jpg', 'images/6008_3.jpg', 'images/6008_4.jpg'] }, 
        { num: '6007', type: 'pbp', r: 7, c: 2, d: '\n층 타입 : 복층\n침대타입 : King Bed\n욕실타입 : 월풀', img: ['images/6007_1.jpg', 'images/6007_2.jpg', 'images/6007_3.jpg'] },
        { num: '6006', type: 'pbp', r: 9, c: 2, d: '\n층 타입 : 복층\n침대타입 : King Bed\n욕실타입 : 월풀', img: ['images/6006_1.jpg', 'images/6006_2.jpg', 'images/6006_3.jpg', 'images/6006_4.jpg', 'images/6006_5.jpg'] },
        { num: '6001', type: 'pbs', r: 2, c: 4, d: '\n층 타입 : 복층\n침대타입 : 2 Single Beds\n욕실타입 : 샤워부스', img: ['images/6001_1.jpg', 'images/6001_2.jpg', 'images/6001_3.jpg', 'images/6001_4.jpg'] }, 
        { num: '6002', type: 'pbs', r: 4, c: 4, d: '\n층 타입 : 복층\n침대타입 : 2 Single Beds\n욕실타입 : 샤워부스', img: ['images/6001_1.jpg', 'images/6001_2.jpg', 'images/6001_3.jpg', 'images/6001_4.jpg'] },
        { num: '6003', type: 'pbd', r: 7, c: 4, d: '\n층 타입 : 단층\n침대타입 : King Bed\n욕실타입 : 욕조', img: ['images/6003_1.jpg', 'images/6003_2.jpg', 'images/6003_3.jpg'] }, 
        { num: '6005', type: 'pbp', r: 9, c: 4, d: '\n층 타입 : 복층\n침대타입 : 2 Single Beds\n욕실타입 : 욕조', img: ['images/6005_1.jpg', 'images/6005_2.jpg', 'images/6005_3.jpg'] }
    ]
};

function buildArchitectLayout() {
    for (const [gridId, rooms] of Object.entries(complexFloorData)) {
        const targetGrid = document.getElementById(gridId);
        if (!targetGrid) continue;
        
        rooms.forEach(room => {
            const card = document.createElement('div');
            card.className = `room-card ${room.type}`;
            card.onclick = () => showPvModal(room.num, room.type.toUpperCase(), room.d, room.img);
            
            if (gridId === 'dynamic-grid-5f' || gridId === 'dynamic-grid-6f') {
                if (['pbn', 'pbs', 'pbd', 'pbl', 'pbr', 'pbp'].includes(room.type)) {
                    card.classList.add('large-room');
                }
            }
            
            card.style.gridRow = room.r;
            card.style.gridColumn = room.c;
            card.innerHTML = `<div class="rn">${room.num}</div><div class="rt">${room.type.toUpperCase()}</div>`;

            // 테라스 표시 요소 추가
            if (room.terrace) {
                const terraceEl = document.createElement('div');
                terraceEl.className = `room-terrace terrace-${room.terrace}`;
                terraceEl.innerText = '테라스';
                // 테라스 클릭 시 객실 모달이 뜨는 것을 원치 않으면 아래 줄 주석 해제
                // terraceEl.onclick = (e) => e.stopPropagation();
                card.appendChild(terraceEl);
            }

            // 고장 객실 표시 (룸카드 오른쪽)
            if (room.broken) {
                const brokenEl = document.createElement('div');
                brokenEl.className = `room-broken broken-${room.broken}`;
                brokenEl.innerText = '고장';
                card.appendChild(brokenEl);
            }
            
            targetGrid.appendChild(card);
        });
    }
}

window.onclick = function(event) {
    if (event.target === document.getElementById('info-modal')) closeHotelModal();
    if (event.target === document.getElementById('roomModal')) closePvModal();
};
// 네비게이션바 토글 기능
function toggleSidebar() {
    const sidebar = document.getElementById('app-sidebar');
    sidebar.classList.toggle('open');
}

// 모바일 환경에서 메뉴 선택 시 사이드바 자동 닫기
function checkMobileClose() {
    if (window.innerWidth <= 768) {
        const sidebar = document.getElementById('app-sidebar');
        sidebar.classList.remove('open');
    }
}

function toggleChatWidget() {
    const panel = document.getElementById('chat-widget-panel');
    if (!panel) return;
    panel.classList.toggle('hidden');
}

function closeWidgetModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add('hidden');
}

// 본관(floorData) + 파크빌리지(complexFloorData) 전체 객실 통합 목록 생성
function getAllRoomsData() {
    const rooms = [];

    if (typeof floorData !== 'undefined') {
        Object.entries(floorData).forEach(([floorNo, data]) => {
            const hotelList = [...(data.riverRooms || []), ...(data.parkRooms || [])];
            hotelList.forEach(item => {
                if (typeof item === 'object') {
                    rooms.push({
                        building: '본관',
                        floor: `${floorNo}F`,
                        no: String(item.no),
                        type: item.type || '-',
                        info: item.info || '등록된 히스토리/세부사항이 없습니다.',
                        broken: Boolean(item.broken)
                    });
                } else {
                    rooms.push({
                        building: '본관',
                        floor: `${floorNo}F`,
                        no: String(item),
                        type: Number(item) >= 9100 ? 'IPD' : 'IDT',
                        info: '2 Single Beds',
                        broken: false
                    });
                }
            });
        });
    }

    if (typeof complexFloorData !== 'undefined') {
        Object.entries(complexFloorData).forEach(([gridId, list]) => {
            const floorLabel = gridId.replace('dynamic-grid-', '').toUpperCase();
            (list || []).forEach(room => {
                rooms.push({
                    building: '파크빌리지',
                    floor: floorLabel,
                    no: String(room.num),
                    type: (room.type || '-').toUpperCase(),
                    info: room.d || '등록된 히스토리/세부사항이 없습니다.',
                    broken: Boolean(room.broken)
                });
            });
        });
    }

    // 3. 파크빌리지 2층 객실 (#f2 .room-card)
    const f2Cards = document.querySelectorAll('#f2 .room-card');
    f2Cards.forEach(card => {
        const noEl = card.querySelector('.rn');
        const typeEl = card.querySelector('.rt');
        const roomNo = noEl ? noEl.innerText.trim() : '';
        const roomType = typeEl ? typeEl.innerText.trim() : '-';

        // onclick="showPvModal('2001', 'PST', '2 Single Beds', ...)" 에서 3번째 인자(세부사항) 추출
        const onclickAttr = card.getAttribute('onclick') || '';
        const match = onclickAttr.match(/showPvModal\([^,]+,\s*[^,]+,\s*'([^']*)'/);
        const infoText = match ? match[1] : '등록된 히스토리/세부사항이 없습니다.';

        if (roomNo) {
            rooms.push({
                building: '파크빌리지',
                floor: '2F',
                no: roomNo,
                type: roomType,
                info: infoText,
                broken: card.classList.contains('is-broken')
            });
        }
    });

    return rooms;
}

// 1) 현재 고장갯수 팝업 열기
function openBrokenPopup() {
    const allRooms = getAllRoomsData();
    const brokenRooms = allRooms.filter(r => r.broken);

    const summaryEl = document.getElementById('brokenSummaryText');
    const listBoxEl = document.getElementById('brokenRoomListBox');

    summaryEl.innerText = `현재 고장(O-O-O) 객실은 총 ${brokenRooms.length}개입니다.`;

    if (brokenRooms.length === 0) {
        listBoxEl.innerHTML = '<div class="widget-empty">현재 고장으로 표시된 객실이 없습니다.</div>';
    } else {
        listBoxEl.innerHTML = brokenRooms
            .map(r => `<div class="widget-chip">${r.building} ${r.floor} · <strong>${r.no}호</strong> (${r.type})</div>`)
            .join('');
    }

    document.getElementById('brokenPopupModal').classList.remove('hidden');
}

// 2) 룸 히스토리 객실번호 입력 팝업 열기
function openHistoryInputPopup() {
    const inputEl = document.getElementById('historyRoomInput');
    document.getElementById('historyInputModal').classList.remove('hidden');
    if (inputEl) {
        inputEl.value = '';
        setTimeout(() => inputEl.focus(), 50);
    }
}

// 객실번호 입력 후 히스토리(info) 팝업 표시
function submitRoomHistory() {
    const inputEl = document.getElementById('historyRoomInput');
    const targetNo = (inputEl ? inputEl.value : '').trim();

    if (!targetNo) {
        alert('객실번호를 입력해주세요.');
        return;
    }

    const allRooms = getAllRoomsData();
    const matched = allRooms.find(r => r.no === targetNo);

    closeWidgetModal('historyInputModal');

    const titleEl = document.getElementById('historyResultTitle');
    const metaEl = document.getElementById('historyResultMeta');
    const infoEl = document.getElementById('historyResultInfo');

    if (!matched) {
        titleEl.innerText = `${targetNo}호 조회 결과`;
        metaEl.innerText = '일치하는 객실을 찾지 못했습니다.';
        infoEl.innerText = '객실번호를 다시 확인해 주세요.';
    } else {
        titleEl.innerText = `${matched.no}호 룸 히스토리`;
        metaEl.innerText = `${matched.building} ${matched.floor} | 타입: ${matched.type}${matched.broken ? ' | 상태: 고장(O-O-O)' : ''}`;
        infoEl.innerText = matched.info;
    }

    document.getElementById('historyResultModal').classList.remove('hidden');
}
