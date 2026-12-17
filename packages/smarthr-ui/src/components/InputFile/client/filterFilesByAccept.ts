import attrAccept from 'attr-accept'

// HINT: input[accept]はファイル選択ダイアログのフィルタとしてのみ機能し、ドラッグ&ドロップには
// ブラウザが適用しないため、同じ構文(カンマ区切りの拡張子/MIMEタイプ/MIMEタイプの大分類)を
// attr-acceptで解釈して、選択されたファイルに同等のフィルタをかける
export const filterFilesByAccept = (files: File[], accept: string | undefined): File[] =>
  accept ? files.filter((file) => attrAccept(file, accept)) : files
