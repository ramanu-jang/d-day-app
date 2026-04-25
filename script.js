/**
 * Tailwind 디자인이 적용된 Momentum Counter의 메인 스크립트.
 * 우측 사이드바 폼 제출을 통해 목표 날짜와 이벤트명을 메인 카운터에 업데이트합니다.
 */
const DDayApp = {
    // interval 식별자를 저장 (다중 카운트다운 실행 방지)
    timerId: null,

    // 변경이 필요한 DOM 식별자들 모음
    elements: {
        form: document.getElementById('add-counter-form'),
        eventNameInput: document.getElementById('event-name-input'),
        targetDateInput: document.getElementById('target-date-input'),
        
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds'), // 디자인에 맞게 초(Seconds) 단위도 추가
        
        primaryEventName: document.getElementById('primary-event-name'),
        primaryTargetDate: document.getElementById('primary-target-date')
    },

    // 앱 구동 시 이벤트 리스너 연결
    init() {
        if (this.elements.form) {
            this.elements.form.addEventListener('submit', (e) => {
                e.preventDefault(); // 페이지 새로고침 방지
                this.handleEstablishCounter();
            });
        }
    },

    // 우측 폼에서 '카운터 등록하기' 버튼을 눌렀을 때의 동작
    handleEstablishCounter() {
        const eventName = this.elements.eventNameInput.value || "이름 없는 이벤트";
        const selectedDate = this.elements.targetDateInput.value;
        
        if (!selectedDate) {
            alert('목표 날짜를 선택해주세요.');
            return;
        }

        // 1. 이벤트 제목 업데이트
        this.elements.primaryEventName.innerText = eventName;
        
        // 2. 타겟 날짜 텍스트 업데이트 포맷 (예: 목표일: 2024년 10월 24일 · 00:00)
        const dateObj = new Date(`${selectedDate}T00:00:00`);
        const formattedDate = dateObj.toLocaleDateString('ko-KR', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        this.elements.primaryTargetDate.innerText = `목표일: ${formattedDate} · 00:00`;

        // 3. 기존 동작중이던 타이머가 있다면 삭제
        if (this.timerId) {
            clearInterval(this.timerId);
            this.timerId = null;
        }

        // 4. 새 이벤트에 대한 카운트다운 시작
        this.updateCountdown(selectedDate);
        this.timerId = setInterval(() => this.updateCountdown(selectedDate), 1000);
    },

    // 실제 남은 시간을 역산출하는 핵심 로직
    updateCountdown(dateString) {
        const targetDateObj = new Date(`${dateString}T00:00:00`);
        const now = new Date();
        
        const timeDifference = targetDateObj.getTime() - now.getTime();

        const secondMs = 1000;
        const minuteMs = secondMs * 60;
        const hourMs = minuteMs * 60;
        const dayMs = hourMs * 24;

        if (timeDifference < 0) {
            // 과거 날짜일 경우 (D+일) 처리
            const daysPassed = Math.floor(Math.abs(timeDifference) / dayMs) + 1;
            this.renderTime(0, 0, 0, 0); 
            this.elements.primaryTargetDate.innerText = `기한 만료 (D+${daysPassed})`;
            return;
        }

        // 일, 시간, 분, 초 계산
        const daysLeft = Math.floor(timeDifference / dayMs);
        const hoursLeft = Math.floor((timeDifference % dayMs) / hourMs);
        const minutesLeft = Math.floor((timeDifference % hourMs) / minuteMs);
        const secondsLeft = Math.floor((timeDifference % minuteMs) / secondMs);

        this.renderTime(daysLeft, hoursLeft, minutesLeft, secondsLeft);
    },

    // 연산된 값을 HTML 화면에 주입
    renderTime(d, h, m, s) {
        this.elements.days.innerText = this.formatNumber(d);
        this.elements.hours.innerText = this.formatNumber(h);
        this.elements.minutes.innerText = this.formatNumber(m);
        this.elements.seconds.innerText = this.formatNumber(s);
    },

    // 미관을 위해 한 자리 수에는 '0' 붙여주기
    formatNumber(num) {
        return num < 10 ? `0${num}` : num.toString();
    }
};

document.addEventListener('DOMContentLoaded', () => {
    DDayApp.init();
});
