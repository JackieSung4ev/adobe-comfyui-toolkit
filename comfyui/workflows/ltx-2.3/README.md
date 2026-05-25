# LTX 2.3

## 用途

收录 LTX 2.3 相关 ComfyUI workflow，用于图片转视频、首尾帧控制等视频生成流程。

## 文件

| 文件 | 说明 |
| --- | --- |
| `ltx2.3 Image to Video.json` | 图片转视频 workflow |
| `ltx2.3 First and Last.json` | 首帧与尾帧控制 workflow |

## 使用方式

1. 打开 ComfyUI。
2. 将对应 `.json` 拖入 ComfyUI 页面，或使用 `Load` 导入。
3. 根据节点提示检查缺失模型和 custom nodes。
4. 设置输入图片、提示词、分辨率、帧数、步数和保存路径。
5. 先用低分辨率或短帧数测试，再跑正式结果。

## 依赖记录

当前只纳入 workflow 文件。后续建议补充：

| 类型 | 内容 |
| --- | --- |
| ComfyUI 版本 | 待补充 |
| LTX 模型 | 待补充 |
| custom nodes | 待补充 |
| 推荐显存 | 待补充 |
| 测试参数 | 待补充 |

## 维护记录

| 日期 | 说明 |
| --- | --- |
| 2026-05-25 | 从原始 `Comfyui Workflow/ltx 2.3` 目录纳入仓库 |

