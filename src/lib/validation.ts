export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
export const PASSWORD_MIN = 8
/** 문제가 없으면 빈 문자열 */
export const checkPassword = (pw: string) =>
  pw.length < PASSWORD_MIN ? `비밀번호는 ${PASSWORD_MIN}자 이상이어야 합니다.` : ''
