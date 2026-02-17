# 네이버 지도 API 설정 가이드

## 1. 네이버 클라우드 플랫폼 API 키 발급

### 단계별 가이드
1. [네이버 클라우드 플랫폼](https://www.ncloud.com) 접속
2. 회원가입 및 로그인
3. 콘솔 접속
4. **AI·NAVER API** > **Application** 메뉴 선택
5. **Application 등록** 클릭
6. 애플리케이션 이름 입력
7. **Maps** 서비스 선택
   - Web Dynamic Map (필수)
8. Web 서비스 URL 등록
   - 개발 환경: `http://localhost`, `http://127.0.0.1`
   - 운영 환경: 실제 도메인 주소 입력
9. **등록하기** 클릭
10. 발급받은 **Client ID** 복사

## 2. contact.html 파일 수정

`contact.html` 파일의 7번째 줄에서 `YOUR_CLIENT_ID` 부분을 발급받은 Client ID로 교체합니다.

```html
<!-- 수정 전 -->
<script type="text/javascript" src="https://openapi.map.naver.com/openapi/v3/maps.js?ncpClientId=YOUR_CLIENT_ID"></script>

<!-- 수정 후 (예시) -->
<script type="text/javascript" src="https://openapi.map.naver.com/openapi/v3/maps.js?ncpClientId=abcdefghijk123"></script>
```

## 3. 지도 위치 변경

실제 회사 위치로 좌표를 변경하려면 `contact.html` 파일의 JavaScript 코드에서 좌표값을 수정합니다.

### 좌표 찾는 방법
1. [네이버 지도](https://map.naver.com) 접속
2. 회사 주소 검색
3. 해당 위치를 우클릭 > **여기가 어딘가요?** 클릭
4. 표시된 좌표 확인 (위도, 경도)

### 코드 수정 예시
```javascript
// 현재 설정 (강남역 근처)
center: new naver.maps.LatLng(37.5047, 127.0495)

// 수정 예시 (자신의 좌표로 변경)
center: new naver.maps.LatLng(위도, 경도)
```

## 4. 마커 및 정보창 커스터마이징

### 회사 정보 수정
`contact.html` 파일의 정보창 내용을 수정합니다:

```javascript
var infoWindow = new naver.maps.InfoWindow({
  content: '<div style="padding:10px;"><strong>회사명</strong><br>실제 주소</div>'
});
```

### 마커 위치도 동일하게 변경
```javascript
var marker = new naver.maps.Marker({
  position: new naver.maps.LatLng(위도, 경도),
  map: map,
  title: '회사명'
});
```

## 5. 테스트

1. 로컬 서버 실행:
   ```bash
   python -m http.server 8000
   ```

2. 브라우저에서 확인:
   ```
   http://localhost:8000/contact.html
   ```

## 참고사항

- 무료 플랜: 일 100,000건 API 호출 제공
- API 키는 외부에 노출되지 않도록 주의
- 운영 환경에서는 반드시 도메인 제한 설정 권장

## 문제 해결

### 지도가 표시되지 않을 때
1. API 키가 올바르게 입력되었는지 확인
2. 브라우저 콘솔(F12)에서 에러 메시지 확인
3. Web 서비스 URL에 현재 접속 URL이 등록되어 있는지 확인

### 자세한 문서
- [네이버 지도 JavaScript API 가이드](https://navermaps.github.io/maps.js.ncp/)
