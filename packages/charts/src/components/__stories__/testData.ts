/**
 * Chart コンポーネント用の共有テストデータ
 * Playground Story と VRT Story で重複を排除するために使用
 */

/**
 * 少データポイント（5個）- 単一データセット
 */
export const singleSmall = {
  labels: ['A', 'B', 'C', 'D', 'E'],
  datasets: [
    {
      label: 'データ1',
      data: [12, 19, 3, 5, 2],
    },
  ],
}

/**
 * 少データポイント（5個）- 複数データセット（3個）
 */
export const multiSmall = {
  labels: ['A', 'B', 'C', 'D', 'E'],
  datasets: [
    {
      label: 'データ1',
      data: [12, 19, 3, 5, 2],
    },
    {
      label: 'データ2',
      data: [8, 11, 15, 7, 9],
    },
    {
      label: 'データ3',
      data: [5, 14, 8, 12, 6],
    },
  ],
}

const stackedGroupsSource = [
  { group: '項目A', values: [12, 19, 3] },
  { group: '項目B', values: [8, 11] },
  { group: '項目C', values: [5, 14, 8, 12] },
  { group: '項目D', values: [30] },
  { group: '項目E', values: [18, 4] },
  { group: '項目F', values: [9, 0, 6] },
]

/**
 * 項目ごとに内訳が異なるデータ。内訳ごとにデータセットを分け、その項目以外はnullにする
 */
export const stackedGroups = {
  labels: stackedGroupsSource.map((g) => g.group),
  datasets: stackedGroupsSource.flatMap((g, groupIndex) =>
    g.values.map((value, itemIndex) => ({
      label: `${g.group}のデータ${itemIndex + 1}`,
      data: stackedGroupsSource.map((_, i) => (i === groupIndex ? value : null)),
    })),
  ),
}

/**
 * 少データポイント（5個）- 多数データセット（20個）の datasets 部分
 * labels はチャート種別ごとに story 側で付与する
 */
// 狭いコンテナでテーブルが溢れる程度の行数・列数を持つデータ
export const monthlyByDepartment = {
  labels: Array.from({ length: 12 }, (_, i) => `${i + 1}月`),
  datasets: ['営業部', '開発部'].map((label, datasetIndex) => ({
    label,
    data: Array.from({ length: 12 }, (_, i) => ((i * 7 + datasetIndex * 13) % 40) + 10),
  })),
}

export const multi20Datasets = [
  [12, 19, 3, 5, 2],
  [8, 4, 15, 11, 17],
  [14, 9, 6, 18, 3],
  [5, 16, 12, 2, 10],
  [17, 7, 4, 13, 8],
  [3, 11, 19, 6, 14],
  [10, 2, 8, 17, 5],
  [15, 13, 11, 4, 18],
  [6, 18, 2, 9, 12],
  [11, 5, 17, 14, 7],
  [4, 12, 9, 16, 3],
  [16, 8, 13, 7, 19],
  [2, 14, 6, 10, 15],
  [9, 17, 5, 3, 11],
  [13, 6, 18, 12, 4],
  [7, 15, 10, 5, 16],
  [18, 3, 14, 8, 12],
  [4, 13, 7, 19, 9],
  [11, 6, 16, 2, 14],
  [15, 10, 5, 12, 8],
].map((data, i) => ({
  label: `データ${i + 1}`,
  data,
}))

/**
 * 多データポイント（12個）- 複数データセット（3個）
 */
export const manyPoints = {
  labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
  datasets: [
    {
      label: 'データ1',
      data: [12, 19, 3, 5, 2, 18, 7, 15, 8, 11, 4, 14],
    },
    {
      label: 'データ2',
      data: [8, 11, 15, 7, 9, 5, 13, 6, 17, 9, 12, 10],
    },
    {
      label: 'データ3',
      data: [5, 14, 8, 12, 6, 11, 9, 18, 4, 13, 7, 16],
    },
  ],
}

