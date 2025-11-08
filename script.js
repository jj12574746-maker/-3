// 장소 데이터
const places = {
    '답답': [
        {
            name: '서울시립미술관',
            image: 'images/seoul-museum.jpg',
            description: '외부도 내부도 감각있는 미술관! 대부분 무료 전시로 운영합니다. 예술가들의 작품을 보며 세상을 보는 시각과 관점을 넓혀보세요! 답답함이 사라지지 않을까요?'
        },
        {
            name: '에무시네마',
            image: 'images/emusi-cinema.jpg',
            description: '아담하고 분위기 있는 영화관입니다! 아래층은 아늑한 북카페가 있어요. 옥상에서 불끄고 영화보는 별빛영화제도 있답니다! 기분전환 겸 로맨스 영화 어때요?'
        },
        {
            name: '청계광장',
            image: 'images/cheonggye-plaza.jpg',
            description: '유명한 현대미술가 올덴버그의 <스프링>이 대표적인 청계광장입니다! 잔잔히 흐르는 시원한 물을 보며 답답한 마음을 씻어내려보는건 어떤가요? 느긋하게 앉아있으면 분명 나아질 거예요!'
        }
    ],
    '외로움': [
        {
            name: '서울광장',
            image: 'images/seoul-plaza.jpg',
            description: '수많은 사람들이 모이는 서울광장! 종종 재밌는 행사도 진행한다고 해요. 왁자지껄한 분위기 속에서 외로움을 덜어보는 건 어떠신가요?'
        },
        {
            name: '광화문광장',
            image: 'images/gwanghwamun.jpg',
            description: '광화문까지 길게 이어진 광장입니다. 밤에는 조명이 더욱 아름답게 빛난답니다! 친구들과 한복입고 경복궁 야간 개장을 가도 즐거울 것 같아요!'
        },
        {
            name: '고종의 길',
            image: 'images/gojong-path.jpg',
            description: '고종이 러시아 공사관으로 갈 때 지나간 길이랍니다. 조금 외롭더라도 좋아하는 노래를 듣고 푸른 하늘을 보며 담벼락을 따라 걸으면 기분이 나아지지 않을까요? 친구와 함께라면 더욱 좋겠네요! :)'
        }
    ]
};

// 모달 요소
const modal = document.getElementById('resultModal');
const modalTitle = document.getElementById('modalTitle');
const modalImage = document.getElementById('modalImage');
const modalDescription = document.getElementById('modalDescription');
const closeBtn = document.querySelector('.close');

// 카드 클릭 이벤트
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', function() {
        const feeling = this.getAttribute('data-feeling');
        
        if (places[feeling]) {
            // 랜덤으로 장소 선택
            const randomPlace = places[feeling][Math.floor(Math.random() * places[feeling].length)];
            
            // 모달에 정보 표시
            modalTitle.textContent = randomPlace.name;
            modalImage.src = randomPlace.image;
            modalImage.alt = randomPlace.name;
            modalDescription.textContent = randomPlace.description;
            
            // 모달 표시
            modal.style.display = 'block';
        }
    });
});

// 모달 닫기
closeBtn.addEventListener('click', function() {
    modal.style.display = 'none';
});

// 모달 외부 클릭 시 닫기
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

