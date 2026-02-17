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
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
  }
}

// 다크모드 토글 기능
function initThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.querySelector('.theme-icon');
  
  if (themeToggle && themeIcon) {
    // 현재 테마에 맞게 아이콘 설정
    updateThemeIcon(themeIcon);
    
    themeToggle.addEventListener('click', function() {
      document.body.classList.toggle('dark-mode');
      
      // 테마 저장
      if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
      } else {
        localStorage.setItem('theme', 'light');
      }
      
      // 아이콘 업데이트
      updateThemeIcon(themeIcon);
    });
  }
}

// 테마 아이콘 업데이트
function updateThemeIcon(iconElement) {
  if (document.body.classList.contains('dark-mode')) {
    iconElement.textContent = '☀️';
  } else {
    iconElement.textContent = '🌙';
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
