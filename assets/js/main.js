// Header와 Footer 동적 로드
document.addEventListener('DOMContentLoaded', function() {
  
  // 다크모드 초기화 (페이지 로드 시 저장된 설정 적용)
  initTheme();
  
  // Header 로드
  fetch('components/header.html')
    .then(response => response.text())
    .then(data => {
      const headerPlaceholder = document.getElementById('header-placeholder');
      if (headerPlaceholder) {
        headerPlaceholder.innerHTML = data;
        initMobileMenu();
        initThemeToggle();
      }
    })
    .catch(error => console.error('Header 로드 실패:', error));

  // Footer 로드
  fetch('components/footer.html')
    .then(response => response.text())
    .then(data => {
      const footerPlaceholder = document.getElementById('footer-placeholder');
      if (footerPlaceholder) {
        footerPlaceholder.innerHTML = data;
      }
    })
    .catch(error => console.error('Footer 로드 실패:', error));
});

// 다크모드 초기화
function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  
  // 저장된 테마가 없으면 OS 설정을 따름 (CSS의 prefers-color-scheme이 처리)
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
  } else if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    document.body.classList.remove('dark-mode');
  }
  // savedTheme === 'auto' 또는 null인 경우 클래스를 추가하지 않아 CSS의 prefers-color-scheme이 작동
}

// OS의 다크모드 설정 확인
function getSystemTheme() {
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

// 현재 적용된 테마 확인 (수동 설정 또는 OS 설정)
function getCurrentTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme && savedTheme !== 'auto') {
    return savedTheme;
  }
  return getSystemTheme();
}

// 다크모드 토글 기능 (3-state: auto → light → dark → auto)
function initThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.querySelector('.theme-icon');
  
  if (themeToggle && themeIcon) {
    // 현재 테마에 맞게 아이콘 설정
    updateThemeIcon(themeIcon);
    
    themeToggle.addEventListener('click', function() {
      const savedTheme = localStorage.getItem('theme') || 'auto';
      let newTheme;
      
      // 3-state 순환: auto → light → dark → auto
      if (savedTheme === 'auto' || savedTheme === null) {
        // OS가 다크모드면 라이트로, 라이트모드면 다크로 전환
        newTheme = getSystemTheme() === 'dark' ? 'light' : 'dark';
      } else if (savedTheme === 'light') {
        newTheme = 'dark';
      } else {
        newTheme = 'auto';
      }
      
      // 테마 저장
      localStorage.setItem('theme', newTheme);
      
      // 테마 적용
      applyTheme(newTheme);
      
      // 아이콘 업데이트
      updateThemeIcon(themeIcon);
    });
  }
  
  // OS 테마 변경 감지
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
      const savedTheme = localStorage.getItem('theme');
      // auto 모드일 때만 OS 설정 변경에 반응
      if (!savedTheme || savedTheme === 'auto') {
        updateThemeIcon(document.querySelector('.theme-icon'));
      }
    });
  }
}

// 테마 적용
function applyTheme(theme) {
  if (theme === 'dark') {
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
  } else if (theme === 'light') {
    document.body.classList.add('light-mode');
    document.body.classList.remove('dark-mode');
  } else {
    // auto 모드: 클래스 제거하여 CSS의 prefers-color-scheme이 작동하도록
    document.body.classList.remove('dark-mode');
    document.body.classList.remove('light-mode');
  }
}

// 테마 아이콘 업데이트
function updateThemeIcon(iconElement) {
  const savedTheme = localStorage.getItem('theme') || 'auto';
  
  if (savedTheme === 'auto') {
    iconElement.textContent = '🌓'; // 자동 (OS 설정 따름)
    iconElement.parentElement.title = '테마: 자동 (OS 설정)';
  } else if (savedTheme === 'dark') {
    iconElement.textContent = '☀️'; // 다크모드 (해 아이콘)
    iconElement.parentElement.title = '테마: 다크모드';
  } else {
    iconElement.textContent = '🌙'; // 라이트모드 (달 아이콘)
    iconElement.parentElement.title = '테마: 라이트모드';
  }
}

// 모바일 메뉴 토글 기능
function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      this.classList.toggle('active');
    });
  }
}

// 스크롤 시 헤더 스타일 변경
window.addEventListener('scroll', function() {
  const header = document.querySelector('.site-header');
  if (header) {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
});
