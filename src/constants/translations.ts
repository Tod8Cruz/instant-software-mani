export type Language = 'ko' | 'en' | 'ja';

export interface Translation {
  orderInfo: string;
  platform: string;
  name: string;
  orderNo: string;
  designSet: string;
  upload: string;
  editTool: string;
  frameColor: string;
  hole: string;
  submit: string;
  submitting: string;
  imgGen: string;
  sending: string;
  delSel: string;
  clearAll: string;
  flip: string;
  gray: string;
  grayOn: string;
  rotate: string;
  optional: string;
  alertInfo: string;
  alertSel: string;
  alertDel: string;
  confirmClear: string;
  confirmBack: string;
  success: string;
  statusReady: string;
  statusFail: string;
  optMall: string;
  optAbly: string;
  optIdus: string;
  optNaver: string;
  plhName: string;
  plhOrder: string;
  footer: string;
  btnOk: string;
  btnCancel: string;
  login: string;
  logout: string;
  mypage: string;
  adminPage: string;
  loginRequired: string;
  loginToSubmit: string;
  myOrders: string;
  noOrders: string;
  orderDate: string;
  orderStatus: string;
  statusPending: string;
  statusCompleted: string;
}

export const TRANSLATIONS: Record<Language, Translation> = {
  ko: {
    orderInfo: '주문 정보',
    platform: '구매 플랫폼',
    name: '주문자 성함',
    orderNo: '주문번호',
    designSet: '디자인 설정',
    upload: '사진 업로드',
    editTool: '사진 편집 도구',
    frameColor: '프레임 색상',
    hole: '키링 구멍 위치 표시',
    submit: '제작 완료 및 전송',
    submitting: '처리 중...',
    imgGen: '이미지 생성 중...',
    sending: '전송 중...',
    delSel: '선택 삭제',
    clearAll: '전체 초기화',
    flip: '좌우반전',
    gray: '흑백모드',
    grayOn: '흑백 ON',
    rotate: '회전 45°',
    optional: '선택',
    alertInfo: '주문자 성함을 입력해주세요.',
    alertSel: '편집할 사진을 먼저 선택해주세요.',
    alertDel: '삭제할 사진을 클릭해서\n선택해주세요.',
    confirmClear: '모든 사진을 삭제하시겠습니까?',
    confirmBack: '편집 내용이 사라집니다.\n뒤로 가시겠습니까?',
    success: '제작이 완료되었습니다!\n전송 성공.\n확인을 누르면 도안이 초기화되어\n바로 다음 작업을 할 수 있습니다.',
    statusReady: '다음 작업을 진행하세요.',
    statusFail: '❌ 실패',
    optMall: '자사몰',
    optAbly: '에이블리',
    optIdus: '아이디어스',
    optNaver: '네이버 스마트스토어',
    plhName: '예: 홍길동',
    plhOrder: '예: 20260125-00001',
    footer: '마니연구소<br>COPYRIGHT ⓒMANI LABORATORY ALL RIGHTS RESERVED.<br>본 서비스는 개인 소장 목적으로만 이용 가능하며, 상업적 용도(연예인 사진 판매 등)의 제작은 불가합니다.<br>타인의 초상권 및 저작권을 침해하여 발생하는 모든 법적 책임은 주문자에게 있습니다.<br>제작이 완료된 원본 파일은 일정 기간 후 자동 파기됩니다.',
    btnOk: '확인',
    btnCancel: '취소',
    login: '로그인',
    logout: '로그아웃',
    mypage: '마이페이지',
    adminPage: '관리자',
    loginRequired: '로그인이 필요합니다',
    loginToSubmit: '주문을 제출하려면 Google 로그인이 필요합니다.',
    myOrders: '내 주문 내역',
    noOrders: '주문 내역이 없습니다.',
    orderDate: '주문일',
    orderStatus: '상태',
    statusPending: '제작 중',
    statusCompleted: '완료',
  },
  en: {
    orderInfo: 'Order Info',
    platform: 'Platform',
    name: 'Your Name',
    orderNo: 'Order No.',
    designSet: 'Design Settings',
    upload: 'Upload Photos',
    editTool: 'Edit Tools',
    frameColor: 'Frame Color',
    hole: 'Show Keyring Hole',
    submit: 'Submit Order',
    submitting: 'Processing...',
    imgGen: 'Generating...',
    sending: 'Sending...',
    delSel: 'Delete Selected',
    clearAll: 'Clear All',
    flip: 'Flip X',
    gray: 'B&W Mode',
    grayOn: 'B&W ON',
    rotate: 'Rotate 45°',
    optional: 'Optional',
    alertInfo: 'Please enter your name.',
    alertSel: 'Please select a photo first.',
    alertDel: 'Select a photo to delete.',
    confirmClear: 'Delete all photos?',
    confirmBack: 'Edits will be lost.\nGo back?',
    success: 'Submission Successful!\nPress OK to reset for the next order.',
    statusReady: 'Ready for next order.',
    statusFail: '❌ Failed',
    optMall: 'Official Mall',
    optAbly: 'Ably',
    optIdus: 'Idus',
    optNaver: 'Naver Smart Store',
    plhName: 'Ex: Gildong Hong',
    plhOrder: 'Ex: 20260125-00001',
    footer: 'MANI LABORATORY<br>COPYRIGHT ⓒMANI LABORATORY ALL RIGHTS RESERVED.<br>Personal use only. Commercial use is prohibited.<br>Users are responsible for copyright/portrait rights.<br>Files are auto-deleted after a period.',
    btnOk: 'OK',
    btnCancel: 'Cancel',
    login: 'Login',
    logout: 'Logout',
    mypage: 'My Page',
    adminPage: 'Admin',
    loginRequired: 'Login Required',
    loginToSubmit: 'Please sign in with Google to submit your order.',
    myOrders: 'My Orders',
    noOrders: 'No orders found.',
    orderDate: 'Date',
    orderStatus: 'Status',
    statusPending: 'In Progress',
    statusCompleted: 'Completed',
  },
  ja: {
    orderInfo: '注文情報',
    platform: '購入サイト',
    name: 'お名前',
    orderNo: '注文番号',
    designSet: 'デザイン設定',
    upload: '写真アップロード',
    editTool: '編集ツール',
    frameColor: 'フレーム色',
    hole: 'キーリング穴を表示',
    submit: '制作完了・送信',
    submitting: '処理中...',
    imgGen: '画像生成中...',
    sending: '送信中...',
    delSel: '選択削除',
    clearAll: '全削除',
    flip: '左右反転',
    gray: 'モノクロ',
    grayOn: 'モノクロ ON',
    rotate: '45度回転',
    optional: '任意',
    alertInfo: 'お名前を入力してください。',
    alertSel: '編集する写真を選択してください。',
    alertDel: '削除する写真を選択してください。',
    confirmClear: '全ての写真を削除しますか？',
    confirmBack: '編集内容が消えます。\n戻りますか？',
    success: '送信完了しました！\n確認を押すとリセットされ、\n次の作業が可能です。',
    statusReady: '次の作業をどうぞ。',
    statusFail: '❌ 失敗',
    optMall: '公式モール',
    optAbly: 'Ably',
    optIdus: 'Idus',
    optNaver: 'Naver Smart Store',
    plhName: '例: ホン・ギルドン',
    plhOrder: '例: 20260125-00001',
    footer: 'マニ研究所<br>COPYRIGHT ⓒMANI LABORATORY ALL RIGHTS RESERVED.<br>個人所蔵目的のみ利用可能です。商用利用は不可です。<br>肖像権・著作権に関する責任は注文者にあります。<br>完了したファイルは一定期間後に自動削除されます。',
    btnOk: '確認',
    btnCancel: 'キャンセル',
    login: 'ログイン',
    logout: 'ログアウト',
    mypage: 'マイページ',
    adminPage: '管理者',
    loginRequired: 'ログインが必要です',
    loginToSubmit: '注文を送信するにはGoogleログインが必要です。',
    myOrders: '注文履歴',
    noOrders: '注文履歴がありません。',
    orderDate: '注文日',
    orderStatus: 'ステータス',
    statusPending: '制作中',
    statusCompleted: '完了',
  },
};