/**
 * Radar チャート用 - 少データ（5軸）- 単一データセット
 */
export const radarSingleSmall = {
  labels: ['企画力', '実行力', '協調性', '分析力', 'コミュニケーション'],
  datasets: [
    {
      label: 'データ1',
      data: [80, 65, 90, 55, 75],
    },
  ],
}

/**
 * Radar チャート用 - 少データ（5軸）- 複数データセット（3個）
 */
export const radarMultiSmall = {
  labels: ['企画力', '実行力', '協調性', '分析力', 'コミュニケーション'],
  datasets: [
    {
      label: 'グループA',
      data: [80, 65, 90, 55, 75],
    },
    {
      label: 'グループB',
      data: [60, 80, 70, 85, 60],
    },
    {
      label: 'グループC',
      data: [70, 55, 80, 65, 90],
    },
  ],
}

/**
 * Radar チャート用 - 多軸（8軸）- 複数データセット（2個）
 */
export const radarManyAxes = {
  labels: ['速度', '精度', '安全性', '快適性', '経済性', '環境性能', '耐久性', '操作性'],
  datasets: [
    {
      label: 'モデルA',
      data: [85, 70, 90, 75, 60, 80, 65, 70],
    },
    {
      label: 'モデルB',
      data: [70, 85, 75, 80, 75, 65, 80, 85],
    },
  ],
}

/**
 * chart.js オプションのサンプル
 */
export const chartJsOptionsExamples = {
  /**
   * データラベル表示設定
   */
  datalabels: {
    plugins: {
      datalabels: {
        display: true,
        anchor: 'end' as const,
        align: 'end' as const,
        color: '#333',
        font: {
          weight: 'bold' as const,
          size: 12,
        },
      },
    },
  },

  /**
   * データラベル表示設定（線グラフ用：背景・枠線付き）
   */
  datalabelsWithBorder: {
    plugins: {
      datalabels: {
        display: true,
        backgroundColor: '#fff',
        borderColor: '#333',
        borderWidth: 1,
        borderRadius: 4,
        color: '#333',
        font: {
          weight: 'bold' as const,
          size: 12,
        },
        padding: 4,
      },
    },
  },

  /**
   * スケール・目盛りカスタマイズ
   */
  customScales: {
    scales: {
      y: {
        ticks: {
          stepSize: 50,
        },
        suggestedMax: 150,
      },
    },
  },

  /**
   * 包括的なカスタマイズ例（データラベル + スケール設定）
   */
  comprehensive: {
    plugins: {
      datalabels: {
        display: true,
        anchor: 'end' as const,
        align: 'end' as const,
        color: '#333',
        font: {
          weight: 'bold' as const,
          size: 12,
        },
      },
    },
    scales: {
      y: {
        ticks: {
          stepSize: 50,
        },
        suggestedMax: 150,
      },
      x: {
        title: {
          display: true,
          text: 'ユーザーレベル',
        },
      },
    },
    datasets: {
      bar: {
        barPercentage: 0.8,
        categoryPercentage: 0.9,
      },
    },
  },
}

/**
 * Doughnut チャート用 - 構成比（4セグメント）
 */
export const doughnutSmall = {
  labels: ['正社員', '契約社員', 'パート', '業務委託'],
  datasets: [
    {
      label: '雇用形態',
      data: [540, 180, 320, 60],
    },
  ],
}

/**
 * Doughnut チャート用 - セグメント1つ（隙間を空ける相手がいないケース）
 */
export const doughnutSingleSegment = {
  labels: ['正社員'],
  datasets: [
    {
      label: '雇用形態',
      data: [540],
    },
  ],
}

/**
 * Doughnut チャート用 - 値0のセグメントを含む（隙間だけが残らないかの確認用）
 */
export const doughnutWithZero = {
  labels: ['正社員', '契約社員', 'パート', '業務委託'],
  datasets: [
    {
      label: '雇用形態',
      data: [540, 0, 320, 60],
    },
  ],
}
