# Conventions

## 命名

- 根目录按资源类型命名：`photoshop script`、`illustrator script`、`comfyui workflow`。
- 子文件夹使用英文小写 slug：`batch-import-images-to-artboards`。
- README 标题可以使用中文、英文或中英混排。
- 脚本入口文件保留原始命名，避免破坏使用习惯。
- ComfyUI workflow 文件可以保留原始导出名。

## 目录粒度

一个独立功能一个目录：

```text
photoshop script/export-layers-as-png/
  README.md
  ExportLayersAsPng.jsx
```

不要把多个不同用途的脚本或 workflow 直接堆在分类根目录。

## README 必填内容

每个脚本或 workflow 的 README 至少包含：

- 用途
- 文件清单
- 使用前准备
- 运行方式
- 可调参数或依赖记录
- 维护记录

## 大文件策略

不要提交模型、缓存、导出视频、PSD/AI 工作文件和批量输出结果。必要时只提交轻量预览图，并在 README 中说明原始文件位置。

## 更新索引

新增内容后同步更新：

- 根目录 [README.md](../README.md)
- 对应分类 README，例如 [photoshop script/README.md](../photoshop%20script/README.md)
