# Batch Import Images To Artboards

## 用途

批量选择图片文件夹，自动创建 Illustrator 文档和多个画板，把图片逐张放入对应画板。适合需要把一批图片快速整理成统一印刷尺寸的场景。

## 文件

| 文件 | 说明 |
| --- | --- |
| `Batch_Import_Images_To_Artboards.jsx` | Illustrator ExtendScript 脚本入口 |

## 当前脚本行为

- 选择一个图片文件夹。
- 过滤 `jpg`、`jpeg`、`png`、`tif`、`tiff`、`psd` 文件。
- 按自然排序处理文件名。
- 新建 CMYK 文档。
- 创建 `120 x 180 mm` 画板。
- 设置 `3 mm` 出血。
- 按网格自动排布多个画板。
- 将每张图片按填充方式缩放到画板加出血区域。
- 尝试嵌入图片，失败时保留链接。

## 运行方式

1. 打开 Illustrator。
2. 选择 `File > Scripts > Other Script...`。
3. 选择 `Batch_Import_Images_To_Artboards.jsx`。
4. 在弹窗中选择图片所在文件夹。
5. 检查画板、图片裁切和嵌入状态。

## 可调参数

| 参数 | 默认值 | 说明 |
| --- | --- | --- |
| `ART_W` | `120 mm` | 单个画板宽度 |
| `ART_H` | `180 mm` | 单个画板高度 |
| `BLEED` | `3 mm` | 出血 |
| `GAP` | `20 mm` | 画板间距 |

## 维护记录

| 日期 | 说明 |
| --- | --- |
| 2026-05-25 | 从原始 `Illustrator Script/Batch_Import_Images_To_Artboards` 目录纳入仓库 |

