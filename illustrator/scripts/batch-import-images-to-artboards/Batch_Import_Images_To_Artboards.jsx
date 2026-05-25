#target illustrator

// --- 核心参数配置 ---
var MM = 2.834645669;
var ART_W = 120 * MM; // 画板宽
var ART_H = 180 * MM; // 画板高
var BLEED = 3 * MM;   // 出血
var GAP = 20 * MM;    // 画板间距

// 1. 选择文件夹并过滤文件
var folder = Folder.selectDialog("选择图片文件夹");
if (!folder) exit();

var files = folder.getFiles(function (f) {
    return f instanceof File && /\.(jpg|jpeg|png|tif|tiff|psd)$/i.test(f.name);
});

if (files.length === 0) {
    alert("没有找到图片文件");
    exit();
}

// 2. 修复：兼容 ExtendScript 底层引擎的正则表达式“自然排序”算法
files.sort(function(a, b) {
    var aName = decodeURI(a.name).toLowerCase();
    var bName = decodeURI(b.name).toLowerCase();
    var chunker = /[^0-9]+|[0-9]+/g;
    var aParts = aName.match(chunker) || [];
    var bParts = bName.match(chunker) || [];
    for (var i = 0; i < Math.min(aParts.length, bParts.length); i++) {
        if (aParts[i] !== bParts[i]) {
            var aInt = parseInt(aParts[i], 10);
            var bInt = parseInt(bParts[i], 10);
            if (!isNaN(aInt) && !isNaN(bInt)) return aInt - bInt;
            return aParts[i] < bParts[i] ? -1 : 1;
        }
    }
    return aParts.length - bParts.length;
});

// 3. 修复：使用 DocumentPreset 底层创建文档，彻底解决出血和分辨率设置失效问题
var preset = new DocumentPreset();
preset.title = "批量导入_" + files.length + "张";
preset.colorMode = DocumentColorSpace.CMYK; // 强制 CMYK
preset.rasterResolution = DocumentRasterResolution.HighResolution; // 强制 300ppi
preset.units = RulerUnits.Millimeters;

// 注入尺寸与出血参数
preset.width = ART_W;
preset.height = ART_H;
preset.documentBleedOffset = [BLEED, BLEED, BLEED, BLEED]; 

// 优化：使用网格排列（GridByRow）替代单行（Row），防止图片过多突破 AI 画布宽度极限
preset.numArtboards = files.length;
preset.artboardLayout = DocumentArtboardLayout.GridByRow; 
preset.artboardSpacing = GAP;
preset.artboardRowsOrCols = Math.ceil(Math.sqrt(files.length)); // 自动计算合适的列数，排版呈正方形网格

// 创建合规文档
var doc = app.documents.addDocument("Print", preset);

// 4. 读取画板真实坐标数组
var boards = [];
for (var i = 0; i < doc.artboards.length; i++) {
    var r = doc.artboards[i].artboardRect;
    boards.push({
        index: i,
        left: r[0],
        top: r[1],
        right: r[2],
        bottom: r[3]
    });
}

var failed = [];

// 5. 循环置入图片与缩放计算
for (var j = 0; j < files.length; j++) {
    var board = boards[j];
    var ab = doc.artboards[board.index];

    // 画板重命名
    try {
        ab.name = decodeURI(files[j].name);
    } catch (e) {}

    try {
        var placed = doc.placedItems.add();
        placed.file = files[j];
        
        // 【已删除原代码的 app.redraw()，释放系统内存，极大提升批量处理速度】

        // 目标尺寸：画板 + 双边出血
        var targetW = ART_W + BLEED * 2;
        var targetH = ART_H + BLEED * 2;

        // 缩放逻辑：使用 Math.max 确保图片呈“Fill(填充)”状态覆盖整个出血区，多余部分溢出画板外
        var scaleW = targetW / placed.width;
        var scaleH = targetH / placed.height;
        var scale = Math.max(scaleW, scaleH) * 100;

        placed.resize(
            scale, scale,
            true, true, true, true,
            scale,
            Transformation.CENTER
        );

        // 绝对居中对齐运算
        placed.left = board.left + ART_W / 2 - placed.width / 2;
        placed.top = board.top - ART_H / 2 + placed.height / 2;

        // 尝试嵌入图片
        try {
            placed.embed();
        } catch (e) {
            // 如果图片太大或格式特殊导致无法嵌入，静默跳过，保留链接状态
        }

    } catch (err) {
        failed.push(decodeURI(files[j].name));
    }
}

// 视角归位：缩放至适合窗口大小
app.executeMenuCommand("fitall");

// 6. 报告生成
var msg = "完成：成功处理 " + (files.length - failed.length) + " 张图片。\n";
msg += "排列：自动换行网格排列（从左到右，从上到下）。\n";
msg += "画板：120 × 180 mm\n";
msg += "规格：包含 3mm 出血线，CMYK 模式，300 PPI。";

if (failed.length > 0) {
    msg += "\n\n❌ 导入失败的文件：\n" + failed.join("\n");
}

alert(msg);