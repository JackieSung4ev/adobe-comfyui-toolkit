# Adobe & ComfyUI Toolkit

用于集中整理 Photoshop 脚本、Illustrator 脚本和 ComfyUI workflows。目标是：一眼能查到用途、入口文件、运行方式、依赖和后续维护记录。

## 快速入口

| 类型 | 路径 | 当前内容 |
| --- | --- | --- |
| Photoshop scripts | [photoshop/scripts](photoshop/scripts/README.md) | 图层旋转复制 / 扇形排布 |
| Illustrator scripts | [illustrator/scripts](illustrator/scripts/README.md) | 批量导入图片到画板 |
| ComfyUI workflows | [comfyui/workflows](comfyui/workflows/README.md) | LTX 2.3 workflow |
| 维护规范 | [docs](docs/README.md) | 命名、README、版本记录建议 |
| README 模板 | [templates](templates/README.md) | 新脚本和新 workflow 模板 |

## 目录结构

```text
adobe-comfyui-toolkit/
  photoshop/
    scripts/
      <script-slug>/
        README.md
        *.jsx
  illustrator/
    scripts/
      <script-slug>/
        README.md
        *.jsx
  comfyui/
    workflows/
      <workflow-slug>/
        README.md
        *.json
  docs/
  templates/
```

## 收录清单

### Photoshop

| 名称 | 路径 | 用途 |
| --- | --- | --- |
| 旋转复制 / 扇形排布 | [photoshop/scripts/rotate-copy-spread](photoshop/scripts/rotate-copy-spread/README.md) | 将选中的图层按角度和间距展开，适合产品图层扇形排版 |

### Illustrator

| 名称 | 路径 | 用途 |
| --- | --- | --- |
| Batch Import Images To Artboards | [illustrator/scripts/batch-import-images-to-artboards](illustrator/scripts/batch-import-images-to-artboards/README.md) | 批量把图片导入到多个画板，并按印刷尺寸和出血排版 |

### ComfyUI

| 名称 | 路径 | 用途 |
| --- | --- | --- |
| LTX 2.3 | [comfyui/workflows/ltx-2.3](comfyui/workflows/ltx-2.3/README.md) | LTX 2.3 图片转视频、首尾帧 workflow |

## 新增内容流程

1. 在对应分类下新建一个英文 slug 文件夹，例如 `photoshop/scripts/export-layers-as-png/`。
2. 复制 [templates/SCRIPT_README.md](templates/SCRIPT_README.md) 或 [templates/WORKFLOW_README.md](templates/WORKFLOW_README.md) 到新文件夹，并改名为 `README.md`。
3. 把脚本、workflow JSON、示例图或说明文件放进同一文件夹。
4. 回到本 README 和对应分类 README，追加一行索引。
5. 大文件、模型、导出结果和临时产物不要提交到仓库。

