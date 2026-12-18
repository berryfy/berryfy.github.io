// 정적 내보내기(output: export)는 generateStaticParams가 빈 배열이면 빌드를 멈춘다.
// 목록이 비면 어떤 목록과도 맞지 않는 자리 하나를 넘겨, 그 주소는 404로 만든다.
export const withPlaceholder = <T>(params: T[], placeholder: T): T[] =>
  params.length > 0 ? params : [placeholder];
