import attrAccept from 'attr-accept'

// HINT: input[accept]はファイル選択ダイアログのフィルタとしてのみ機能し、ドラッグ&ドロップには
// ブラウザが適用しないため、同じ構文(カンマ区切りの拡張子/MIMEタイプ/MIMEタイプの大分類)を
// attr-acceptで解釈して、選択されたファイルを「acceptに一致するもの」と「一致しないもの」に分ける
export const splitFilesByAccept = (files: File[], accept: string | undefined) => {
  const accepted: File[] = []
  const rejected: File[] = []

  files.forEach((file) => {
    const target = !accept || attrAccept(file, accept) ? accepted : rejected

    target.push(file)
  })

  return { accepted, rejected }
}
